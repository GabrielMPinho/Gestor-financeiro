<script setup>
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { ArrowUpRight, Layers3 } from '@lucide/vue'
import { formatCurrency, formatPercentage } from '../utils/formatters'

const props = defineProps({
  investment: {
    type: Object,
    required: true,
  },
  account: {
    type: Object,
    required: true,
  },
})

const chartOption = computed(() => ({
  grid: { top: 8, right: 0, bottom: 4, left: 0 },
  xAxis: { type: 'category', show: false, data: props.investment.series.map((_, index) => index + 1) },
  yAxis: { type: 'value', show: false, min: 'dataMin' },
  series: [
    {
      type: 'line',
      smooth: true,
      symbol: 'none',
      lineStyle: { color: props.investment.color, width: 3 },
      areaStyle: { color: `${props.investment.color}18` },
      data: props.investment.series,
    },
  ],
}))
</script>

<template>
  <article class="panel p-5 transition duration-200 hover:-translate-y-0.5 hover:border-white/20">
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <p class="truncate text-base font-bold text-white">{{ investment.name }}</p>
        <p class="mt-1 text-sm text-slate-500">{{ investment.type }} • {{ account.name }} • {{ investment.liquidity }}</p>
      </div>
      <span
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10"
        :style="{ color: investment.color, backgroundColor: `${investment.color}16` }"
      >
        <Layers3 class="h-5 w-5" aria-hidden="true" />
      </span>
    </div>

    <VChart :option="chartOption" autoresize class="mt-4 h-20" />

    <div class="mt-5 grid gap-3 sm:grid-cols-3">
      <div>
        <p class="text-xs text-slate-500">Inicial</p>
        <p class="mt-1 font-mono text-sm font-semibold text-slate-200">{{ formatCurrency(investment.initialValue) }}</p>
      </div>
      <div>
        <p class="text-xs text-slate-500">Atual</p>
        <p class="mt-1 font-mono text-sm font-semibold text-white">{{ formatCurrency(investment.currentValue) }}</p>
      </div>
      <div>
        <p class="text-xs text-slate-500">Rendimento</p>
        <p class="mt-1 flex items-center gap-1 font-mono text-sm font-semibold text-aurora-green">
          <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
          {{ formatCurrency(investment.yieldAmount) }}
        </p>
      </div>
    </div>

    <div class="mt-5 flex items-center justify-between rounded-lg border border-aurora-green/20 bg-aurora-green/10 px-3 py-2">
      <span class="text-xs font-semibold uppercase tracking-[0.12em] text-aurora-green">Rentabilidade</span>
      <span class="font-mono text-sm font-semibold text-aurora-green">{{ formatPercentage(investment.yieldPercent) }}</span>
    </div>
  </article>
</template>
