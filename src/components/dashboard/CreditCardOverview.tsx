import { CreditCard } from 'lucide-react'
import type { CreditCardSnapshot } from '../../data/dashboardData'
import { cn } from '../../utils/cn'
import { formatCurrency, formatDate, formatPercentage } from '../../utils/formatters'
import { EmptyState } from '../ui/EmptyState'
import { SectionCard } from '../ui/SectionCard'
import { StatusBadge } from '../ui/StatusBadge'

type CreditCardOverviewProps = {
  cards: CreditCardSnapshot[]
  monthlyIncome: number
}

export function CreditCardOverview({ cards, monthlyIncome }: CreditCardOverviewProps) {
  const totalInvoice = cards.reduce((sum, card) => sum + card.invoiceAmount, 0)
  const incomeCommitment = monthlyIncome ? (totalInvoice / monthlyIncome) * 100 : 0

  return (
    <SectionCard
      title="Cartão de crédito"
      description="Fatura, limite e impacto na renda do mês."
      action={
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-violet-300">
          <CreditCard className="h-4 w-4" aria-hidden="true" />
        </span>
      }
      contentClassName="space-y-4"
    >
      {cards.length ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="panel-subtle p-3">
              <p className="text-xs text-slate-500">Fatura atual</p>
              <p className="mt-2 font-mono text-lg font-semibold text-white">{formatCurrency(totalInvoice)}</p>
            </div>
            <div className="panel-subtle p-3">
              <p className="text-xs text-slate-500">Compromete da renda</p>
              <p className="mt-2 font-mono text-lg font-semibold text-white">{formatPercentage(incomeCommitment)}</p>
            </div>
          </div>

          <div className="space-y-3">
            {cards.map((card) => {
              const usedPercentage = card.limitTotal ? (card.limitUsed / card.limitTotal) * 100 : 0
              const availableLimit = card.limitTotal - card.limitUsed
              const alert = usedPercentage >= 70

              return (
                <article key={card.id} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white" title={card.name}>
                        {card.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">Vence em {formatDate(card.dueDate)}</p>
                    </div>
                    <StatusBadge tone={alert ? 'warning' : 'info'}>{formatPercentage(usedPercentage)} usado</StatusBadge>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <span
                      className={cn('block h-full rounded-full', alert ? 'bg-amber-300' : 'bg-violet-300')}
                      style={{ width: `${Math.min(usedPercentage, 100)}%` }}
                    />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-slate-500">Disponível</p>
                      <p className="mt-1 font-mono font-semibold text-white">{formatCurrency(availableLimit)}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Parcelas futuras</p>
                      <p className="mt-1 font-mono font-semibold text-white">{formatCurrency(card.installmentsFuture)}</p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </>
      ) : (
        <EmptyState title="Nenhum cartão cadastrado" description="Os cartões aparecerão aqui quando forem adicionados." />
      )}
    </SectionCard>
  )
}
