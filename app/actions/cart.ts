'use server'

import { revalidatePath } from 'next/cache'
import {
  MAX_LINE_QUANTITY,
  MAX_ORDER_QUANTITY,
  isValidLineQuantity,
  isValidProductId,
} from '@/lib/cart-rules'
import { createClient } from '@/lib/supabase/server'

export type CartActionResult =
  | { ok: true }
  | { ok: false; error: string; requiresLogin?: boolean }

const GENERIC_ERROR = 'Impossible de mettre à jour votre panier pour le moment.'
const LOGIN_REQUIRED = {
  ok: false,
  error: 'Connectez-vous pour constituer votre panier.',
  requiresLogin: true,
} as const

async function writeCartLine(productId: string, quantity: number): Promise<CartActionResult> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return LOGIN_REQUIRED

  if (quantity > 0) {
    const { data: product, error: productError } = await supabase
      .from('products')
      .select('id')
      .eq('id', productId)
      .eq('is_available', true)
      .maybeSingle()

    if (productError) return { ok: false, error: GENERIC_ERROR }
    if (!product) return { ok: false, error: 'Cette bûche n’est plus disponible.' }
  }

  const { data: lines, error: linesError } = await supabase
    .from('cart_items')
    .select('product_id, quantity')
    .eq('user_id', user.id)

  if (linesError) return { ok: false, error: GENERIC_ERROR }

  const otherLinesTotal = (lines ?? [])
    .filter((line) => line.product_id !== productId)
    .reduce((total, line) => total + line.quantity, 0)

  if (otherLinesTotal + quantity > MAX_ORDER_QUANTITY) {
    return {
      ok: false,
      error: `Votre panier ne peut pas dépasser ${MAX_ORDER_QUANTITY} bûches.`,
    }
  }

  const result =
    quantity === 0
      ? await supabase
          .from('cart_items')
          .delete()
          .eq('user_id', user.id)
          .eq('product_id', productId)
      : await supabase.from('cart_items').upsert(
          {
            user_id: user.id,
            product_id: productId,
            quantity,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id,product_id' },
        )

  if (result.error) return { ok: false, error: GENERIC_ERROR }

  revalidatePath('/', 'layout')
  return { ok: true }
}

export async function addToCartAction(
  productId: string,
  quantity: number,
): Promise<CartActionResult> {
  if (!isValidProductId(productId) || !isValidLineQuantity(quantity)) {
    return { ok: false, error: 'Quantité ou bûche invalide.' }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return LOGIN_REQUIRED

  const { data: existing, error } = await supabase
    .from('cart_items')
    .select('quantity')
    .eq('user_id', user.id)
    .eq('product_id', productId)
    .maybeSingle()

  if (error) return { ok: false, error: GENERIC_ERROR }

  const currentQuantity = existing?.quantity ?? 0
  return writeCartLine(productId, Math.min(currentQuantity + quantity, MAX_LINE_QUANTITY))
}

export async function setCartQuantityAction(
  productId: string,
  quantity: number,
): Promise<CartActionResult> {
  const isAllowedQuantity =
    Number.isInteger(quantity) && quantity >= 0 && quantity <= MAX_LINE_QUANTITY
  if (!isValidProductId(productId) || !isAllowedQuantity) {
    return { ok: false, error: 'Quantité ou bûche invalide.' }
  }

  return writeCartLine(productId, quantity)
}
