import { useMemo, useState } from 'react'
import type { Account, Category, Transaction, TransactionType } from '../types'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Select } from './ui/Select'

type TransactionFormProps = {
  accounts: Account[]
  categories: Category[]
  onCancel: () => void
  onSubmit: (transaction: Transaction) => void
}

export function TransactionForm({ accounts, categories, onCancel, onSubmit }: TransactionFormProps) {
  const [description, setDescription] = useState('')
  const [type, setType] = useState<TransactionType>('expense')
  const [categoryId, setCategoryId] = useState('food')
  const [accountId, setAccountId] = useState('nubank')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [fixed, setFixed] = useState(false)
  const [paid, setPaid] = useState(true)
  const [note, setNote] = useState('')

  const categoryOptions = useMemo(
    () => categories.filter((category) => category.type === type).map((category) => ({ value: category.id, label: category.name })),
    [categories, type],
  )

  function changeType(value: TransactionType) {
    setType(value)
    const firstCategory = categories.find((category) => category.type === value)
    if (firstCategory) setCategoryId(firstCategory.id)
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    onSubmit({
      id: Date.now(),
      description,
      type,
      categoryId,
      accountId,
      amount: Number(amount),
      date,
      fixed,
      paid,
      note,
    })
  }

  return (
    <form className="space-y-4" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Descrição" value={description} placeholder="Ex.: Mercado semanal" required onChange={(event) => setDescription(event.target.value)} />
        <Input label="Valor" value={amount} type="number" placeholder="0,00" required onChange={(event) => setAmount(event.target.value)} />
        <Select
          label="Tipo"
          value={type}
          options={[
            { value: 'expense', label: 'Despesa' },
            { value: 'income', label: 'Receita' },
          ]}
          onChange={(event) => changeType(event.target.value as TransactionType)}
        />
        <Select label="Categoria" value={categoryId} options={categoryOptions} onChange={(event) => setCategoryId(event.target.value)} />
        <Select
          label="Conta"
          value={accountId}
          options={accounts.map((account) => ({ value: account.id, label: account.name }))}
          onChange={(event) => setAccountId(event.target.value)}
        />
        <Input label="Data" value={date} type="date" required onChange={(event) => setDate(event.target.value)} />
      </div>

      <label className="block">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Observação</span>
        <textarea
          value={note}
          rows={3}
          className="focus-ring w-full rounded-lg border border-white/[0.08] bg-obsidian-900/70 px-3 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/15"
          placeholder="Detalhes opcionais"
          onChange={(event) => setNote(event.target.value)}
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="panel-subtle flex cursor-pointer items-center justify-between gap-3 p-3">
          <span>
            <span className="block text-sm font-semibold text-white">Fixo</span>
            <span className="text-xs text-slate-500">Recorrente no mês</span>
          </span>
          <input checked={fixed} type="checkbox" className="h-5 w-5 accent-slate-100" onChange={(event) => setFixed(event.target.checked)} />
        </label>
        <label className="panel-subtle flex cursor-pointer items-center justify-between gap-3 p-3">
          <span>
            <span className="block text-sm font-semibold text-white">Pago</span>
            <span className="text-xs text-slate-500">Movimento confirmado</span>
          </span>
          <input checked={paid} type="checkbox" className="h-5 w-5 accent-slate-100" onChange={(event) => setPaid(event.target.checked)} />
        </label>
      </div>

      <footer className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">Adicionar transação</Button>
      </footer>
    </form>
  )
}
