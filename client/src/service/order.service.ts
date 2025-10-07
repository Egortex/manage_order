import type { CreateOrderRequest, Order, WeeklyAnalytics } from '@/type/order'

const server = 'http://localhost:3011'
const API_BASE_URL = `${server}/api`

const headers = {
  'Content-Type': 'application/json',
}

export const orderService = {
  async createOrder(orderData: CreateOrderRequest): Promise<Order> {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers,
      body: JSON.stringify(orderData),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Ошибка создания заказа')
    }

    return response.json()
  },

  async getOrderOne(orderId: string): Promise<Order> {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
      method: 'GET',
      headers,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Ошибка получения заказа')
    }

    return response.json()
  },

  async getOrderAll(): Promise<Order> {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'GET',
      headers,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Ошибка получения заказов')
    }

    return response.json()
  },

  async getWeeklyAnalytics(): Promise<WeeklyAnalytics> {
    const response = await fetch(`${API_BASE_URL}/analytics/weekly`, {
      method: 'GET',
      headers,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Ошибка получения заказа')
    }

    return response.json()
  },
}
