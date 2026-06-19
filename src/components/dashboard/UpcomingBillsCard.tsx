import { CalendarClock } from 'lucide-react'
import type { UpcomingBill } from '../../data/dashboardData'
import { cn } from '../../utils/cn'
import { formatCurrency, formatDate } from '../../utils/formatters'
import { EmptyState } from '../ui/EmptyState'
import { SectionCard } from '../ui/SectionCard'
import { StatusBadge } from '../ui/StatusBadge'

type UpcomingBillsCardProps = {
  bills: UpcomingBill[]
  description?: string
  title?: string
}

const statusLabels: Record<UpcomingBill['status'], string> = {
  overdue: 'Atrasada',
  today: 'Vence hoje',
  next7: 'Próximos 7 dias',
  next15: 'Próximos 15 dias',
  next30: 'Próximos 30 dias',
}

const statusTone: Record<UpcomingBill['status'], 'danger' | 'warning' | 'info'> = {
  overdue: 'danger',
  today: 'warning',
  next7: 'warning',
  next15: 'info',
  next30: 'info',
}

export function UpcomingBillsCard({
  bills,
  description = 'Vencimentos agrupados para orientar a próxima ação.',
  title = 'Contas a pagar',
}: UpcomingBillsCardProps) {
  const total = bills.reduce((sum, bill) => sum + bill.amount, 0)
  const nextBill = [...bills].sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0]

  return (
    <SectionCard
      title={title}
      description={description}
      action={
        <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs text-slate-300">
          <CalendarClock className="h-4 w-4 text-amber-300" aria-hidden="true" />
          {formatCurrency(total)}
        </div>
      }
      contentClassName="space-y-3"
    >
      {bills.length ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="panel-subtle p-3">
              <p className="text-xs text-slate-500">Quantidade</p>
              <p className="mt-2 font-mono text-lg font-semibold text-white">{bills.length} contas</p>
            </div>
            <div className="panel-subtle p-3">
              <p className="text-xs text-slate-500">Próxima data crítica</p>
              <p className="mt-2 font-mono text-lg font-semibold text-white">{formatDate(nextBill?.dueDate || '')}</p>
            </div>
          </div>
          <div className="space-y-2">
            {bills.slice(0, 4).map((bill) => (
              <article
                key={bill.id}
                className={cn(
                  'rounded-lg border border-white/[0.07] bg-white/[0.025] p-3',
                  bill.status === 'overdue' && 'border-rose-300/20 bg-rose-300/[0.06]',
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white" title={bill.title}>
                      {bill.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {bill.category} • {bill.account} • {formatDate(bill.dueDate)}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-sm font-semibold text-white">{formatCurrency(bill.amount)}</p>
                </div>
                <StatusBadge className="mt-3" tone={statusTone[bill.status]}>
                  {statusLabels[bill.status]}
                </StatusBadge>
              </article>
            ))}
          </div>
        </>
      ) : (
        <EmptyState title="Nenhuma conta pendente" description="As próximas contas aparecerão aqui quando existirem vencimentos." />
      )}
    </SectionCard>
  )
}
