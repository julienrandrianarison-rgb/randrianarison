'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { MAX_ORDER_QUANTITY } from '@/lib/cart-rules'
import { createClient } from '@/lib/supabase/server'

export type OrderFormState = { error: string | null }

const FALLBACK_ERROR =
  'Commande impossible pour le moment. Réessayez ou commandez directement par WhatsApp.'

const ORDER_ERROR_MESSAGES: Record<string, string> = {
  empty_cart: 'Votre panier est vide.',
  quantity_limit: `Une commande ne peut pas dépasser ${MAX_ORDER_QUANTITY} bûches.`,
  unavailable_product:
    'Une bûche de votre panier n’est plus disponible. Retirez-la pour continuer.',
  invalid_name: 'Indiquez votre nom complet (2 caractères minimum).',
  invalid_phone: 'Indiquez un numéro de téléphone valide.',
  invalid_address: 'Indiquez une adresse de livraison complète.',
  invalid_notes: 'Vos remarques sont trop longues (500 caractères maximum).',
  not_authenticated: 'Connectez-vous pour valider votre commande.',
}

export async function placeOrderAction(
  _previousState: OrderFormState,
  formData: FormData,
): Promise<OrderFormState> {
  // Honeypot field: people never see it, so a filled value means a bot.
  if (formData.get('website')) return { error: FALLBACK_ERROR }

  const supabase = await createClient()
  const { error } = await supabase.rpc('place_order', {
    p_customer_name: String(formData.get('customer_name') ?? ''),
    p_customer_phone: String(formData.get('customer_phone') ?? ''),
    p_delivery_address: String(formData.get('delivery_address') ?? ''),
    p_notes: String(formData.get('notes') ?? ''),
  })

  if (error) {
    return { error: ORDER_ERROR_MESSAGES[error.message.trim()] ?? FALLBACK_ERROR }
  }

  revalidatePath('/', 'layout')
  redirect('/compte?commande=ok')
}
