<script setup>
defineProps({
  rows: {
    type: Number,
    default: 3,
  },
})
</script>

<template>
  <div class="space-y-3" role="status" aria-label="Carregando">
    <div
      v-for="row in rows"
      :key="row"
      class="h-16 animate-pulse rounded-lg border border-white/10 bg-white/[0.055]"
    />
  </div>
</template>
