import { createClient } from '@/lib/supabase/server'
import type { Product } from '@/lib/types'

export const PRODUCT_COLUMNS =
  'id, slug, name, flavor, flavor_slug, description, servings, price_ar, image_path, image_alt'

export async function getAvailableProducts(servings?: number): Promise<Product[]> {
  const supabase = await createClient()
  let query = supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('is_available', true)
    .order('sort_order')

  if (servings) query = query.eq('servings', servings)

  const { data, error } = await query
  if (error) throw new Error('Impossible de charger les bûches pour le moment.')
  return (data ?? []) as Product[]
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const products = await getAvailableProducts(6)
  return products.slice(0, limit)
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('slug', slug)
    .eq('is_available', true)
    .maybeSingle()

  if (error) throw new Error('Impossible de charger cette bûche pour le moment.')
  return (data as Product | null) ?? null
}

export async function getOtherSizesForFlavor(
  flavorSlug: string,
  excludeId: string,
): Promise<Product[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('flavor_slug', flavorSlug)
    .eq('is_available', true)
    .neq('id', excludeId)
    .order('servings')

  if (error) throw new Error('Impossible de charger les autres tailles.')
  return (data ?? []) as Product[]
}
