<template>
  <div class="min-h-screen bg-gray-50 flex flex-col items-center p-6 relative overflow-hidden">
    <button
      @click="toggleInfo"
      class="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-md border border-gray-200 shadow-sm hover:shadow-lg hover:scale-105 transition px-4 py-2 rounded-xl text-gray-700 font-medium"
    >
      {{ showInfo ? 'Fechar Info' : 'Info' }}
    </button>

    <AlarmInfoPanel :show="showInfo" />

    <div class="w-full max-w-6xl mt-8">
      <h1 class="text-3xl font-bold mb-8 text-gray-800 text-center">Alarmes Recebidos</h1>

      <div
        class="flex flex-col sm:flex-row gap-4 justify-center mb-8 bg-white/70 backdrop-blur-md p-4 rounded-2xl shadow-md border border-gray-200"
      >
        <select
          v-model="selectedType"
          @change="applyFilters"
          class="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          <option value="">Todos os Tipos</option>
          <option v-for="(label, key) in typeLabels" :key="key" :value="key">{{ label }}</option>
        </select>

        <select
          v-model="selectedDevice"
          @change="applyFilters"
          class="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          <option value="">Todos os Dispositivos</option>
          <option v-for="(label, key) in deviceLabels" :key="key" :value="key">{{ label }}</option>
        </select>
      </div>

      <transition name="fade">
        <div v-if="store.loading" class="text-center text-gray-500">Carregando alarmes...</div>
      </transition>

      <transition-group
        name="list"
        tag="div"
        class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 justify-items-center"
      >
        <AlarmCard v-for="alarm in store.alarms" :key="alarm._id" :alarm="alarm" />
      </transition-group>

      <AlarmPagination
        :current-page="store.page"
        :total-pages="store.totalPages"
        :loading="store.loading"
        @update:page="changePage"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAlarmStore } from '@/stores/alarmStore'
import { typeLabels, deviceLabels } from '@/utils/alarmMapping'
import AlarmInfoPanel from '../components/AlarmInfoPanel.vue'
import AlarmCard from '../components/AlarmCard.vue'
import AlarmPagination from '../components/AlarmPagination.vue'

const store = useAlarmStore()

const showInfo = ref(false)
const selectedType = ref('')
const selectedDevice = ref('')

const toggleInfo = () => (showInfo.value = !showInfo.value)

const applyFilters = async () => {
  store.page = 1
  await store.fetchAlarms({
    page: 1,
    type: selectedType.value,
    deviceType: selectedDevice.value,
  })
}

const changePage = async (newPage) => {
  await store.fetchAlarms({
    page: newPage,
    type: selectedType.value,
    deviceType: selectedDevice.value,
  })
}

onMounted(() => store.startAutoUpdate())
onUnmounted(() => store.stopAutoUpdate())
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.35s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.list-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
