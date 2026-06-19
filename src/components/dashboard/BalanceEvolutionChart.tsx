import { useMemo } from 'react'
import type { EChartsOption } from 'echarts'
import type { TimeSeriesPoint } from '../../types'
import { formatCurrency } from '../../utils/formatters'
import { InteractiveChartCard, type ChartClickParams } from './InteractiveChartCard'

type BalanceEvolutionChartProps = {
  data: TimeSeriesPoint[]
  seriesName?: string
  subtitle?: string
  title?: string
  onSelect: (payload: { item: TimeSeriesPoint; params: ChartClickParams }) => void
}

export function BalanceEvolutionChart({
  data,
  onSelect,
  seriesName = 'Saldo',
  subtitle = 'Acompanhe a evolução do saldo no recorte atual',
  title = 'Evolução do saldo',
}: BalanceEvolutionChartProps) {
  const option = useMemo<EChartsOption>(
    () => ({
      color: ['#7aa7ff'],
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(15, 23, 42, 0.96)',
        borderColor: 'rgba(255,255,255,0.12)',
        textStyle: { color: '#e5e7eb' },
        valueFormatter: (value) => formatCurrency(Number(value)),
      },
      grid: { top: 24, right: 18, bottom: 30, left: 58 },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: data.map((item) => item.month),
        axisLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.18)' } },
        axisTick: { show: false },
        axisLabel: { color: '#94a3b8' },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: '#94a3b8', formatter: (value: number) => `${value / 1000}k` },
        splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.08)' } },
      },
      series: [
        {
          name: seriesName,
          type: 'line',
          smooth: true,
          showSymbol: false,
          symbolSize: 5,
          lineStyle: { width: 2 },
          areaStyle: { color: 'rgba(122, 167, 255, 0.08)' },
          emphasis: { focus: 'series' },
          data: data.map((item) => item.value),
        },
      ],
    }),
    [data, seriesName],
  )

  function handleClick(params: ChartClickParams) {
    if (typeof params.dataIndex !== 'number') return
    const item = data[params.dataIndex]
    if (item) onSelect({ item, params })
  }

  return (
    <InteractiveChartCard
      title={title}
      subtitle={subtitle}
      option={option}
      height="280px"
      empty={!data.length}
      onChartClick={handleClick}
    />
  )
}
