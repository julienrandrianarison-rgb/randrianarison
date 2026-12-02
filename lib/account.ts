import { createClient } from '@/lib/supabase/server'
import type { Order, Profile } from '@/lib/types'

export async function getProfile(userId: string): Promise<Profile | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('full_name, phone, newsletter_opt_in')
    .eq('id', userId)
    .maybeSingle()

  if (error) throw new Error('Impossible de charger votre profil.')
  return (data as Profile | null) ?? null
}

export async function getOrders(userId: string): Promise<Order[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('orders')
    .select(
      'id, status, subtotal_ar, delivery_fee_ar, total_ar, created_at, order_items(id, product_name, quantity, line_total_ar)',
    )
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw new Error('Impossible de charger vos commandes.')
  return (data ?? []) as Order[]
}
