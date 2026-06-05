<script setup>
defineProps({
  cards: {
    type: Array,
    default: () => [],
  },
  selectedKey: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['select'])

const toneClasses = {
  positive: 'text-emerald-300',
  negative: 'text-rose-300',
  neutral: 'text-slate-300',
  warning: 'text-amber-300',
}
</script>

<template>
  <section class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
    <button
      v-for="card in cards"
      :key="card.key"
      type="button"
      class="focus-ring panel group p-4 text-left transition duration-200 hover:border-white/15 hover:bg-white/[0.055]"
      :class="selectedKey === card.key ? 'border-white/20 bg-white/[0.06]' : ''"
      :aria-pressed="selectedKey === card.key"
      @click="emit('select', card)"
    >
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{{ card.title }}</p>
          <p class="mt-3 font-mono text-2xl font-semibold leading-none text-white">{{ card.value }}</p>
        </div>
        <span
          class="mt-0.5 h-2 w-2 shrink-0 rounded-full"
          :class="card.tone === 'negative' ? 'bg-rose-300' : card.tone === 'warning' ? 'bg-amber-300' : card.tone === 'positive' ? 'bg-emerald-300' : 'bg-slate-400'"
        />
      </div>
      <div class="mt-4 flex items-center justify-between gap-3 text-xs">
        <span class="truncate text-slate-500">{{ card.subtitle }}</span>
        <span class="font-semibold" :class="toneClasses[card.tone] || toneClasses.neutral">
          {{ card.variation }}
        </span>
      </div>
    </button>
  </section>
</template>
