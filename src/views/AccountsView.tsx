import { useMemo, useState } from 'react'
import { Plus } from '@lucide/react'
import { accounts } from '../data/mockData'
import { formatCurrency } from '../utils/formatters'
import { AccountCard } from '../components/AccountCard'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'

export function AccountsView() {
  const [successMessage, setSuccessMessage] = useState('')
  const totalBalance = useMemo(() => accounts.reduce((total, account) => total + account.balance, 0), [])

  function mockCreate() {
    setSuccessMessage('A criação de conta será conectada ao backend depois.')
    window.setTimeout(() => setSuccessMessage(''), 2600)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Carteiras e bancos</p>
          <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">Contas</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Saldos por conta para validar a organização financeira principal.
          </p>
        </div>
        <Button icon={<Plus className="h-4 w-4" aria-hidden="true" />} onClick={mockCreate}>
          Nova conta
        </Button>
      </header>

      <section className="panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-400">Saldo consolidado</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-white">{formatCurrency(totalBalance)}</p>
        </div>
        <p className="text-sm text-slate-500">{accounts.length} contas mockadas</p>
      </section>

      {successMessage ? <div className="rounded-lg border border-emerald-300/25 bg-emerald-300/10 px-3 py-2 text-sm text-emerald-300">{successMessage}</div> : null}

      {!accounts.length ? (
        <EmptyState title="Nenhuma conta cadastrada" description="Adicione bancos, carteiras ou reservas para acompanhar os saldos." />
      ) : (
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </section>
      )}
    </div>
  )
}
