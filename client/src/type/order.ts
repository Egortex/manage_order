export interface OrderItem {
  productId: string
  qty: number
  price: number
}

export interface OrderItemResponse {
  productId: string
  qty: number
  price: number
  subtotal: number
}

export interface Order {
  id: string
  customerId: string
  items: OrderItemResponse[]
  totalAmount: number
  isBigOrder: boolean
  createdAt: string
}

export interface CreateOrderRequest {
  customerId: string
  items: OrderItem[]
}

export interface WeeklyAnalytics {
  ordersCount: number
  totalAmount: number
  bigOrdersCount: number
  uniqueCustomers: number
}
