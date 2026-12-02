import { query, queryOne } from '@/lib/db'
import type { CartLine, Product } from '@/lib/types'

type CartRow = Product & { cart_quantity: number }

export async function getCartLines(userId: string): Promise<CartLine[]> {
  try {
    const rows = await query<CartRow>(
      `select ci.quantity as cart_quantity,
              p.id, p.slug, p.name, p.flavor, p.flavor_slug, p.description,
              p.servings, p.price_ar, p.image_path, p.image_alt
         from public.cart_items ci
         join public.products p on p.id = ci.product_id
        where ci.user_id = $1
        order by ci.updated_at`,
      [userId],
    )

    return rows.map(({ cart_quantity, ...product }) => ({
      productId: product.id,
      quantity: cart_quantity,
      product,
    }))
  } catch {
    throw new Error('Impossible de charger votre panier.')
  }
}

export async function getCartCount(userId: string): Promise<number> {
  try {
    const row = await queryOne<{ total: number }>(
      'select coalesce(sum(quantity), 0)::int as total from public.cart_items where user_id = $1',
      [userId],
    )
    return row?.total ?? 0
  } catch {
    return 0
  }
}
