<script setup>
import { Inbox } from '@lucide/vue'

defineProps({
  title: {
    type: String,
    default: 'Nenhum dado encontrado',
  },
  description: {
    type: String,
    default: 'Ajuste os filtros ou cadastre um novo item para começar.',
  },
})
</script>

<template>
  <div class="panel-subtle flex flex-col items-center justify-center px-6 py-10 text-center">
    <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-aurora-cyan">
      <Inbox class="h-5 w-5" aria-hidden="true" />
    </div>
    <h3 class="text-sm font-bold text-white">{{ title }}</h3>
    <p class="mt-2 max-w-sm text-sm leading-6 text-slate-400">{{ description }}</p>
    <slot />
  </div>
</template>
