<script setup lang="ts">
import { orderService } from '@/service/order.service'
import type { Order } from '@/type/order'
import { ref } from 'vue'

const orderId = ref('')
const order = ref<Order[] | null>(null)
const orders = ref<Order[] | null>(null)

const loading = ref(false)
const error = ref('')

const handleSubmit = async () => {
  console.log(1)
  // if (!orderId.value.trim()) {
  //   error.value = 'Обязательно ввести ID'
  //   return
  // }

  loading.value = true
  error.value = ''
  order.value = null

  try {
    if (orderId.value.trim()) {
      const orderGet = await orderService.getOrderOne(orderId.value.trim())
      console.log(orderGet)
      order.value = [orderGet]
    } else {
      const orderAll = await orderService.getOrderAll()
      orders.value = orderAll as unknown as Order[]
    }
  } catch (err: unknown) {
    error.value = err instanceof Error ? err.message : 'Ошибка получения заказа'

    console.log(1, error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-md p-6 space-y-6">
    <h2 class="text-2xl font-bold text-gray-800">Данные</h2>

    <form @submit.prevent="handleSubmit" class="flex gap-3">
      <input
        type="text"
        v-model="orderId"
        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        placeholder="Введите номер заказа"
        :disabled="loading"
      />
      <button
        type="submit"
        :disabled="loading"
        class="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors disabled:bg-gray-400"
      >
        Поиск
      </button>
    </form>

    <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4">
      <p class="text-sm text-red-800">{{ error }}</p>
    </div>

    <div v-if="loading" class="flex justify-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
    <!--  -->
    <div v-if="!loading && (order || orders)" class="space-y-6 animate-fade-in">
      <section v-for="el in order || orders" :key="el.id">
        <div class="flex gap-4">
          <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <div>
              <p class="text-sm text-gray-600">ID заказчика</p>
              <p class="font-semibold text-gray-900">{{ el.customerId }}</p>
            </div>
          </div>

          <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <div>
              <p class="text-sm text-gray-600">Общая сумма</p>
              <p class="font-semibold text-gray-900">{{ el.totalAmount?.toFixed(2) }}</p>
            </div>
          </div>

          <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <div>
              <p class="text-sm text-gray-600">Тип</p>
              <p class="font-semibold text-gray-900">
                {{ el.isBigOrder ? 'Большой заказ' : 'Обычный заказ' }}
              </p>
            </div>
          </div>

          <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <div>
              <p class="text-sm text-gray-600">Дата создания</p>
              <p class="font-semibold text-gray-900">
                {{ new Date(el.createdAt).toLocaleString() }}
              </p>
            </div>
          </div>
        </div>

        <div v-if="el.isBigOrder" class="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p class="text-sm text-amber-800 font-medium">Большой заказ</p>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-gray-800 mb-3">Заказ товаров</h3>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="border-b border-gray-200">
                  <th class="text-left py-3 px-4 text-sm font-semibold text-gray-700">ID товара</th>
                  <th class="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                    Колличество
                  </th>
                  <th class="text-right py-3 px-4 text-sm font-semibold text-gray-700">цена</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in el.items"
                  :key="item.productId || index"
                  class="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td class="py-3 px-4 text-gray-900">{{ item.productId }}</td>
                  <td class="py-3 px-4 text-right text-gray-900">{{ item.qty }}</td>
                  <td class="py-3 px-4 text-right text-gray-900">{{ item.price.toFixed(2) }}</td>
                </tr>
                <tr class="bg-gray-50">
                  <td colspan="3" class="py-3 px-4 text-right font-semibold text-gray-900">
                    Всего:
                  </td>
                  <td class="py-3 px-4 text-right font-bold text-gray-900">
                    {{ el.totalAmount }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>

    <!--  -->
  </div>
</template>
