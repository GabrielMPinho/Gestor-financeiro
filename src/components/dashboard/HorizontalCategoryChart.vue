<script setup>
import { computed } from 'vue'
import { formatCurrency } from '../../utils/formatters'
import InteractiveChartCard from './InteractiveChartCard.vue'

const props = defineProps({
  data: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['select'])

const option = computed(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(148, 163, 184, 0.08)' } },
    backgroundColor: 'rgba(15, 23, 42, 0.96)',
    borderColor: 'rgba(255,255,255,0.12)',
    textStyle: { color: '#e5e7eb' },
    formatter: (params) => {
      const item = params?.[0]
      if (!item) return ''
      return `${item.name}<br/>${formatCurrency(item.value)}`
    },
  },
  grid: { top: 8, right: 28, bottom: 12, left: 132 },
  xAxis: {
    type: 'value',
    axisLabel: { color: '#94a3b8', formatter: (value) => `${value / 1000}k` },
    splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.12)' } },
  },
  yAxis: {
    type: 'category',
    inverse: true,
    data: props.data.map((item) => item.name),
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: '#cbd5e1', fontSize: 12 },
  },
  series: [
    {
      name: 'Total',
      type: 'bar',
      barWidth: 14,
      itemStyle: {
        borderRadius: [0, 5, 5, 0],
        color: (params) => props.data[params.dataIndex]?.color || '#94a3b8',
      },
      label: {
        show: true,
        position: 'right',
        color: '#94a3b8',
        formatter: (params) => formatCurrency(params.value),
      },
      emphasis: { focus: 'self' },
      data: props.data.map((item) => item.value),
    },
  ],
}))

function handleClick(params) {
  const item = props.data[params.dataIndex]
  if (item) {
    emit('select', item)
  }
}
</script>

<template>
  <InteractiveChartCard
    title="Gastos por categoria"
    subtitle="Barras horizontais para leitura sem rótulos cortados"
    :option="option"
    height="315px"
    :empty="!data.length"
    @chart-click="handleClick"
  />
</template>
