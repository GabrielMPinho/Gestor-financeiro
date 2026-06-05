import { useMemo, useState } from 'react'
import { Plus } from '@lucide/react'
import { categories } from '../data/mockData'
import { Button } from '../components/ui/Button'
import { CategoryBadge } from '../components/CategoryBadge'
import { EmptyState } from '../components/ui/EmptyState'

export function CategoriesView() {
  const [successMessage, setSuccessMessage] = useState('')
  const incomeCategories = useMemo(() => categories.filter((category) => category.type === 'income'), [])
  const expenseCategories = useMemo(() => categories.filter((category) => category.type === 'expense'), [])

  function mockCreate() {
    setSuccessMessage('O cadastro de categoria ficará pronto quando houver persistência.')
    window.setTimeout(() => setSuccessMessage(''), 2600)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Classificação financeira</p>
          <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">Categorias</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Categorias com cor, ícone e tipo para sustentar filtros e gráficos.
          </p>
        </div>
        <Button icon={<Plus className="h-4 w-4" aria-hidden="true" />} onClick={mockCreate}>
          Nova categoria
        </Button>
      </header>

      {successMessage ? <div className="rounded-lg border border-emerald-300/25 bg-emerald-300/10 px-3 py-2 text-sm text-emerald-300">{successMessage}</div> : null}

      {!categories.length ? (
        <EmptyState title="Nenhuma categoria cadastrada" description="Cadastre categorias para classificar receitas e despesas." />
      ) : (
        <section className="grid gap-4 lg:grid-cols-2">
          <article className="panel p-4">
            <div className="mb-5">
              <h2 className="text-base font-bold text-white">Receitas</h2>
              <p className="mt-1 text-sm text-slate-500">Entradas financeiras recorrentes ou variáveis</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {incomeCategories.map((category) => (
                <CategoryBadge key={category.id} category={category} showType />
              ))}
            </div>
          </article>

          <article className="panel p-4">
            <div className="mb-5">
              <h2 className="text-base font-bold text-white">Despesas</h2>
              <p className="mt-1 text-sm text-slate-500">Saídas usadas nos filtros e gráficos do dashboard</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {expenseCategories.map((category) => (
                <CategoryBadge key={category.id} category={category} showType />
              ))}
            </div>
          </article>
        </section>
      )}
    </div>
  )
}
