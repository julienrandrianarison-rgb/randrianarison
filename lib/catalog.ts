import { query, queryOne } from '@/lib/db'
import type { Product } from '@/lib/types'

export const PRODUCT_COLUMNS =
  'id, slug, name, flavor, flavor_slug, description, servings, price_ar, image_path, image_alt'

export async function getAvailableProducts(servings?: number): Promise<Product[]> {
  try {
    return await query<Product>(
      `select ${PRODUCT_COLUMNS}
         from public.products
        where is_available
          and ($1::int is null or servings = $1)
        order by sort_order`,
      [servings ?? null],
    )
  } catch {
    throw new Error('Impossible de charger les bûches pour le moment.')
  }
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const products = await getAvailableProducts(6)
  return products.slice(0, limit)
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    return await queryOne<Product>(
      `select ${PRODUCT_COLUMNS}
         from public.products
        where slug = $1 and is_available`,
      [slug],
    )
  } catch {
    throw new Error('Impossible de charger cette bûche pour le moment.')
  }
}

export async function getOtherSizesForFlavor(
  flavorSlug: string,
  excludeId: string,
): Promise<Product[]> {
  try {
    return await query<Product>(
      `select ${PRODUCT_COLUMNS}
         from public.products
        where flavor_slug = $1 and is_available and id <> $2
        order by servings`,
      [flavorSlug, excludeId],
    )
  } catch {
    throw new Error('Impossible de charger les autres tailles.')
  }
}
