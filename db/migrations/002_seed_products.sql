with flavors(flavor, flavor_slug, surcharge, description, sort_order) as (values
  ('Chocolat noir', 'chocolat-noir', 0, 'Ganache de chocolat noir intense, biscuit moelleux et écorce craquante au cacao.', 1),
  ('Chocolat au lait', 'chocolat-au-lait', 0, 'Crème au chocolat au lait onctueuse, génoise légère et copeaux dorés.', 2),
  ('Vanille Bourbon', 'vanille-bourbon', 0, 'Crème mousseline à la vanille Bourbon de Madagascar, biscuit léger et écorce blanche.', 3),
  ('Café', 'cafe', 0, 'Crème moka au café, biscuit au cacao et éclats de grains torréfiés.', 4),
  ('Caramel beurre salé', 'caramel-beurre-sale', 5000, 'Caramel au beurre salé, crème légère et copeaux de chocolat.', 5),
  ('Praliné amande', 'praline-amande', 5000, 'Crème praliné aux amandes grillées et croquant caramélisé.', 6),
  ('Fraise chantilly', 'fraise-chantilly', 5000, 'Chantilly vanillée, fraises fraîches et biscuit léger.', 7),
  ('Framboise', 'framboise', 5000, 'Crème chantilly à la framboise, fruits frais et copeaux de chocolat blanc.', 8),
  ('Noix de coco', 'noix-de-coco', 0, 'Mousse à la noix de coco, biscuit moelleux et coco toastée.', 9),
  ('Marron', 'marron', 5000, 'Crème de marron onctueuse, marrons confits et feuille dorée comestible.', 10),
  ('Citron meringué', 'citron-meringue', 5000, 'Crème au citron, meringue italienne dorée au chalumeau et zeste de citron.', 11)
), sizes(servings, base_price, label, size_order) as (values
  (4, 30000, 'Petite', 1), (6, 40000, 'Classique', 2), (8, 50000, 'Familiale', 3), (10, 60000, 'Grande', 4), (12, 70000, 'Royale', 5)
)
insert into public.products (slug, name, flavor, flavor_slug, description, servings, price_ar, image_path, image_alt, sort_order)
select f.flavor_slug || '-' || s.servings,
  'Bûche ' || f.flavor || ' · ' || s.label,
  f.flavor,
  f.flavor_slug,
  f.description,
  s.servings,
  s.base_price + f.surcharge,
  '/images/products/' || f.flavor_slug || '.png',
  'Bûche de Noël ' || lower(f.flavor) || ' pour ' || s.servings || ' personnes',
  f.sort_order * 10 + s.size_order
from flavors f cross join sizes s
on conflict (slug) do nothing;
