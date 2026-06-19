import { Target } from 'lucide-react'
import type { FinancialGoal } from '../../data/dashboardData'
import { calculateGoalProgress } from '../../utils/financialCalculations'
import { formatCurrency, formatDate, formatPercentage } from '../../utils/formatters'
import { EmptyState } from '../ui/EmptyState'
import { SectionCard } from '../ui/SectionCard'

type FinancialGoalsCardProps = {
  goals: FinancialGoal[]
}

export function FinancialGoalsCard({ goals }: FinancialGoalsCardProps) {
  return (
    <SectionCard
      title="Metas financeiras"
      description="Objetivos prioritários com progresso atual."
      action={
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-sky-300">
          <Target className="h-4 w-4" aria-hidden="true" />
        </span>
      }
      contentClassName="space-y-3"
    >
      {goals.length ? (
        goals.slice(0, 3).map((goal) => {
          const progress = calculateGoalProgress(goal.currentValue, goal.targetValue)

          return (
            <article key={goal.id} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white" title={goal.title}>
                    {goal.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Prazo {formatDate(goal.deadline)}</p>
                </div>
                <p className="shrink-0 font-mono text-sm font-semibold text-white">{formatPercentage(progress)}</p>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <span className="block h-full rounded-full bg-sky-300" style={{ width: `${progress}%` }} />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 text-xs text-slate-500">
                <span>{formatCurrency(goal.currentValue)}</span>
                <span>{formatCurrency(goal.targetValue)}</span>
              </div>
            </article>
          )
        })
      ) : (
        <EmptyState title="Nenhuma meta ativa" description="Suas metas prioritárias aparecerão aqui." />
      )}
    </SectionCard>
  )
}
