import { useEffect, useMemo, useState } from 'react'
import type { EChartsOption } from 'echarts'
import { accounts, categories, chartData, transactions } from '../data/mockData'
import type { DetailModel, Transaction } from '../types'
import { formatCurrency, getMonthLabel } from '../utils/formatters'
import { LoadingState } from '../components/ui/LoadingState'
import { DashboardSummaryCards, type SummaryCardModel } from '../components/dashboard/DashboardSummaryCards'
import { DetailDrawer } from '../components/dashboard/DetailDrawer'
import { FilterBar } from '../components/dashboard/FilterBar'
import { HorizontalCategoryChart, type CategoryBreakdownItem } from '../components/dashboard/HorizontalCategoryChart'
import { InteractiveChartCard, type ChartClickParams } from '../components/dashboard/InteractiveChartCard'
import { MonthlyComparisonChart } from '../components/dashboard/MonthlyComparisonChart'
import { TransactionList } from '../components/dashboard/TransactionList'

const monthOptions = [
  { value: '2026-06', label: 'Junho 2026' },
  { value: '2026-05', label: 'Maio 2026' },
  { value: '2026-04', label: 'Abril 2026' },
]

export function DashboardView() {
  const [loading, setLoading] = useState(true)
  const [selectedMonth, setSelectedMonth] = useState('2026-06')
  const [selectedAccount, setSelectedAccount] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDetail, setSelectedDetail] = useState<DetailModel | null>(null)

  const accountOptions = useMemo(
    () => [{ value: 'all', label: 'Todas as contas' }, ...accounts.map((account) => ({ value: account.id, label: account.name }))],
    [],
  )

  const categoryOptions = useMemo(
    () => [{ value: 'all', label: 'Todas as categorias' }, ...categories.map((category) => ({ value: category.id, label: category.name }))],
    [],
  )

  const categoryMap = useMemo(() => Object.fromEntries(categories.map((category) => [category.id, category])), [])
  const accountMap = useMemo(() => Object.fromEntries(accounts.map((account) => [account.id, account])), [])

  const filteredTransactions = useMemo(
    () =>
      transactions
        .filter((transaction) => {
          const matchesMonth = transaction.date.startsWith(selectedMonth)
          const matchesAccount = selectedAccount === 'all' || transaction.accountId === selectedAccount
          const matchesCategory = selectedCategory === 'all' || transaction.categoryId === selectedCategory

          return matchesMonth && matchesAccount && matchesCategory
        })
        .sort((a, b) => `${b.date}-${b.id}`.localeCompare(`${a.date}-${a.id}`)),
    [selectedAccount, selectedCategory, selectedMonth],
  )

  const incomeTransactions = useMemo(
    () => filteredTransactions.filter((transaction) => transaction.type === 'income'),
    [filteredTransactions],
  )

  const expenseTransactions = useMemo(
    () => filteredTransactions.filter((transaction) => transaction.type === 'expense'),
    [filteredTransactions],
  )

  const incomeTotal = sumTransactions(incomeTransactions)
  const expenseTotal = sumTransactions(expenseTransactions)
  const resultTotal = incomeTotal - expenseTotal
  const balanceTotal =
    selectedAccount === 'all'
      ? accounts.reduce((total, account) => total + account.balance, 0)
      : accounts.find((account) => account.id === selectedAccount)?.balance || 0

  const summaryCards = useMemo<SummaryCardModel[]>(
    () => [
      {
        key: 'balance',
        title: 'Saldo atual',
        value: formatCurrency(balanceTotal),
        total: balanceTotal,
        subtitle: selectedAccount === 'all' ? 'Todas as contas' : accountMap[selectedAccount]?.name || 'Conta',
        variation: '+8,4%',
        tone: 'neutral',
        transactions: filteredTransactions,
        previousDelta: 8.4,
      },
      {
        key: 'income',
        title: 'Receitas do mês',
        value: formatCurrency(incomeTotal),
        total: incomeTotal,
        subtitle: getMonthLabel(selectedMonth),
        variation: '+4,1%',
        tone: 'positive',
        transactions: incomeTransactions,
        previousDelta: 4.1,
      },
      {
        key: 'expense',
        title: 'Despesas do mês',
        value: formatCurrency(expenseTotal),
        total: expenseTotal,
        subtitle: 'Pagas e pendentes',
        variation: '-2,3%',
        tone: 'negative',
        transactions: expenseTransactions,
        previousDelta: -2.3,
      },
      {
        key: 'result',
        title: 'Resultado do mês',
        value: formatCurrency(resultTotal),
        total: resultTotal,
        subtitle: resultTotal >= 0 ? 'Economia no período' : 'Déficit no período',
        variation: '+12,8%',
        tone: resultTotal >= 0 ? 'positive' : 'warning',
        transactions: filteredTransactions,
        previousDelta: 12.8,
      },
    ],
    [
      accountMap,
      balanceTotal,
      expenseTotal,
      expenseTransactions,
      filteredTransactions,
      incomeTotal,
      incomeTransactions,
      resultTotal,
      selectedAccount,
      selectedMonth,
    ],
  )

  const categoryBreakdown = useMemo<CategoryBreakdownItem[]>(() => {
    const grouped = new Map<string, CategoryBreakdownItem>()

    expenseTransactions.forEach((transaction) => {
      const current =
        grouped.get(transaction.categoryId) ||
        ({
          categoryId: transaction.categoryId,
          name: categoryMap[transaction.categoryId]?.name || 'Sem categoria',
          color: categoryMap[transaction.categoryId]?.color || '#94a3b8',
          value: 0,
          transactions: [],
          previousDelta: chartData.categoryExpenses.find((item) => item.categoryId === transaction.categoryId)?.previousDelta || 0,
        } satisfies CategoryBreakdownItem)

      current.value += transaction.amount
      current.transactions.push(transaction)
      grouped.set(transaction.categoryId, current)
    })

    return [...grouped.values()].sort((a, b) => b.value - a.value)
  }, [categoryMap, expenseTransactions])

  const compositionData = useMemo(() => {
    const fixed = expenseTransactions.filter((transaction) => transaction.fixed)
    const variable = expenseTransactions.filter((transaction) => !transaction.fixed)

    return [
      { key: 'fixed', name: 'Fixas', value: sumTransactions(fixed), transactions: fixed, color: '#93c5fd', previousDelta: 0.7 },
      { key: 'variable', name: 'Variáveis', value: sumTransactions(variable), transactions: variable, color: '#fbbf24', previousDelta: 3.8 },
    ]
  }, [expenseTransactions])

  const compositionOption = useMemo<EChartsOption>(
    () => ({
      color: compositionData.map((item) => item.color),
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(148, 163, 184, 0.08)' } },
        backgroundColor: 'rgba(15, 23, 42, 0.96)',
        borderColor: 'rgba(255,255,255,0.12)',
        textStyle: { color: '#e5e7eb' },
        valueFormatter: (value) => formatCurrency(Number(value)),
      },
      legend: {
        bottom: 0,
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { color: '#94a3b8' },
      },
      grid: { top: 8, right: 18, bottom: 36, left: 8 },
      xAxis: { type: 'value', show: false },
      yAxis: { type: 'category', data: [''], show: false },
      series: compositionData.map((item) => ({
        name: item.name,
        type: 'bar',
        stack: 'composition',
        barWidth: 24,
        itemStyle: { borderRadius: item.key === 'fixed' ? [5, 0, 0, 5] : [0, 5, 5, 0] },
        emphasis: { focus: 'series' },
        data: [item.value],
      })),
    }),
    [compositionData],
  )

  const latestTransactions = filteredTransactions.slice(0, 7)

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 220)
    return () => window.clearTimeout(timeout)
  }, [])

  function openCardDetail(card: SummaryCardModel) {
    setSelectedDetail({
      label: 'Indicador',
      key: card.key,
      title: card.title,
      description: `${card.subtitle}. Clique nas transações para refinar a análise.`,
      total: card.total,
      count: card.transactions.length,
      previousDelta: card.previousDelta,
      largestTransaction: getLargestTransaction(card.transactions),
      transactions: card.transactions,
    })
  }

  function openMonthDetail({ item, params }: { item: (typeof chartData.monthlyPerformance)[number]; params: ChartClickParams }) {
    const seriesName = params.seriesName || 'Receitas'
    const type = seriesName === 'Receitas' ? 'income' : 'expense'
    const relatedTransactions = transactions
      .filter((transaction) => transaction.date.startsWith(item.key) && transaction.type === type)
      .sort((a, b) => `${b.date}-${b.id}`.localeCompare(`${a.date}-${a.id}`))

    setSelectedDetail({
      label: 'Mês selecionado',
      title: `${seriesName} em ${item.month}`,
      description: 'Agregado mensal do gráfico de comparação.',
      total: seriesName === 'Receitas' ? item.income : item.expense,
      count: relatedTransactions.length,
      previousDelta: item.previousDelta,
      largestTransaction: getLargestTransaction(relatedTransactions),
      transactions: relatedTransactions,
    })
  }

  function openCategoryDetail(category: CategoryBreakdownItem) {
    setSelectedDetail({
      label: 'Categoria',
      title: category.name,
      description: 'Despesas relacionadas à categoria selecionada.',
      total: category.value,
      count: category.transactions.length,
      previousDelta: category.previousDelta,
      largestTransaction: getLargestTransaction(category.transactions),
      transactions: category.transactions,
    })
  }

  function openCompositionDetail(params: ChartClickParams) {
    const item = compositionData.find((entry) => entry.name === params.seriesName)
    if (!item) return

    setSelectedDetail({
      label: 'Composição',
      title: `Despesas ${item.name.toLowerCase()}`,
      description: 'Recorte de despesas fixas ou variáveis no período filtrado.',
      total: item.value,
      count: item.transactions.length,
      previousDelta: item.previousDelta,
      largestTransaction: getLargestTransaction(item.transactions),
      transactions: item.transactions,
    })
  }

  function openTransactionDetail(transaction: Transaction) {
    setSelectedDetail({
      label: 'Transação',
      title: transaction.description,
      description: `${categoryMap[transaction.categoryId]?.name} • ${accountMap[transaction.accountId]?.name}`,
      total: transaction.amount,
      count: 1,
      previousDelta: 0,
      largestTransaction: transaction,
      transactions: [transaction],
    })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">Dashboard</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Visão financeira objetiva com filtros globais e análise por clique.
          </p>
        </div>
        <FilterBar
          month={selectedMonth}
          account={selectedAccount}
          category={selectedCategory}
          monthOptions={monthOptions}
          accountOptions={accountOptions}
          categoryOptions={categoryOptions}
          onMonthChange={setSelectedMonth}
          onAccountChange={setSelectedAccount}
          onCategoryChange={setSelectedCategory}
        />
      </header>

      {loading ? (
        <LoadingState rows={4} />
      ) : (
        <>
          <DashboardSummaryCards cards={summaryCards} selectedKey={selectedDetail?.key} onSelect={openCardDetail} />

          <section className="grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(360px,0.9fr)]">
            <MonthlyComparisonChart data={chartData.monthlyPerformance} onSelect={openMonthDetail} />

            <div className="grid gap-4">
              <HorizontalCategoryChart data={categoryBreakdown} onSelect={openCategoryDetail} />
              <InteractiveChartCard
                title="Fixas vs variáveis"
                subtitle="Composição das despesas filtradas"
                option={compositionOption}
                height="168px"
                empty={!expenseTransactions.length}
                onChartClick={openCompositionDetail}
              />
            </div>
          </section>

          <section className="panel p-4">
            <header className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-base font-bold text-white">Últimas transações</h2>
                <p className="mt-1 text-sm text-slate-500">Lista compacta do período filtrado</p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{latestTransactions.length} itens</span>
            </header>
            <TransactionList
              transactions={latestTransactions}
              categories={categories}
              accounts={accounts}
              onSelect={openTransactionDetail}
            />
          </section>
        </>
      )}

      <DetailDrawer
        open={Boolean(selectedDetail)}
        detail={selectedDetail}
        categories={categories}
        accounts={accounts}
        onClose={() => setSelectedDetail(null)}
      />
    </div>
  )
}

function sumTransactions(items: Transaction[]) {
  return items.reduce((total, transaction) => total + transaction.amount, 0)
}

function getLargestTransaction(items: Transaction[]) {
  return [...items].sort((a, b) => b.amount - a.amount)[0] || null
}
