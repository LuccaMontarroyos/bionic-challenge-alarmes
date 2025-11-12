<template>
  <div
    :class="[
      'p-5 rounded-2xl border shadow-sm transition-transform duration-300 hover:scale-[1.02] w-full max-w-sm',
      alarm.isNew
        ? 'bg-gray-100 border-gray-300 shadow-gray-200'
        : 'bg-white border-gray-200',
    ]"
  >
    <p><strong>Serial:</strong> {{ alarm.serial }}</p>
    <p><strong>Tipo:</strong> {{ typeLabel }}</p>
    <p><strong>Dispositivo:</strong> {{ deviceLabel }}</p>
    <p class="text-sm text-gray-500 mt-1">
      <strong>Criado em:</strong>
      {{ formattedDate }}
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { typeLabels, deviceLabels } from '@/utils/alarmMapping'

const props = defineProps({
  alarm: {
    type: Object,
    required: true,
  },
})

const typeLabel = computed(() => {
  return typeLabels[props.alarm.type] || props.alarm.type
})

const deviceLabel = computed(() => {
  return deviceLabels[props.alarm.deviceType] || props.alarm.deviceType
})

const formattedDate = computed(() => {
  return new Date(props.alarm.createdAt).toLocaleString()
})
</script>
