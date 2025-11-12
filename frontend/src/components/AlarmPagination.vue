<template>
  <div
    v-if="totalPages > 1"
    class="flex justify-center mt-10 items-center gap-2 flex-wrap text-gray-700"
  >
    <button
      :disabled="currentPage <= 1 || loading"
      @click="changePage(currentPage - 1)"
      class="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition disabled:opacity-50"
    >
      Anterior
    </button>

    <div class="flex gap-2 justify-center min-w-[150px]">
      <template v-for="pageNum in visiblePages" :key="pageNum">
        <button
          v-if="pageNum !== '...'"
          :disabled="loading"
          @click="changePage(pageNum)"
          :class="[
            'px-3 py-1 rounded-lg transition disabled:opacity-50',
            currentPage === pageNum
              ? 'bg-gray-800 text-white shadow'
              : 'bg-gray-200 hover:bg-gray-300',
          ]"
        >
          {{ pageNum }}
        </button>
        <span v-else class="px-2 text-gray-500 select-none">...</span>
      </template>
    </div>

    <button
      :disabled="currentPage >= totalPages || loading"
      @click="changePage(currentPage + 1)"
      class="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition disabled:opacity-50"
    >
      Próxima
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
  loading: { type: Boolean, default: false },
})

const emit = defineEmits(['update:page'])

const changePage = (newPage) => {
  if (newPage < 1 || newPage > props.totalPages || newPage === props.currentPage) {
    return
  }
  emit('update:page', newPage)
}

const visiblePages = computed(() => {
  const total = props.totalPages || 1
  const current = props.currentPage || 1
  const pages = []

  if (total <= 3) {
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else if (current === 1) {
    pages.push(1, 2, 3)
  } else if (current === total) {
    pages.push(total - 2, total - 1, total)
  } else {
    pages.push(current - 1, current, current + 1)
  }

  return pages
})
</script>
