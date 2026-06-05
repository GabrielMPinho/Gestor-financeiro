import { ArrowUpRight, Layers3 } from '@lucide/react'
import type { Account, Investment } from '../types'
import { formatCurrency, formatPercentage } from '../utils/formatters'

type InvestmentCardProps = {
  account?: Account
  investment: Investment
}

export function InvestmentCard({ account, investment }: InvestmentCardProps) {
  const maxValue = Math.max(...investment.series)

  return (
    <article className="panel p-5 transition duration-200 hover:border-white/15">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-base font-bold text-white">{investment.name}</p>
          <p className="mt-1 text-sm text-slate-500">
            {investment.type} • {account?.name || 'Conta'} • {investment.liquidity}
          </p>
        </div>
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10"
          style={{ color: investment.color, backgroundColor: `${investment.color}16` }}
        >
          <Layers3 className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-5 flex h-16 items-end gap-1.5">
        {investment.series.map((value, index) => (
          <span
            key={`${investment.id}-${index}`}
            className="flex-1 rounded-t bg-white/10"
            style={{
              height: `${Math.max(16, (value / maxValue) * 100)}%`,
              backgroundColor: investment.color,
              opacity: 0.24 + index * 0.1,
            }}
          />
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div>
          <p className="text-xs text-slate-500">Inicial</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-200">{formatCurrency(investment.initialValue)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Atual</p>
          <p className="mt-1 font-mono text-sm font-semibold text-white">{formatCurrency(investment.currentValue)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Rendimento</p>
          <p className="mt-1 flex items-center gap-1 font-mono text-sm font-semibold text-emerald-300">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            {formatCurrency(investment.yieldAmount)}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-lg border border-emerald-300/15 bg-emerald-300/[0.08] px-3 py-2">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-300">Rentabilidade</span>
        <span className="font-mono text-sm font-semibold text-emerald-300">{formatPercentage(investment.yieldPercent)}</span>
      </div>
    </article>
  )
}
