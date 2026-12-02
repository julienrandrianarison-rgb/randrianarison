export type Product = {
  id: string
  slug: string
  name: string
  flavor: string
  flavor_slug: string
  description: string
  servings: number
  price_ar: number
  image_path: string
  image_alt: string
}

export type CartLine = {
  productId: string
  quantity: number
  product: Product
}

export type OrderStatus = 'pending' | 'confirmed' | 'delivered' | 'cancelled'

export type OrderItem = {
  id: string
  product_name: string
  quantity: number
  line_total_ar: number
}

export type Order = {
  id: string
  status: OrderStatus
  subtotal_ar: number
  delivery_fee_ar: number
  total_ar: number
  created_at: string
  order_items: OrderItem[]
}

export type Profile = {
  full_name: string
  phone: string
  newsletter_opt_in: boolean
}
