import { useMemo } from 'react'
import type { EChartsOption } from 'echarts'
import type { Transaction } from '../../types'
import { formatCurrency } from '../../utils/formatters'
import { InteractiveChartCard, type ChartClickParams } from './InteractiveChartCard'

export type CategoryBreakdownItem = {
  categoryId: string
  color: string
  name: string
  previousDelta: number
  transactions: Transaction[]
  value: number
}

type HorizontalCategoryChartProps = {
  data: CategoryBreakdownItem[]
  onSelect: (item: CategoryBreakdownItem) => void
}

export function HorizontalCategoryChart({ data, onSelect }: HorizontalCategoryChartProps) {
  const option = useMemo<EChartsOption>(
    () => ({
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(148, 163, 184, 0.08)' } },
        backgroundColor: 'rgba(15, 23, 42, 0.96)',
        borderColor: 'rgba(255,255,255,0.12)',
        textStyle: { color: '#e5e7eb' },
        formatter: (params) => {
          const item = Array.isArray(params) ? params[0] : params
          return item ? `${item.name}<br/>${formatCurrency(Number(item.value))}` : ''
        },
      },
      grid: { top: 8, right: 28, bottom: 12, left: 132 },
      xAxis: {
        type: 'value',
        axisLabel: { color: '#94a3b8', formatter: (value: number) => `${value / 1000}k` },
        splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.12)' } },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: data.map((item) => item.name),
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
            color: (params: { dataIndex: number }) => data[params.dataIndex]?.color || '#94a3b8',
          },
          label: {
            show: true,
            position: 'right',
            color: '#94a3b8',
            formatter: (params: { value: number }) => formatCurrency(params.value),
          },
          emphasis: { focus: 'self' },
          data: data.map((item) => item.value),
        },
      ],
    }),
    [data],
  )

  function handleClick(params: ChartClickParams) {
    if (typeof params.dataIndex !== 'number') return
    const item = data[params.dataIndex]
    if (item) onSelect(item)
  }

  return (
    <InteractiveChartCard
      title="Gastos por categoria"
      subtitle="Barras horizontais para leitura sem rótulos cortados"
      option={option}
      height="315px"
      empty={!data.length}
      onChartClick={handleClick}
    />
  )
}
