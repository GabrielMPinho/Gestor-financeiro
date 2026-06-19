import { useEffect, useMemo, useState } from 'react'
import type { EChartsOption } from 'echarts'
import { formatCurrency } from '../../utils/formatters'
import { InteractiveChartCard } from './InteractiveChartCard'

export type DonutCompositionItem = {
  color: string
  name: string
  value: number
}

type DonutCompositionChartProps = {
  data: DonutCompositionItem[]
  height?: string
  label: string
  subtitle: string
  title: string
  total: number
}

export function DonutCompositionChart({ data, height = '340px', label, subtitle, title, total }: DonutCompositionChartProps) {
  const [selectedItems, setSelectedItems] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setSelectedItems(Object.fromEntries(data.map((item) => [item.name, true])))
  }, [data])

  const visibleTotal = useMemo(() => {
    const hasSelection = Object.keys(selectedItems).length > 0
    if (!hasSelection) return total

    return data.reduce((sum, item) => (selectedItems[item.name] !== false ? sum + item.value : sum), 0)
  }, [data, selectedItems, total])

  const option = useMemo<EChartsOption>(
    () => ({
      animation: true,
      animationDuration: 720,
      animationDurationUpdate: 480,
      animationEasing: 'cubicOut',
      animationEasingUpdate: 'cubicInOut',
      color: data.map((item) => item.color),
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(15, 23, 42, 0.96)',
        borderColor: 'rgba(255,255,255,0.12)',
        textStyle: { color: '#e5e7eb' },
        formatter: (params) => {
          const item = Array.isArray(params) ? params[0] : params
          const value = Number(item?.value || 0)
          return item ? `${item.name}<br/>${formatCurrency(value)}` : ''
        },
      },
      legend: {
        bottom: 0,
        data: data.map((item) => item.name),
        icon: 'rect',
        left: 'center',
        itemGap: 16,
        itemWidth: 18,
        itemHeight: 18,
        inactiveColor: 'rgba(148, 163, 184, 0.35)',
        selected: selectedItems,
        selectedMode: true,
        textStyle: { color: '#cbd5e1', fontSize: 13, fontWeight: 700 },
      },
      graphic: [
        {
          type: 'text',
          left: 'center',
          top: '41%',
          style: {
            fill: '#f8fafc',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20,
            fontWeight: 600,
            text: formatCurrency(visibleTotal),
            textAlign: 'center',
          },
        },
        {
          type: 'text',
          left: 'center',
          top: '52%',
          style: {
            fill: '#94a3b8',
            fontFamily: 'Manrope, sans-serif',
            fontSize: 12,
            fontWeight: 600,
            text: label,
            textAlign: 'center',
          },
        },
      ],
      series: [
        {
          name: label,
          type: 'pie',
          animationType: 'scale',
          animationTypeUpdate: 'transition',
          universalTransition: true,
          radius: ['51%', '68%'],
          center: ['50%', '44%'],
          avoidLabelOverlap: true,
          minAngle: 4,
          padAngle: 1,
          itemStyle: {
            borderColor: '#0b1018',
            borderWidth: 2,
            borderRadius: 2,
          },
          label: { show: false },
          labelLine: { show: false },
          emphasis: {
            scaleSize: 3,
            label: { show: false },
          },
          data: data.map((item) => ({
            name: item.name,
            value: item.value,
            itemStyle: { color: item.color },
          })),
        },
      ],
    }),
    [data, label, selectedItems, visibleTotal],
  )

  return (
    <InteractiveChartCard
      title={title}
      subtitle={subtitle}
      option={option}
      height={height}
      empty={!data.length}
      onLegendSelectChanged={(params) => {
        if (params.selected) setSelectedItems(params.selected)
      }}
    />
  )
}
