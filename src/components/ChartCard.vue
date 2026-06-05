<script setup>
import VChart from 'vue-echarts'
import LoadingState from './ui/LoadingState.vue'
import EmptyState from './ui/EmptyState.vue'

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
  loading: {
    type: Boolean,
    default: false,
  },
  empty: {
    type: Boolean,
    default: false,
  },
  height: {
    type: String,
    default: '320px',
  },
})
</script>

<template>
  <section class="panel p-4">
    <header class="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 class="text-base font-bold text-white">{{ title }}</h2>
        <p v-if="subtitle" class="mt-1 text-sm text-slate-500">{{ subtitle }}</p>
      </div>
      <slot name="actions" />
    </header>
    <LoadingState v-if="loading" :rows="4" />
    <EmptyState v-else-if="empty" title="Sem dados para o gráfico" description="Os dados mockados podem ser ajustados em src/data/mockData.js." />
    <VChart v-else :option="option" autoresize :style="{ height }" />
  </section>
</template>
