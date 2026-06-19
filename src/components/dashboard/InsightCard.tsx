import type { ReactNode } from 'react'
import { AlertTriangle, CheckCircle2, Info, TrendingUp } from 'lucide-react'
import { cn } from '../../utils/cn'

type InsightTone = 'success' | 'warning' | 'info' | 'investment'

type InsightCardProps = {
  description: string
  title: string
  tone?: InsightTone
  value?: ReactNode
}

const styles: Record<InsightTone, { icon: typeof Info; className: string }> = {
  success: { icon: CheckCircle2, className: 'border-emerald-300/15 bg-emerald-300/[0.08] text-emerald-300' },
  warning: { icon: AlertTriangle, className: 'border-amber-300/15 bg-amber-300/[0.08] text-amber-300' },
  info: { icon: Info, className: 'border-sky-300/15 bg-sky-300/[0.08] text-sky-300' },
  investment: { icon: TrendingUp, className: 'border-violet-300/15 bg-violet-300/[0.08] text-violet-300' },
}

export function InsightCard({ description, title, tone = 'info', value }: InsightCardProps) {
  const Icon = styles[tone].icon

  return (
    <article className="rounded-lg border border-white/[0.08] bg-white/[0.025] p-4">
      <div className="flex items-start gap-3">
        <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border', styles[tone].className)}>
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-white">{title}</h3>
            {value ? <span className="font-mono text-xs font-semibold text-slate-300">{value}</span> : null}
          </div>
          <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>
        </div>
      </div>
    </article>
  )
}
