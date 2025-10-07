<script setup lang="ts">
import { orderService } from '@/service/order.service'
import type { WeeklyAnalytics } from '@/type/order'

import { DollarSign, ShoppingCart, TrendingUp, TrendingUpDown, Users } from 'lucide-vue-next'
import { computed, onMounted, ref } from 'vue'

const analytics = ref<WeeklyAnalytics | null>(null)
const loading = ref(false)
const error = ref('')

const fetchAnalytics = async () => {
  loading.value = true
  error.value = ''

  try {
    const data = await orderService.getWeeklyAnalytics()
    console.log(data)

    analytics.value = data
  } catch (err: unknown) {
    error.value = err instanceof Error ? err.message : 'Ошибка получения аналитики'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchAnalytics()
})

const stats = computed(() => {
  const a = analytics.value
  return [
    {
      label: 'Всего заказов',
      value: a?.ordersCount ?? 0,
      icon: ShoppingCart,
      color: 'blue',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
    {
      label: 'Общий доход',
      value: `${a?.totalAmount ?? 0}`,
      icon: DollarSign,
      color: 'green',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      label: 'Больших заказов',
      value: a?.bigOrdersCount ?? 0,
      icon: TrendingUp,
      color: 'amber',
      bgColor: 'bg-amber-100',
      textColor: 'text-amber-600',
    },
    {
      label: 'Покупателей',
      value: a?.uniqueCustomers ?? 0,
      icon: Users,
      color: 'purple',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600',
    },
  ]
})
</script>

<template>
  <div v-if="loading" class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Аналитика</h2>
    <div class="flex justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  </div>
  <!--  -->
  <div v-if="error" class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Аналитика</h2>
    <div class="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
      <AlertCircle class="text-red-600" size="{24}" />
      <p class="text-sm text-red-800">{{ error }}</p>
    </div>
    <button
      @click="fetchAnalytics"
      class="mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm"
    >
      Обновить
    </button>
  </div>
  <!--  -->
  <div v-if="analytics" class="bg-white rounded-lg shadow-md p-6">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Аналитика</h2>
      <button @click="fetchAnalytics" class="text-sm text-blue-600 hover:text-blue-700 font-medium">
        Обновить
      </button>
    </div>

    <p class="text-sm text-gray-600 mb-6">Производительность за последние 7 дней</p>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-lg p-5 hover:shadow-md transition-shadow"
      >
        <div class="flex items-center justify-between mb-3">
          <div class="p-2 rounded-lg" :class="stat.bgColor">
            <component :is="stat.icon" :size="24" :class="stat.textColor" />
          </div>
        </div>
        <p class="text-sm text-gray-600 mb-1">{{ stat.label }}</p>
        <p class="text-2xl font-bold text-gray-900">{{ stat.value ? stat.value : 0 }}</p>
      </div>
    </div>

    <div
      v-if="analytics.bigOrdersCount > 0"
      class="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-4"
    >
      <div class="flex items-center gap-3">
        <TrendingUpDown class="text-amber-600" :size="20" />
        <p class="text-sm text-amber-900">
          <span class="font-semibold">{{ analytics.bigOrdersCount }}</span>
          Большой заказ
        </p>
      </div>
    </div>
  </div>
  <!--  -->
</template>
