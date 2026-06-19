import { useMemo } from 'react'
import type { EChartsOption } from 'echarts'
import type { CashFlowPoint } from '../../data/dashboardData'
import { formatCurrency } from '../../utils/formatters'
import { InteractiveChartCard } from './InteractiveChartCard'

type FutureCashFlowChartProps = {
  data: CashFlowPoint[]
}

export function FutureCashFlowChart({ data }: FutureCashFlowChartProps) {
  const option = useMemo<EChartsOption>(
    () => ({
      color: ['#78d8a4', '#e86f86', '#d9b55f'],
      tooltip: {
        trigger: 'axis',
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
      grid: { top: 42, right: 16, bottom: 30, left: 58 },
      xAxis: {
        type: 'category',
        data: data.map((item) => item.label),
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
          name: 'Entradas',
          type: 'bar',
          barWidth: 10,
          itemStyle: { borderRadius: [2, 2, 0, 0] },
          data: data.map((item) => item.income),
        },
        {
          name: 'Saídas',
          type: 'bar',
          barWidth: 10,
          itemStyle: { borderRadius: [2, 2, 0, 0] },
          data: data.map((item) => item.expense),
        },
        {
          name: 'Saldo projetado',
          type: 'line',
          smooth: true,
          showSymbol: false,
          symbolSize: 5,
          lineStyle: { width: 2 },
          data: data.map((item) => item.projectedBalance),
        },
      ],
    }),
    [data],
  )

  const lowestBalance = data.reduce((lowest, item) => Math.min(lowest, item.projectedBalance), Number.POSITIVE_INFINITY)
  const subtitle =
    lowestBalance < 0
      ? 'Risco de saldo negativo no período projetado'
      : `Menor saldo previsto: ${formatCurrency(Number.isFinite(lowestBalance) ? lowestBalance : 0)}`

  return (
    <InteractiveChartCard
      title="Fluxo de caixa futuro"
      subtitle={subtitle}
      option={option}
      height="300px"
      empty={!data.length}
    />
  )
}
