'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { MAX_ORDER_QUANTITY } from '@/lib/cart-rules'
import { query } from '@/lib/db'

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

  const user = await getCurrentUser()
  if (!user) return { error: ORDER_ERROR_MESSAGES.not_authenticated }

  try {
    await query('select public.place_order($1, $2, $3, $4, $5)', [
      user.id,
      String(formData.get('customer_name') ?? ''),
      String(formData.get('customer_phone') ?? ''),
      String(formData.get('delivery_address') ?? ''),
      String(formData.get('notes') ?? ''),
    ])
  } catch (error) {
    const message = error instanceof Error ? error.message.trim() : ''
    return { error: ORDER_ERROR_MESSAGES[message] ?? FALLBACK_ERROR }
  }

  revalidatePath('/', 'layout')
  redirect('/compte?commande=ok')
}
