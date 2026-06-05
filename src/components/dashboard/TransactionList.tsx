import type { Account, Category, Transaction } from '../../types'
import { formatCurrency, formatDate } from '../../utils/formatters'
import { EmptyState } from '../ui/EmptyState'

type TransactionListProps = {
  accounts: Account[]
  categories: Category[]
  onSelect: (transaction: Transaction) => void
  transactions: Transaction[]
}

export function TransactionList({ accounts, categories, onSelect, transactions }: TransactionListProps) {
  const categoryMap = Object.fromEntries(categories.map((category) => [category.id, category]))
  const accountMap = Object.fromEntries(accounts.map((account) => [account.id, account]))

  if (!transactions.length) {
    return (
      <EmptyState
        title="Nenhuma movimentação encontrada"
        description="Ajuste os filtros para ver transações relacionadas."
      />
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-white/[0.08]">
      <table className="hidden w-full table-fixed divide-y divide-white/[0.08] md:table">
        <thead className="bg-white/[0.025]">
          <tr className="text-left text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
            <th className="px-4 py-3">Descrição</th>
            <th className="px-4 py-3">Categoria</th>
            <th className="px-4 py-3">Conta</th>
            <th className="px-4 py-3">Data</th>
            <th className="px-4 py-3 text-right">Valor</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.07]">
          {transactions.map((transaction) => (
            <tr
              key={transaction.id}
              className="cursor-pointer transition hover:bg-white/[0.035]"
              onClick={() => onSelect(transaction)}
            >
              <td className="px-4 py-3">
                <p className="truncate text-sm font-semibold text-white" title={transaction.description}>
                  {transaction.description}
                </p>
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex max-w-full items-center gap-2 text-sm text-slate-300">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: categoryMap[transaction.categoryId]?.color || '#94a3b8' }}
                  />
                  <span className="truncate" title={categoryMap[transaction.categoryId]?.name}>
                    {categoryMap[transaction.categoryId]?.name}
                  </span>
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-slate-400">{accountMap[transaction.accountId]?.name}</td>
              <td className="px-4 py-3 text-sm text-slate-400">{formatDate(transaction.date)}</td>
              <td
                className={`px-4 py-3 text-right font-mono text-sm font-semibold ${
                  transaction.type === 'income' ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex rounded-md border px-2 py-1 text-xs font-semibold ${
                    transaction.paid
                      ? 'border-emerald-300/15 bg-emerald-300/[0.08] text-emerald-300'
                      : 'border-amber-300/15 bg-amber-300/[0.08] text-amber-300'
                  }`}
                >
                  {transaction.paid ? 'Pago' : 'Pendente'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="divide-y divide-white/[0.07] md:hidden">
        {transactions.map((transaction) => (
          <button
            key={transaction.id}
            type="button"
            className="w-full p-4 text-left transition hover:bg-white/[0.035]"
            onClick={() => onSelect(transaction)}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white" title={transaction.description}>
                  {transaction.description}
                </p>
                <p className="mt-1 truncate text-xs text-slate-500">
                  {categoryMap[transaction.categoryId]?.name} • {accountMap[transaction.accountId]?.name}
                </p>
              </div>
              <p
                className={`shrink-0 font-mono text-sm font-semibold ${
                  transaction.type === 'income' ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
