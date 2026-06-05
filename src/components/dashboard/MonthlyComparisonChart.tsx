import { useMemo } from 'react'
import type { EChartsOption } from 'echarts'
import type { MonthlyPerformance } from '../../types'
import { formatCurrency } from '../../utils/formatters'
import { InteractiveChartCard, type ChartClickParams } from './InteractiveChartCard'

type MonthlyComparisonChartProps = {
  data: MonthlyPerformance[]
  onSelect: (payload: { item: MonthlyPerformance; params: ChartClickParams }) => void
}

export function MonthlyComparisonChart({ data, onSelect }: MonthlyComparisonChartProps) {
  const option = useMemo<EChartsOption>(
    () => ({
      color: ['#86efac', '#fb7185'],
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(148, 163, 184, 0.08)' } },
        backgroundColor: 'rgba(15, 23, 42, 0.96)',
        borderColor: 'rgba(255,255,255,0.12)',
        textStyle: { color: '#e5e7eb' },
        valueFormatter: (value) => formatCurrency(Number(value)),
      },
      legend: {
        top: 0,
        right: 0,
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { color: '#94a3b8' },
      },
      grid: { top: 42, right: 12, bottom: 28, left: 58 },
      xAxis: {
        type: 'category',
        data: data.map((item) => item.month),
        axisLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.18)' } },
        axisTick: { show: false },
        axisLabel: { color: '#94a3b8' },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: '#94a3b8', formatter: (value: number) => `${value / 1000}k` },
        splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.12)' } },
      },
      series: [
        {
          name: 'Receitas',
          type: 'bar',
          barWidth: 16,
          barGap: '16%',
          itemStyle: { borderRadius: [4, 4, 0, 0] },
          emphasis: { focus: 'series' },
          data: data.map((item) => item.income),
        },
        {
          name: 'Despesas',
          type: 'bar',
          barWidth: 16,
          itemStyle: { borderRadius: [4, 4, 0, 0] },
          emphasis: { focus: 'series' },
          data: data.map((item) => item.expense),
        },
      ],
    }),
    [data],
  )

  function handleClick(params: ChartClickParams) {
    if (typeof params.dataIndex !== 'number') return
    const item = data[params.dataIndex]
    if (item) onSelect({ item, params })
  }

  return (
    <InteractiveChartCard
      title="Receitas vs despesas"
      subtitle="Comparativo mensal"
      option={option}
      height="315px"
      empty={!data.length}
      onChartClick={handleClick}
    />
  )
}
