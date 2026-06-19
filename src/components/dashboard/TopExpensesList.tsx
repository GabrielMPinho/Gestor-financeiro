import type { Account, Category, Transaction } from '../../types'
import { formatCurrency, formatDate } from '../../utils/formatters'
import { EmptyState } from '../ui/EmptyState'
import { SectionCard } from '../ui/SectionCard'

type TopExpensesListProps = {
  accounts: Account[]
  categories: Category[]
  description?: string
  mode?: 'expenses' | 'all'
  onSelect: (transaction: Transaction) => void
  title?: string
  transactions: Transaction[]
}

export function TopExpensesList({
  accounts,
  categories,
  description = 'Os principais impactos do período em uma leitura rápida.',
  mode = 'expenses',
  onSelect,
  title = 'Maiores despesas',
  transactions,
}: TopExpensesListProps) {
  const categoryMap = Object.fromEntries(categories.map((category) => [category.id, category]))
  const accountMap = Object.fromEntries(accounts.map((account) => [account.id, account]))
  const visibleTransactions = transactions
    .filter((transaction) => mode === 'all' || transaction.type === 'expense')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)

  return (
    <SectionCard
      title={title}
      description={description}
      contentClassName="space-y-3"
    >
      {visibleTransactions.length ? (
        visibleTransactions.map((transaction, index) => (
          <button
            key={transaction.id}
            type="button"
            className="focus-ring w-full rounded-lg border border-white/[0.07] bg-white/[0.025] p-3 text-left transition hover:border-white/15 hover:bg-white/[0.045]"
            onClick={() => onSelect(transaction)}
          >
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] font-mono text-xs font-semibold text-slate-300">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white" title={transaction.description}>
                      {transaction.description}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {categoryMap[transaction.categoryId]?.name} • {accountMap[transaction.accountId]?.name} • {formatDate(transaction.date)}
                    </p>
                  </div>
                  <p className={`shrink-0 font-mono text-sm font-semibold ${transaction.type === 'income' ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </p>
                </div>
              </div>
            </div>
          </button>
        ))
      ) : (
        <EmptyState title="Sem movimentações no período" description="Quando houver dados no recorte, os maiores valores aparecerão aqui." />
      )}
    </SectionCard>
  )
}
