import type { ElementType } from 'react'
import { Landmark, PiggyBank, Wallet, WalletCards } from '@lucide/react'
import type { Account } from '../types'
import { formatCurrency } from '../utils/formatters'

const icons: Record<string, ElementType> = {
  Landmark,
  PiggyBank,
  Wallet,
  WalletCards,
}

type AccountCardProps = {
  account: Account
}

export function AccountCard({ account }: AccountCardProps) {
  const Icon = icons[account.icon] || Wallet
  const flowPrefix = account.monthFlow >= 0 ? '+' : '-'

  return (
    <article className="panel p-5 transition duration-200 hover:border-white/15">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-base font-bold text-white">{account.name}</p>
          <p className="mt-1 text-sm text-slate-500">
            {account.type} • {account.institution}
          </p>
        </div>
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10"
          style={{ color: account.color, backgroundColor: `${account.color}16` }}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <p className="mt-8 font-mono text-2xl font-semibold text-white">{formatCurrency(account.balance)}</p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
        <span className="text-slate-500">Fluxo no mês</span>
        <span className={`font-mono font-semibold ${account.monthFlow >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
          {flowPrefix} {formatCurrency(Math.abs(account.monthFlow))}
        </span>
      </div>
    </article>
  )
}
