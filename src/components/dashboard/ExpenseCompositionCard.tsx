import { PieChart } from 'lucide-react'
import { cn } from '../../utils/cn'
import { classifyCommitmentStatus } from '../../utils/financialCalculations'
import { formatCurrency, formatPercentage } from '../../utils/formatters'
import { SectionCard } from '../ui/SectionCard'
import { StatusBadge } from '../ui/StatusBadge'

type ExpenseCompositionCardProps = {
  eventualExpenses: number
  fixedExpenses: number
  income: number
  variableExpenses: number
}

const statusLabels = {
  positive: 'Saudável',
  neutral: 'Atenção leve',
  attention: 'Alto risco',
  critical: 'Crítico',
}

const statusTone = {
  positive: 'success',
  neutral: 'info',
  attention: 'warning',
  critical: 'danger',
} as const

export function ExpenseCompositionCard({
  eventualExpenses,
  fixedExpenses,
  income,
  variableExpenses,
}: ExpenseCompositionCardProps) {
  const total = fixedExpenses + variableExpenses + eventualExpenses
  const fixedCommitment = income ? (fixedExpenses / income) * 100 : 0
  const status = classifyCommitmentStatus(fixedCommitment)
  const items = [
    { label: 'Fixos', value: fixedExpenses, color: 'bg-sky-300', percent: total ? (fixedExpenses / total) * 100 : 0 },
    { label: 'Variáveis', value: variableExpenses, color: 'bg-amber-300', percent: total ? (variableExpenses / total) * 100 : 0 },
    { label: 'Eventuais', value: eventualExpenses, color: 'bg-violet-300', percent: total ? (eventualExpenses / total) * 100 : 0 },
  ]

  return (
    <SectionCard
      title="Composição dos gastos"
      description="Quanto da rotina financeira já está comprometida."
      action={
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-sky-300">
          <PieChart className="h-4 w-4" aria-hidden="true" />
        </span>
      }
    >
      <div className="space-y-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-3 text-xs text-slate-500">
            <span>Distribuição</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <div className="flex h-3 overflow-hidden rounded-full bg-white/[0.06]">
            {items.map((item) => (
              <span
                key={item.label}
                className={cn('h-full', item.color)}
                style={{ width: `${item.percent}%` }}
                aria-label={`${item.label}: ${formatPercentage(item.percent)}`}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {items.map((item) => (
            <div key={item.label} className="panel-subtle p-3">
              <div className="flex items-center gap-2">
                <span className={cn('h-2 w-2 rounded-full', item.color)} />
                <p className="text-xs font-semibold text-slate-400">{item.label}</p>
              </div>
              <p className="mt-2 font-mono text-sm font-semibold text-white">{formatCurrency(item.value)}</p>
              <p className="mt-1 text-xs text-slate-500">{formatPercentage(item.percent)}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 rounded-lg border border-white/[0.07] bg-white/[0.025] p-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-slate-500">Renda comprometida com fixos</p>
            <p className="mt-1 font-mono text-lg font-semibold text-white">{formatPercentage(fixedCommitment)}</p>
          </div>
          <StatusBadge tone={statusTone[status]}>{statusLabels[status]}</StatusBadge>
        </div>
      </div>
    </SectionCard>
  )
}
