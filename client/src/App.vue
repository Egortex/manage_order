<script setup lang="ts">
import CreateOrderForm from './components/CreateOrderForm.vue'
import OrderDetails from './components/OrderDetails.vue'
import WeeklyAnalytics from './components/WeeklyAnalytics.vue'
</script>

<template>
  <div className=" bg-gradient-to-br from-gray-50 to-gray-100">
    <div className="px-4 py-8">
      <!--  -->
      <div className="mb-8">
        <WeeklyAnalytics />
      </div>

      <div className="">
        <CreateOrderForm />
        <OrderDetails />
      </div>
    </div>
  </div>
</template>
