import { Landmark } from 'lucide-react'
import type { DebtSnapshot } from '../../data/dashboardData'
import { formatCurrency, formatDate } from '../../utils/formatters'
import { EmptyState } from '../ui/EmptyState'
import { SectionCard } from '../ui/SectionCard'

type DebtsOverviewProps = {
  debts: DebtSnapshot[]
}

export function DebtsOverview({ debts }: DebtsOverviewProps) {
  const totalDebt = debts.reduce((sum, debt) => sum + debt.remainingAmount, 0)
  const monthlyCommitment = debts.reduce((sum, debt) => sum + debt.monthlyPayment, 0)
  const nextDebt = [...debts].sort((a, b) => a.nextDueDate.localeCompare(b.nextDueDate))[0]

  return (
    <SectionCard
      title="Dívidas e parcelamentos"
      description="Compromissos que consomem renda futura."
      action={
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-300">
          <Landmark className="h-4 w-4" aria-hidden="true" />
        </span>
      }
      contentClassName="space-y-4"
    >
      {debts.length ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="panel-subtle p-3">
              <p className="text-xs text-slate-500">Dívida restante</p>
              <p className="mt-2 font-mono text-lg font-semibold text-white">{formatCurrency(totalDebt)}</p>
            </div>
            <div className="panel-subtle p-3">
              <p className="text-xs text-slate-500">Compromisso mensal</p>
              <p className="mt-2 font-mono text-lg font-semibold text-white">{formatCurrency(monthlyCommitment)}</p>
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
            <p className="text-xs text-slate-500">Próxima parcela</p>
            <p className="mt-2 text-sm font-semibold text-white">
              {nextDebt?.title} • {formatCurrency(nextDebt?.monthlyPayment || 0)}
            </p>
            <p className="mt-1 text-xs text-slate-500">{formatDate(nextDebt?.nextDueDate || '')}</p>
          </div>

          <div className="space-y-2">
            {debts.slice(0, 2).map((debt) => (
              <article key={debt.id} className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white" title={debt.title}>
                    {debt.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{debt.installmentsLeft} parcelas restantes</p>
                </div>
                <p className="shrink-0 font-mono text-sm font-semibold text-white">{formatCurrency(debt.remainingAmount)}</p>
              </article>
            ))}
          </div>
        </>
      ) : (
        <EmptyState title="Sem dívidas ativas" description="Parcelamentos futuros aparecerão aqui quando existirem." />
      )}
    </SectionCard>
  )
}
