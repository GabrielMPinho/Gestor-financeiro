import { AlertTriangle, CheckCircle2, Info, TrendingUp } from 'lucide-react'
import type { FinancialInsight } from '../../data/dashboardData'
import { cn } from '../../utils/cn'
import { SectionCard } from '../ui/SectionCard'

type FinancialInsightsProps = {
  insights: FinancialInsight[]
}

const insightStyles = {
  success: {
    icon: CheckCircle2,
    className: 'border-emerald-300/15 bg-emerald-300/[0.06] text-emerald-300',
  },
  warning: {
    icon: AlertTriangle,
    className: 'border-amber-300/15 bg-amber-300/[0.06] text-amber-300',
  },
  danger: {
    icon: AlertTriangle,
    className: 'border-rose-300/15 bg-rose-300/[0.06] text-rose-300',
  },
  info: {
    icon: Info,
    className: 'border-sky-300/15 bg-sky-300/[0.06] text-sky-300',
  },
}

export function FinancialInsights({ insights }: FinancialInsightsProps) {
  return (
    <SectionCard
      title="Diagnóstico financeiro"
      description="Alertas e oportunidades para decidir o próximo movimento."
      action={
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-emerald-300">
          <TrendingUp className="h-4 w-4" aria-hidden="true" />
        </span>
      }
    >
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {insights.map((insight) => {
          const Icon = insightStyles[insight.tone].icon

          return (
            <article key={insight.id} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-4">
              <span
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-lg border',
                  insightStyles[insight.tone].className,
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-sm font-bold text-white">{insight.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{insight.description}</p>
            </article>
          )
        })}
      </div>
    </SectionCard>
  )
}
