<template>
  <transition name="fade">
    <div
      v-if="show"
      class="fixed top-0 right-0 w-full sm:w-96 h-full bg-white/90 backdrop-blur-xl shadow-2xl z-40 p-8 flex flex-col justify-center border-l border-gray-200"
    >
      <div class="space-y-10">
        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Informações dos Códigos</h2>
        <div class="space-y-8">
          <InfoList title="Tipos de Alarme" :items="typeLabels" />
          <InfoList title="Tipos de Dispositivo" :items="deviceLabels" />
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import InfoList from './InfoList.vue'
import { typeLabels, deviceLabels } from '@/utils/alarmMapping'

defineProps({
  show: { type: Boolean, default: false },
})
</script>
