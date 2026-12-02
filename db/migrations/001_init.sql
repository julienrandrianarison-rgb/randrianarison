-- Comptes clients (authentification gérée par l'application, schéma public uniquement).
create table public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null check (email = lower(email) and char_length(email) <= 254),
  password_hash text not null,
  created_at timestamptz not null default now()
);
create unique index users_email_key on public.users (email);

create table public.user_sessions (
  token_hash text primary key,
  user_id uuid not null references public.users(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index user_sessions_user_idx on public.user_sessions (user_id);
create index user_sessions_expires_idx on public.user_sessions (expires_at);

create table public.login_attempts (
  id bigint generated always as identity primary key,
  email text not null,
  created_at timestamptz not null default now()
);
create index login_attempts_email_created_idx on public.login_attempts (email, created_at desc);

create table public.profiles (
  id uuid primary key references public.users(id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  phone text not null default '' check (char_length(phone) <= 30),
  newsletter_opt_in boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null check (char_length(name) <= 120),
  flavor text not null,
  flavor_slug text not null check (flavor_slug ~ '^[a-z0-9-]+$'),
  description text not null check (char_length(description) <= 500),
  servings smallint not null check (servings between 2 and 30),
  price_ar integer not null check (price_ar > 0),
  image_path text not null,
  image_alt text not null,
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.cart_items (
  user_id uuid not null references public.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null check (quantity between 1 and 10),
  updated_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'delivered', 'cancelled')),
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  notes text not null default '',
  subtotal_ar integer not null check (subtotal_ar >= 0),
  delivery_fee_ar integer not null check (delivery_fee_ar >= 0),
  total_ar integer not null check (total_ar >= 0),
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  unit_price_ar integer not null check (unit_price_ar > 0),
  quantity integer not null check (quantity > 0),
  line_total_ar integer not null check (line_total_ar > 0)
);

create index orders_user_created_idx on public.orders (user_id, created_at desc);
create index order_items_order_idx on public.order_items (order_id);
create index cart_items_product_idx on public.cart_items (product_id);

-- Sécurité : le site se connecte avec DB_USER (propriétaire des tables) via le serveur Next.js.
-- On active RLS sans aucune politique et on retire tous les droits aux rôles de l'API Supabase
-- (anon / authenticated) : les tables ne sont ainsi pas lisibles via l'API REST publique.
alter table public.users enable row level security;
alter table public.user_sessions enable row level security;
alter table public.login_attempts enable row level security;
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

do $$
declare
  r text;
begin
  foreach r in array array['anon', 'authenticated'] loop
    if exists (select 1 from pg_roles where rolname = r) then
      execute format(
        'revoke all on public.users, public.user_sessions, public.login_attempts, public.profiles, public.products, public.cart_items, public.orders, public.order_items from %I',
        r
      );
    end if;
  end loop;
end
$$;

create or replace function public.place_order(
  p_user_id uuid,
  p_customer_name text,
  p_customer_phone text,
  p_delivery_address text,
  p_notes text
)
returns uuid
language plpgsql
set search_path = ''
as $$
declare
  v_user uuid := p_user_id;
  v_order_id uuid;
  v_subtotal integer;
  v_quantity integer;
  v_delivery_fee constant integer := 3000;
begin
  if v_user is null then
    raise exception 'not_authenticated' using errcode = '42501';
  end if;

  if char_length(trim(coalesce(p_customer_name, ''))) < 2 or char_length(coalesce(p_customer_name, '')) > 120 then
    raise exception 'invalid_name';
  end if;
  if char_length(trim(coalesce(p_customer_phone, ''))) < 6 or char_length(coalesce(p_customer_phone, '')) > 30 then
    raise exception 'invalid_phone';
  end if;
  if char_length(trim(coalesce(p_delivery_address, ''))) < 5 or char_length(coalesce(p_delivery_address, '')) > 300 then
    raise exception 'invalid_address';
  end if;
  if char_length(coalesce(p_notes, '')) > 500 then
    raise exception 'invalid_notes';
  end if;

  select coalesce(sum(quantity), 0) into v_quantity from public.cart_items where user_id = v_user;
  if v_quantity = 0 then
    raise exception 'empty_cart';
  end if;
  if v_quantity > 20 then
    raise exception 'quantity_limit';
  end if;

  if exists (
    select 1 from public.cart_items ci
    join public.products p on p.id = ci.product_id
    where ci.user_id = v_user and p.is_available = false
  ) then
    raise exception 'unavailable_product';
  end if;

  select coalesce(sum(p.price_ar * ci.quantity), 0) into v_subtotal
  from public.cart_items ci
  join public.products p on p.id = ci.product_id
  where ci.user_id = v_user;

  insert into public.orders (user_id, customer_name, customer_phone, delivery_address, notes, subtotal_ar, delivery_fee_ar, total_ar)
  values (
    v_user,
    trim(p_customer_name),
    trim(p_customer_phone),
    trim(p_delivery_address),
    trim(coalesce(p_notes, '')),
    v_subtotal,
    v_delivery_fee,
    v_subtotal + v_delivery_fee
  )
  returning id into v_order_id;

  insert into public.order_items (order_id, product_id, product_name, unit_price_ar, quantity, line_total_ar)
  select v_order_id, p.id, p.name, p.price_ar, ci.quantity, p.price_ar * ci.quantity
  from public.cart_items ci
  join public.products p on p.id = ci.product_id
  where ci.user_id = v_user;

  delete from public.cart_items where user_id = v_user;

  return v_order_id;
end;
$$;

do $$
declare
  r text;
begin
  execute 'revoke all on function public.place_order(uuid, text, text, text, text) from public';
  foreach r in array array['anon', 'authenticated'] loop
    if exists (select 1 from pg_roles where rolname = r) then
      execute format('revoke all on function public.place_order(uuid, text, text, text, text) from %I', r);
    end if;
  end loop;
end
$$;
