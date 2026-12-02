'use server'

import { revalidatePath } from 'next/cache'
import { getCurrentUser } from '@/lib/auth'
import {
  MAX_LINE_QUANTITY,
  MAX_ORDER_QUANTITY,
  isValidLineQuantity,
  isValidProductId,
} from '@/lib/cart-rules'
import { query, queryOne } from '@/lib/db'

export type CartActionResult =
  | { ok: true }
  | { ok: false; error: string; requiresLogin?: boolean }

const GENERIC_ERROR = 'Impossible de mettre à jour votre panier pour le moment.'
const LOGIN_REQUIRED = {
  ok: false,
  error: 'Connectez-vous pour constituer votre panier.',
  requiresLogin: true,
} as const

async function writeCartLine(
  userId: string,
  productId: string,
  quantity: number,
): Promise<CartActionResult> {
  try {
    if (quantity > 0) {
      const product = await queryOne(
        'select id from public.products where id = $1 and is_available',
        [productId],
      )
      if (!product) return { ok: false, error: 'Cette bûche n’est plus disponible.' }
    }

    const other = await queryOne<{ total: number }>(
      `select coalesce(sum(quantity), 0)::int as total
         from public.cart_items
        where user_id = $1 and product_id <> $2`,
      [userId, productId],
    )

    if ((other?.total ?? 0) + quantity > MAX_ORDER_QUANTITY) {
      return {
        ok: false,
        error: `Votre panier ne peut pas dépasser ${MAX_ORDER_QUANTITY} bûches.`,
      }
    }

    if (quantity === 0) {
      await query('delete from public.cart_items where user_id = $1 and product_id = $2', [
        userId,
        productId,
      ])
    } else {
      await query(
        `insert into public.cart_items (user_id, product_id, quantity, updated_at)
         values ($1, $2, $3, now())
         on conflict (user_id, product_id)
         do update set quantity = excluded.quantity, updated_at = now()`,
        [userId, productId, quantity],
      )
    }
  } catch {
    return { ok: false, error: GENERIC_ERROR }
  }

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

  const user = await getCurrentUser()
  if (!user) return LOGIN_REQUIRED

  let currentQuantity = 0
  try {
    const existing = await queryOne<{ quantity: number }>(
      'select quantity from public.cart_items where user_id = $1 and product_id = $2',
      [user.id, productId],
    )
    currentQuantity = existing?.quantity ?? 0
  } catch {
    return { ok: false, error: GENERIC_ERROR }
  }

  return writeCartLine(user.id, productId, Math.min(currentQuantity + quantity, MAX_LINE_QUANTITY))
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

  const user = await getCurrentUser()
  if (!user) return LOGIN_REQUIRED

  return writeCartLine(user.id, productId, quantity)
}
