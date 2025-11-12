<template>
  <div>
    <h3 class="text-lg font-semibold text-gray-800 mb-3 text-center">{{ title }}</h3>
    <ul class="space-y-2 text-gray-700 text-sm">
      <li
        v-for="(label, key) in items"
        :key="key"
        class="flex justify-between border-b border-gray-300 pb-1"
      >
        <span class="font-medium">{{ key }}</span>
        <span>{{ label }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  items: Object,
})
</script>
