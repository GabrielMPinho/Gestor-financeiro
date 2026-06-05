<script setup>
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeDollarSign,
  Landmark,
  PiggyBank,
  TrendingUp,
  Wallet,
} from '@lucide/vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  trend: {
    type: String,
    default: '',
  },
  tone: {
    type: String,
    default: 'cyan',
  },
  icon: {
    type: String,
    default: 'Wallet',
  },
})

const icons = {
  ArrowDownRight,
  ArrowUpRight,
  BadgeDollarSign,
  Landmark,
  PiggyBank,
  TrendingUp,
  Wallet,
}

const tones = {
  cyan: 'text-aurora-cyan bg-aurora-cyan/10 border-aurora-cyan/25',
  green: 'text-aurora-green bg-aurora-green/10 border-aurora-green/25',
  amber: 'text-aurora-amber bg-aurora-amber/10 border-aurora-amber/25',
  rose: 'text-aurora-rose bg-aurora-rose/10 border-aurora-rose/25',
  blue: 'text-aurora-blue bg-aurora-blue/10 border-aurora-blue/25',
}
</script>

<template>
  <article class="panel p-4 transition duration-200 hover:-translate-y-0.5 hover:border-white/20">
    <div class="mb-5 flex items-start justify-between gap-3">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{{ title }}</p>
        <p class="mt-3 metric-value">{{ value }}</p>
      </div>
      <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border" :class="tones[tone]">
        <component :is="icons[icon] || Wallet" class="h-5 w-5" aria-hidden="true" />
      </span>
    </div>
    <div class="flex items-center justify-between gap-3 text-xs">
      <span class="text-slate-500">{{ description }}</span>
      <span v-if="trend" class="font-semibold" :class="tone === 'rose' ? 'text-aurora-rose' : 'text-aurora-green'">
        {{ trend }}
      </span>
    </div>
  </article>
</template>
