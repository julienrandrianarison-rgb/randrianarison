export const MAX_LINE_QUANTITY = 10
export const MAX_ORDER_QUANTITY = 20
export const DELIVERY_FEE_AR = 3000

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function isValidProductId(value: unknown): value is string {
  return typeof value === 'string' && UUID_PATTERN.test(value)
}

export function isValidLineQuantity(value: number) {
  return Number.isInteger(value) && value >= 1 && value <= MAX_LINE_QUANTITY
}
