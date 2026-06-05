<script setup>
import VChart from 'vue-echarts'
import EmptyState from '../ui/EmptyState.vue'
import LoadingState from '../ui/LoadingState.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
  option: {
    type: Object,
    default: () => ({}),
  },
  height: {
    type: String,
    default: '300px',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  empty: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['chart-click'])
</script>

<template>
  <section class="panel p-4">
    <header class="mb-4 flex items-start justify-between gap-4">
      <div class="min-w-0">
        <h2 class="text-sm font-bold text-white sm:text-base">{{ title }}</h2>
        <p v-if="subtitle" class="mt-1 text-sm text-slate-500">{{ subtitle }}</p>
      </div>
      <slot name="actions" />
    </header>

    <LoadingState v-if="loading" :rows="4" />
    <EmptyState
      v-else-if="empty"
      title="Sem dados para exibir"
      description="Ajuste os filtros ou revise os mocks do dashboard."
    />
    <VChart
      v-else
      :option="option"
      autoresize
      :style="{ height }"
      class="cursor-pointer"
      @click="emit('chart-click', $event)"
    />
  </section>
</template>
