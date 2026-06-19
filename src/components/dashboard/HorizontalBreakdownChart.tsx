import { useMemo } from 'react'
import type { EChartsOption } from 'echarts'
import { formatCurrency } from '../../utils/formatters'
import { InteractiveChartCard } from './InteractiveChartCard'

export type HorizontalBreakdownItem = {
  color: string
  name: string
  value: number
}

type HorizontalBreakdownChartProps = {
  data: HorizontalBreakdownItem[]
  subtitle: string
  title: string
}

export function HorizontalBreakdownChart({ data, subtitle, title }: HorizontalBreakdownChartProps) {
  const option = useMemo<EChartsOption>(
    () => ({
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(148, 163, 184, 0.06)' } },
        backgroundColor: 'rgba(15, 23, 42, 0.96)',
        borderColor: 'rgba(255,255,255,0.12)',
        textStyle: { color: '#e5e7eb' },
        formatter: (params) => {
          const item = Array.isArray(params) ? params[0] : params
          return item ? `${item.name}<br/>${formatCurrency(Number(item.value))}` : ''
        },
      },
      grid: { top: 8, right: 34, bottom: 12, left: 132 },
      xAxis: {
        type: 'value',
        axisLabel: { color: '#94a3b8', formatter: (value: number) => `${value / 1000}k` },
        splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.08)' } },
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
          barWidth: 10,
          itemStyle: {
            borderRadius: [0, 2, 2, 0],
            color: (params: { dataIndex: number }) => data[params.dataIndex]?.color || '#94a3b8',
          },
          label: {
            show: true,
            position: 'right',
            color: '#94a3b8',
            formatter: (params) => formatCurrency(Number(params.value || 0)),
          },
          emphasis: { focus: 'self' },
          data: data.map((item) => item.value),
        },
      ],
    }),
    [data],
  )

  return (
    <InteractiveChartCard
      title={title}
      subtitle={subtitle}
      option={option}
      height="300px"
      empty={!data.length}
    />
  )
}
