create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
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
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null check (quantity between 1 and 10),
  updated_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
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

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

revoke all on public.profiles, public.products, public.cart_items, public.orders, public.order_items from anon, authenticated;

grant select on public.products to anon, authenticated;
create policy "products_select_available" on public.products
  for select to anon, authenticated using (is_available);

grant select, insert, update on public.profiles to authenticated;
create policy "profiles_select_own" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "profiles_update_own" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

grant select, insert, update, delete on public.cart_items to authenticated;
create policy "cart_items_all_own" on public.cart_items
  for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select on public.orders to authenticated;
create policy "orders_select_own" on public.orders
  for select to authenticated using ((select auth.uid()) = user_id);

grant select on public.order_items to authenticated;
create policy "order_items_select_own" on public.order_items
  for select to authenticated using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id and o.user_id = (select auth.uid())
    )
  );

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, newsletter_opt_in)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120),
    coalesce(new.raw_user_meta_data ->> 'newsletter_opt_in', '') = 'true'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.place_order(
  p_customer_name text,
  p_customer_phone text,
  p_delivery_address text,
  p_notes text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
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

revoke all on function public.place_order(text, text, text, text) from public, anon;
grant execute on function public.place_order(text, text, text, text) to authenticated;
