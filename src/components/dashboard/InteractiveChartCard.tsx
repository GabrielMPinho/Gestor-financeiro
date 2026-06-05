import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import { EmptyState } from '../ui/EmptyState'
import { LoadingState } from '../ui/LoadingState'

export type ChartClickParams = {
  dataIndex?: number
  name?: string
  seriesName?: string
  value?: number | number[]
}

type InteractiveChartCardProps = {
  title: string
  subtitle?: string
  option: EChartsOption
  height?: string
  loading?: boolean
  empty?: boolean
  onChartClick?: (params: ChartClickParams) => void
}

function EChart({
  height,
  onChartClick,
  option,
}: {
  height: string
  onChartClick?: (params: ChartClickParams) => void
  option: EChartsOption
}) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!ref.current) return undefined

    const chart = echarts.init(ref.current)
    const resizeObserver = new ResizeObserver(() => chart.resize())

    chart.setOption(option, true)
    resizeObserver.observe(ref.current)

    if (onChartClick) {
      chart.on('click', (params) => onChartClick(params as ChartClickParams))
    }

    return () => {
      resizeObserver.disconnect()
      chart.dispose()
    }
  }, [onChartClick, option])

  return <div ref={ref} className="cursor-pointer" style={{ height }} />
}

export function InteractiveChartCard({
  empty = false,
  height = '300px',
  loading = false,
  onChartClick,
  option,
  subtitle,
  title,
}: InteractiveChartCardProps) {
  return (
    <section className="panel p-4">
      <header className="mb-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-white sm:text-base">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
        </div>
      </header>

      {loading ? (
        <LoadingState rows={4} />
      ) : empty ? (
        <EmptyState title="Sem dados para exibir" description="Ajuste os filtros ou revise os mocks do dashboard." />
      ) : (
        <EChart height={height} option={option} onChartClick={onChartClick} />
      )}
    </section>
  )
}
