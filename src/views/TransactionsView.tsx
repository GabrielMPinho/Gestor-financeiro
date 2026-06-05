import { useMemo, useState } from 'react'
import { Plus } from '@lucide/react'
import { accounts, categories, transactions } from '../data/mockData'
import type { Transaction } from '../types'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { Select } from '../components/ui/Select'
import { TransactionForm } from '../components/TransactionForm'
import { TransactionList } from '../components/dashboard/TransactionList'

export function TransactionsView() {
  const [transactionList, setTransactionList] = useState<Transaction[]>(transactions)
  const [modalOpen, setModalOpen] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [type, setType] = useState('all')
  const [categoryId, setCategoryId] = useState('all')
  const [accountId, setAccountId] = useState('all')
  const [month, setMonth] = useState('2026-06')

  const filteredTransactions = useMemo(
    () =>
      transactionList.filter((transaction) => {
        const matchesType = type === 'all' || transaction.type === type
        const matchesCategory = categoryId === 'all' || transaction.categoryId === categoryId
        const matchesAccount = accountId === 'all' || transaction.accountId === accountId
        const matchesMonth = !month || transaction.date.startsWith(month)

        return matchesType && matchesCategory && matchesAccount && matchesMonth
      }),
    [accountId, categoryId, month, transactionList, type],
  )

  function addTransaction(transaction: Transaction) {
    setTransactionList((current) => [transaction, ...current])
    setModalOpen(false)
    setSuccessMessage('Transação adicionada localmente.')
    window.setTimeout(() => setSuccessMessage(''), 2600)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Controle operacional</p>
          <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">Transações</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Lista visual com filtros e cadastro mockado em estado local.
          </p>
        </div>
        <Button icon={<Plus className="h-4 w-4" aria-hidden="true" />} onClick={() => setModalOpen(true)}>
          Nova transação
        </Button>
      </header>

      <section className="panel p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <Select
            label="Tipo"
            value={type}
            options={[
              { value: 'all', label: 'Todos os tipos' },
              { value: 'income', label: 'Receitas' },
              { value: 'expense', label: 'Despesas' },
            ]}
            onChange={(event) => setType(event.target.value)}
          />
          <Select
            label="Categoria"
            value={categoryId}
            options={[{ value: 'all', label: 'Todas as categorias' }, ...categories.map((category) => ({ value: category.id, label: category.name }))]}
            onChange={(event) => setCategoryId(event.target.value)}
          />
          <Select
            label="Conta"
            value={accountId}
            options={[{ value: 'all', label: 'Todas as contas' }, ...accounts.map((account) => ({ value: account.id, label: account.name }))]}
            onChange={(event) => setAccountId(event.target.value)}
          />
          <Input label="Mês" type="month" value={month} onChange={(event) => setMonth(event.target.value)} />
        </div>
        {successMessage ? (
          <div className="mt-4 rounded-lg border border-emerald-300/25 bg-emerald-300/10 px-3 py-2 text-sm text-emerald-300">
            {successMessage}
          </div>
        ) : null}
      </section>

      <section className="panel p-4">
        <TransactionList transactions={filteredTransactions} categories={categories} accounts={accounts} onSelect={() => undefined} />
      </section>

      <Modal
        open={modalOpen}
        title="Nova transação"
        description="Cadastro visual mockado. O item entra apenas no estado local."
        size="lg"
        onClose={() => setModalOpen(false)}
      >
        <TransactionForm categories={categories} accounts={accounts} onSubmit={addTransaction} onCancel={() => setModalOpen(false)} />
      </Modal>
    </div>
  )
}
