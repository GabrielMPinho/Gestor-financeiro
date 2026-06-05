import { ArrowUpRight, X } from '@lucide/react'
import type { Account, Category, DetailModel } from '../../types'
import { formatCurrency, formatDate } from '../../utils/formatters'
import { Button } from '../ui/Button'

type DetailDrawerProps = {
  accounts: Account[]
  categories: Category[]
  detail: DetailModel | null
  onClose: () => void
  open: boolean
}

export function DetailDrawer({ accounts, categories, detail, onClose, open }: DetailDrawerProps) {
  if (!open || !detail) return null

  const categoryMap = Object.fromEntries(categories.map((category) => [category.id, category]))
  const accountMap = Object.fromEntries(accounts.map((account) => [account.id, account]))
  const largestTransaction = detail.largestTransaction || detail.transactions[0] || null

  return (
    <div className="fixed inset-0 z-50 bg-black/45">
      <button className="absolute inset-0 h-full w-full cursor-default" aria-label="Fechar detalhes" onClick={onClose} />

      <aside
        className="absolute right-0 top-0 h-full w-full max-w-[460px] overflow-y-auto border-l border-white/[0.08] bg-obsidian-950 p-5"
        role="dialog"
        aria-modal="true"
      >
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{detail.label}</p>
            <h2 className="mt-2 text-xl font-bold text-white">{detail.title}</h2>
            {detail.description ? <p className="mt-2 text-sm leading-6 text-slate-400">{detail.description}</p> : null}
          </div>
          <Button variant="ghost" size="sm" aria-label="Fechar detalhes" icon={<X className="h-4 w-4" />} onClick={onClose} />
        </header>

        <section className="mt-6 grid grid-cols-2 gap-3">
          <div className="panel-subtle p-3">
            <p className="text-xs text-slate-500">Valor total</p>
            <p className="mt-2 font-mono text-lg font-semibold text-white">{formatCurrency(detail.total || 0)}</p>
          </div>
          <div className="panel-subtle p-3">
            <p className="text-xs text-slate-500">Transações</p>
            <p className="mt-2 font-mono text-lg font-semibold text-white">{detail.count || 0}</p>
          </div>
          <div className="panel-subtle p-3">
            <p className="text-xs text-slate-500">Mês anterior</p>
            <p className={`mt-2 font-mono text-lg font-semibold ${detail.previousDelta >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
              {detail.previousDelta >= 0 ? '+' : ''}
              {detail.previousDelta}%
            </p>
          </div>
          <div className="panel-subtle p-3">
            <p className="text-xs text-slate-500">Maior valor</p>
            <p className="mt-2 font-mono text-lg font-semibold text-white">
              {formatCurrency(largestTransaction?.amount || detail.largestAmount || 0)}
            </p>
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-white">Movimentações relacionadas</h3>
            <span className="text-xs text-slate-500">{detail.transactions.length} itens</span>
          </div>

          {detail.transactions.length ? (
            <div className="divide-y divide-white/[0.07] rounded-lg border border-white/[0.08]">
              {detail.transactions.slice(0, 6).map((transaction) => (
                <article key={transaction.id} className="p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white" title={transaction.description}>
                        {transaction.description}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {categoryMap[transaction.categoryId]?.name} • {accountMap[transaction.accountId]?.name} • {formatDate(transaction.date)}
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
                </article>
              ))}
            </div>
          ) : (
            <div className="panel-subtle p-4 text-sm leading-6 text-slate-400">
              Ainda não há transações detalhadas para este agregado nos mocks.
            </div>
          )}
        </section>

        <Button className="mt-6" variant="secondary" full icon={<ArrowUpRight className="h-4 w-4" />}>
          Ver mais detalhes
        </Button>
      </aside>
    </div>
  )
}
