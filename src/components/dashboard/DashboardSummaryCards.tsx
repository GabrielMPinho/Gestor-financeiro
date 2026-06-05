import type { Transaction } from '../../types'
import { cn } from '../../utils/cn'

export type SummaryCardModel = {
  key: string
  title: string
  value: string
  total: number
  subtitle: string
  variation: string
  tone: 'positive' | 'negative' | 'neutral' | 'warning'
  previousDelta: number
  transactions: Transaction[]
}

type DashboardSummaryCardsProps = {
  cards: SummaryCardModel[]
  selectedKey?: string
  onSelect: (card: SummaryCardModel) => void
}

const toneClasses = {
  positive: 'text-emerald-300',
  negative: 'text-rose-300',
  neutral: 'text-slate-300',
  warning: 'text-amber-300',
}

export function DashboardSummaryCards({ cards, onSelect, selectedKey }: DashboardSummaryCardsProps) {
  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <button
          key={card.key}
          type="button"
          className={cn(
            'focus-ring panel group p-4 text-left transition duration-200 hover:border-white/15 hover:bg-white/[0.055]',
            selectedKey === card.key && 'border-white/20 bg-white/[0.06]',
          )}
          aria-pressed={selectedKey === card.key}
          onClick={() => onSelect(card)}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{card.title}</p>
              <p className="mt-3 font-mono text-2xl font-semibold leading-none text-white">{card.value}</p>
            </div>
            <span
              className={cn(
                'mt-0.5 h-2 w-2 shrink-0 rounded-full',
                card.tone === 'negative'
                  ? 'bg-rose-300'
                  : card.tone === 'warning'
                    ? 'bg-amber-300'
                    : card.tone === 'positive'
                      ? 'bg-emerald-300'
                      : 'bg-slate-400',
              )}
            />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 text-xs">
            <span className="truncate text-slate-500">{card.subtitle}</span>
            <span className={cn('font-semibold', toneClasses[card.tone])}>{card.variation}</span>
          </div>
        </button>
      ))}
    </section>
  )
}
