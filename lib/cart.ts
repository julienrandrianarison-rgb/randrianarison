import { PRODUCT_COLUMNS } from '@/lib/catalog'
import { createClient } from '@/lib/supabase/server'
import type { CartLine, Product } from '@/lib/types'

type CartRow = {
  quantity: number
  product: Product | null
}

export async function getCartLines(userId: string): Promise<CartLine[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('cart_items')
    .select(`quantity, product:products(${PRODUCT_COLUMNS})`)
    .eq('user_id', userId)
    .order('updated_at')

  if (error) throw new Error('Impossible de charger votre panier.')

  return ((data ?? []) as unknown as CartRow[]).flatMap((row) =>
    row.product
      ? [{ productId: row.product.id, quantity: row.quantity, product: row.product }]
      : [],
  )
}

export async function getCartCount(userId: string): Promise<number> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('cart_items')
    .select('quantity')
    .eq('user_id', userId)

  if (error) return 0
  return (data ?? []).reduce((total, row) => total + row.quantity, 0)
}
