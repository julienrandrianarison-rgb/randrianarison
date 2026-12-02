import { query, queryOne } from '@/lib/db'
import type { Order, Profile } from '@/lib/types'

export async function getProfile(userId: string): Promise<Profile | null> {
  try {
    return await queryOne<Profile>(
      'select full_name, phone, newsletter_opt_in from public.profiles where id = $1',
      [userId],
    )
  } catch {
    throw new Error('Impossible de charger votre profil.')
  }
}

type OrderRow = Omit<Order, 'created_at'> & { created_at: Date }

export async function getOrders(userId: string): Promise<Order[]> {
  try {
    const rows = await query<OrderRow>(
      `select o.id, o.status, o.subtotal_ar, o.delivery_fee_ar, o.total_ar, o.created_at,
              coalesce(
                json_agg(
                  json_build_object(
                    'id', oi.id,
                    'product_name', oi.product_name,
                    'quantity', oi.quantity,
                    'line_total_ar', oi.line_total_ar
                  ) order by oi.id
                ) filter (where oi.id is not null),
                '[]'::json
              ) as order_items
         from public.orders o
         left join public.order_items oi on oi.order_id = o.id
        where o.user_id = $1
        group by o.id
        order by o.created_at desc`,
      [userId],
    )

    return rows.map((row) => ({ ...row, created_at: row.created_at.toISOString() }))
  } catch {
    throw new Error('Impossible de charger vos commandes.')
  }
}
