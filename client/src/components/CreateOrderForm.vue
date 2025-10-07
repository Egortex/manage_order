<script setup lang="ts">
import { orderService } from '@/service/order.service'
import type { OrderItem } from '@/type/order'
import { ref, computed } from 'vue'

const customerId = ref('')
const items = ref<OrderItem[]>([{ productId: '', qty: 1, price: 0 }])
const loading = ref(false)
const error = ref('')
const success = ref('')

const addItem = () => {
  items.value.push({ productId: '', qty: 1, price: 0 })
}

const removeItem = (index: number) => {
  if (items.value.length > 1) {
    items.value.splice(index, 1)
  }
}

const handleSubmit = async () => {
  error.value = ''
  success.value = ''

  if (!customerId.value.trim()) {
    error.value = 'ID клиента обязателен'
    return
  }

  const validItems = items.value.filter((it) => it.productId.trim() && it.qty > 0 && it.price > 0)

  if (validItems.length === 0) {
    error.value = 'Необходимо ввести хотя бы один элемент'
    return
  }

  loading.value = true
  try {
    const order = await orderService.createOrder({
      customerId: customerId.value.trim(),
      items: validItems,
    })
    console.log(1, order)
    if (order) {
      // успешно
      success.value = 'Запись добавлена'
    }

    customerId.value = ''
    items.value = [{ productId: '', qty: 1, price: 0 }]
  } catch (err: unknown) {
    error.value = err instanceof Error ? err.message : 'Ошибка создания заказа'
  } finally {
    loading.value = false
    // error.value = ''
  }
}

const totalAmount = computed(() => items.value.reduce((sum, it) => sum + it.qty * it.price, 0))
</script>

<template>
  <form @submit.prevent="handleSubmit" class="bg-white rounded-lg shadow-md p-6 space-y-6">
    <h2 class="text-2xl font-bold text-gray-800">Создать новый заказ</h2>

    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2"> ID клиента </label>
      <input
        type="text"
        v-model="customerId"
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        placeholder="Введите ID клиента"
        :disabled="loading"
      />
    </div>

    <div>
      <div class="flex justify-between items-center mb-3">
        <label class="block text-sm font-medium text-gray-700">Заказ</label>
        <button
          type="button"
          @click="addItem"
          class="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
          :disabled="loading"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Добавить
        </button>
      </div>

      <div class="space-y-3">
        <div v-for="(item, index) in items" :key="index" class="flex gap-3 items-start pt-2 pb-2">
          <input
            type="text"
            v-model="item.productId"
            class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Номер заказа"
            :disabled="loading"
            required
          />
          <input
            type="number"
            v-model.number="item.qty"
            class="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Qty"
            min="1"
            :disabled="loading"
            required
          />
          <input
            type="number"
            v-model.number="item.price"
            class="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Price"
            min="0"
            step="1"
            :disabled="loading"
            required
          />
          <button
            type="button"
            @click="removeItem(index)"
            class="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg disabled:opacity-50"
            :disabled="items.length === 1 || loading"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2m-8 0h8"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="border-t pt-4">
      <div class="flex justify-between items-center mb-4">
        <span class="text-lg font-semibold text-gray-700">Всего стоимость:</span>
        <span class="text-2xl font-bold text-gray-900"> {{ totalAmount.toFixed(2) }} </span>
      </div>
      <div
        v-if="totalAmount >= 10000"
        class="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4"
      >
        <p class="text-sm text-amber-800 font-medium">Большой заказ</p>
      </div>
    </div>

    <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-3 mb-3 pb-4">
      <p class="text-sm text-red-800">{{ error }}</p>
    </div>
    <div v-if="success" class="bg-indigo-300 border border-indigo-200 rounded-lg p-3 mb-3 pb-4">
      <p class="text-sm text-white">{{ success }}</p>
    </div>

    <button
      type="submit"
      :disabled="loading"
      class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold mt-3 py-3 px-6 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
    >
      {{ loading ? 'Создание заказа...' : 'Создать заказ' }}
    </button>
  </form>
</template>
