import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarClock,
  Landmark,
  Percent,
  Plus,
  ReceiptText,
  ShieldCheck,
  TrendingUp,
  WalletCards,
} from 'lucide-react'
import { accounts, categories, chartData, transactions, user } from '../data/mockData'
import {
  creditCards,
  debts,
  emergencyReserve,
  financialGoals,
  financialInsights,
  type FinancialInsight,
  type UpcomingBill,
  upcomingBills,
} from '../data/dashboardData'
import type { Account, Category, DetailModel, MonthlyPerformance, TimeSeriesPoint, Transaction } from '../types'
import {
  calculateEmergencyMonths,
  calculateMonthlyResult,
  calculateVariation,
  sumTransactions,
} from '../utils/financialCalculations'
import { formatCurrency, formatPercentage, formatSignedPercentage } from '../utils/formatters'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { LoadingState } from '../components/ui/LoadingState'
import { BalanceEvolutionChart } from '../components/dashboard/BalanceEvolutionChart'
import { CreditCardOverview } from '../components/dashboard/CreditCardOverview'
import { DashboardSummaryCards, type SummaryCardModel } from '../components/dashboard/DashboardSummaryCards'
import { DebtsOverview } from '../components/dashboard/DebtsOverview'
import { DetailDrawer } from '../components/dashboard/DetailDrawer'
import { DonutCompositionChart, type DonutCompositionItem } from '../components/dashboard/DonutCompositionChart'
import { EmergencyReserveCard } from '../components/dashboard/EmergencyReserveCard'
import { ExpenseCompositionCard } from '../components/dashboard/ExpenseCompositionCard'
import { FilterBar } from '../components/dashboard/FilterBar'
import { FinancialGoalsCard } from '../components/dashboard/FinancialGoalsCard'
import { FinancialInsights } from '../components/dashboard/FinancialInsights'
import { HorizontalBreakdownChart, type HorizontalBreakdownItem } from '../components/dashboard/HorizontalBreakdownChart'
import { HorizontalCategoryChart, type CategoryBreakdownItem } from '../components/dashboard/HorizontalCategoryChart'
import { MonthlyComparisonChart } from '../components/dashboard/MonthlyComparisonChart'
import { TopExpensesList } from '../components/dashboard/TopExpensesList'
import { TrendLineChart } from '../components/dashboard/TrendLineChart'
import { UpcomingBillsCard } from '../components/dashboard/UpcomingBillsCard'
import type { ChartClickParams } from '../components/dashboard/InteractiveChartCard'

const currentMonth = '2026-06'
const previousMonth = '2026-05'
const monthOptions = [
  { value: '2026-06', label: 'Junho 2026' },
  { value: '2026-05', label: 'Maio 2026' },
  { value: '2026-04', label: 'Abril 2026' },
]
const premiumPalette = ['#78d8a4', '#7aa7ff', '#d9b55f', '#d7829a', '#a6a1e6', '#6fd3d0', '#aab4c6']

type DashboardMode = 'general' | 'account' | 'category' | 'accountCategory'

export function DashboardView() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [selectedMonth, setSelectedMonth] = useState(currentMonth)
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
  const selectedAccountModel = selectedAccount === 'all' ? null : accounts.find((account) => account.id === selectedAccount) || null
  const selectedCategoryModel = selectedCategory === 'all' ? null : categories.find((category) => category.id === selectedCategory) || null
  const mode = getDashboardMode(selectedAccountModel, selectedCategoryModel)
  const firstName = user.name.split(' ')[0] || user.name

  const currentTransactions = useMemo(
    () =>
      transactions
        .filter((transaction) => {
          const matchesMonth = transaction.date.startsWith(selectedMonth)
          const matchesAccount = !selectedAccountModel || transaction.accountId === selectedAccountModel.id
          const matchesCategory = !selectedCategoryModel || transaction.categoryId === selectedCategoryModel.id
          return matchesMonth && matchesAccount && matchesCategory
        })
        .sort((a, b) => `${b.date}-${b.id}`.localeCompare(`${a.date}-${a.id}`)),
    [selectedAccountModel, selectedCategoryModel, selectedMonth],
  )

  const incomeTransactions = useMemo(
    () => currentTransactions.filter((transaction) => transaction.type === 'income'),
    [currentTransactions],
  )

  const expenseTransactions = useMemo(
    () => currentTransactions.filter((transaction) => transaction.type === 'expense'),
    [currentTransactions],
  )

  const fixedTransactions = useMemo(
    () => expenseTransactions.filter((transaction) => transaction.fixed),
    [expenseTransactions],
  )

  const eventualTransactions = useMemo(
    () => expenseTransactions.filter((transaction) => !transaction.fixed && transaction.amount >= 350),
    [expenseTransactions],
  )

  const variableTransactions = useMemo(
    () => expenseTransactions.filter((transaction) => !transaction.fixed && transaction.amount < 350),
    [expenseTransactions],
  )

  const incomeTotal = sumTransactions(incomeTransactions)
  const expenseTotal = sumTransactions(expenseTransactions)
  const resultTotal = calculateMonthlyResult(incomeTotal, expenseTotal)
  const fixedTotal = sumTransactions(fixedTransactions)
  const variableTotal = sumTransactions(variableTransactions)
  const eventualTotal = sumTransactions(eventualTransactions)
  const currentReference = chartData.monthlyPerformance.find((item) => item.key === selectedMonth)
  const previousReference = chartData.monthlyPerformance.find((item) => item.key === previousMonth)
  const generalMonthlyIncome = currentReference?.income || incomeTotal
  const generalMonthlyExpense = currentReference?.expense || expenseTotal
  const totalBalance = accounts.reduce((total, account) => total + account.balance, 0)
  const balanceTotal = selectedAccountModel ? selectedAccountModel.balance : totalBalance
  const reserveMonths = calculateEmergencyMonths(emergencyReserve.currentValue, emergencyReserve.averageMonthlyCost)

  const filteredBills = useMemo(
    () => filterBills(upcomingBills, selectedAccountModel, selectedCategoryModel),
    [selectedAccountModel, selectedCategoryModel],
  )

  const next7Bills = filteredBills.filter((bill) => ['overdue', 'today', 'next7'].includes(bill.status))
  const next7BillsTotal = next7Bills.reduce((total, bill) => total + bill.amount, 0)
  const largestTransaction = getLargestTransaction(currentTransactions)
  const largestExpense = getLargestTransaction(expenseTransactions)

  const categoryBreakdown = useMemo(
    () => buildCategoryBreakdown(expenseTransactions, categories),
    [expenseTransactions],
  )

  const accountBreakdown = useMemo(
    () => buildAccountBreakdown(expenseTransactions, accounts),
    [expenseTransactions],
  )

  const monthlyPerformance = useMemo(
    () => (selectedAccountModel ? buildAccountMonthlyPerformance(selectedAccountModel, currentTransactions, totalBalance) : chartData.monthlyPerformance),
    [currentTransactions, selectedAccountModel, totalBalance],
  )

  const activeBalanceSeries = useMemo(
    () => (selectedAccountModel ? buildAccountBalanceEvolution(selectedAccountModel) : chartData.balanceEvolution),
    [selectedAccountModel],
  )

  const contextTrend = useMemo(
    () => buildContextTrend(selectedAccountModel, selectedCategoryModel, currentTransactions),
    [currentTransactions, selectedAccountModel, selectedCategoryModel],
  )

  const incomeComposition = useMemo(
    () => buildComposition(incomeTransactions, categories),
    [incomeTransactions],
  )

  const expenseComposition = useMemo(
    () => buildComposition(expenseTransactions, categories),
    [expenseTransactions],
  )

  const contextLabel = getContextLabel(mode, selectedAccountModel, selectedCategoryModel)
  const contextText = getContextText({
    account: selectedAccountModel,
    category: selectedCategoryModel,
    expenseTotal,
    generalMonthlyIncome,
    mode,
    next7BillsTotal,
    resultTotal,
  })

  const summaryCards = useMemo(
    () =>
      buildSummaryCards({
        account: selectedAccountModel,
        accountBreakdown,
        balanceTotal,
        category: selectedCategoryModel,
        currentTransactions,
        expenseTotal,
        expenseTransactions,
        generalMonthlyIncome,
        incomeTotal,
        incomeTransactions,
        mode,
        next7Bills,
        next7BillsTotal,
        resultTotal,
        reserveMonths,
      }),
    [
      accountBreakdown,
      balanceTotal,
      currentTransactions,
      expenseTotal,
      expenseTransactions,
      generalMonthlyIncome,
      incomeTotal,
      incomeTransactions,
      mode,
      next7Bills,
      next7BillsTotal,
      reserveMonths,
      resultTotal,
      selectedAccountModel,
      selectedCategoryModel,
    ],
  )

  const contextInsights = useMemo(
    () =>
      buildContextInsights({
        account: selectedAccountModel,
        category: selectedCategoryModel,
        expenseTotal,
        generalMonthlyIncome,
        mode,
        next7BillsTotal,
        resultTotal,
      }),
    [expenseTotal, generalMonthlyIncome, mode, next7BillsTotal, resultTotal, selectedAccountModel, selectedCategoryModel],
  )

  const accountCreditCards = selectedAccountModel
    ? creditCards.filter((card) => normalize(card.name).includes(normalize(selectedAccountModel.name)))
    : creditCards

  const dashboardError = accounts.length ? null : 'Não foi possível carregar suas contas financeiras.'
  const hasDashboardData = currentTransactions.length > 0 || mode === 'general' || contextTrend.length > 0

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 220)
    return () => window.clearTimeout(timeout)
  }, [])

  function openCardDetail(card: SummaryCardModel) {
    setSelectedDetail({
      label: 'Indicador',
      key: card.key,
      title: card.title,
      description: card.subtitle,
      total: card.total,
      count: card.transactions.length,
      previousDelta: card.previousDelta,
      largestAmount: card.total,
      largestTransaction: getLargestTransaction(card.transactions),
      transactions: card.transactions,
    })
  }

  function openBalanceDetail({ item, params }: { item: TimeSeriesPoint; params: ChartClickParams }) {
    const previousItem =
      typeof params.dataIndex === 'number' && params.dataIndex > 0 ? activeBalanceSeries[params.dataIndex - 1] : null

    setSelectedDetail({
      label: 'Evolução',
      title: `Saldo em ${item.month}`,
      description: selectedAccountModel ? `Evolução do saldo da conta ${selectedAccountModel.name}.` : 'Evolução do saldo disponível.',
      total: item.value,
      count: 0,
      previousDelta: previousItem ? calculateVariation(item.value, previousItem.value) : 0,
      largestAmount: item.value,
      transactions: [],
    })
  }

  function openTrendDetail({ item, params }: { item: TimeSeriesPoint; params: ChartClickParams }) {
    const previousItem =
      typeof params.dataIndex === 'number' && params.dataIndex > 0 ? contextTrend[params.dataIndex - 1] : null

    setSelectedDetail({
      label: 'Tendência',
      title: `${contextLabel} em ${item.month}`,
      description: 'Ponto mensal do recorte selecionado.',
      total: item.value,
      count: currentTransactions.length,
      previousDelta: previousItem ? calculateVariation(item.value, previousItem.value) : 0,
      largestTransaction,
      largestAmount: item.value,
      transactions: currentTransactions,
    })
  }

  function openMonthDetail({ item, params }: { item: MonthlyPerformance; params: ChartClickParams }) {
    const seriesName = params.seriesName || 'Entradas'
    const relatedTransactions = transactions
      .filter((transaction) => {
        const sameMonth = transaction.date.startsWith(item.key)
        const matchesAccount = !selectedAccountModel || transaction.accountId === selectedAccountModel.id
        const matchesCategory = !selectedCategoryModel || transaction.categoryId === selectedCategoryModel.id
        if (!sameMonth || !matchesAccount || !matchesCategory) return false
        if (seriesName === 'Entradas') return transaction.type === 'income'
        if (seriesName === 'Saídas') return transaction.type === 'expense'
        return true
      })
      .sort((a, b) => `${b.date}-${b.id}`.localeCompare(`${a.date}-${a.id}`))

    const total =
      seriesName === 'Entradas'
        ? item.income
        : seriesName === 'Saídas'
          ? item.expense
          : item.income - item.expense

    setSelectedDetail({
      label: 'Mês selecionado',
      title: `${seriesName} em ${item.month}`,
      description: `Agregado mensal de ${contextLabel.toLowerCase()}.`,
      total,
      count: relatedTransactions.length,
      previousDelta: item.previousDelta,
      largestTransaction: getLargestTransaction(relatedTransactions),
      largestAmount: total,
      transactions: relatedTransactions,
    })
  }

  function openCategoryDetail(category: CategoryBreakdownItem) {
    setSelectedDetail({
      label: 'Categoria',
      title: category.name,
      description: selectedAccountModel
        ? `Despesas de ${category.name} na conta ${selectedAccountModel.name}.`
        : `Despesas relacionadas à categoria ${category.name}.`,
      total: category.value,
      count: category.transactions.length,
      previousDelta: category.previousDelta,
      largestTransaction: getLargestTransaction(category.transactions),
      transactions: category.transactions,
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
      <header className="space-y-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Home financeira</p>
            <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              {mode === 'general' ? `Olá, ${firstName}` : contextLabel}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">{contextText}</p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Button icon={<Plus className="h-4 w-4" aria-hidden="true" />} onClick={() => navigate('/transactions')}>
              Nova transação
            </Button>
            <Button variant="secondary" icon={<Landmark className="h-4 w-4" aria-hidden="true" />} onClick={() => navigate('/accounts')}>
              Adicionar conta
            </Button>
          </div>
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

      {dashboardError ? (
        <div className="rounded-lg border border-rose-300/20 bg-rose-300/[0.08] px-4 py-3 text-sm text-rose-200" role="alert">
          {dashboardError}
        </div>
      ) : null}

      {loading ? (
        <LoadingState rows={6} />
      ) : !hasDashboardData ? (
        <EmptyState title="Sem dados para este recorte" description="Selecione outra conta ou categoria para visualizar a análise." />
      ) : (
        <>
          <DashboardSummaryCards cards={summaryCards} selectedKey={selectedDetail?.key} onSelect={openCardDetail} />

          {mode === 'general' ? (
            <>
              <section>
                <MonthlyComparisonChart data={chartData.monthlyPerformance} onSelect={openMonthDetail} />
              </section>

              <section className="grid gap-4 xl:grid-cols-2">
                <DonutCompositionChart
                  title="Composição das entradas"
                  subtitle="Veja de onde veio sua renda no mês. Marque ou desmarque legendas para atualizar o total central."
                  label="Entradas"
                  total={incomeTotal || generalMonthlyIncome}
                  data={incomeComposition}
                />
                <DonutCompositionChart
                  title="Composição das saídas"
                  subtitle="Entenda para onde seu dinheiro foi no mês. Marque ou desmarque legendas para atualizar o total central."
                  label="Saídas"
                  total={expenseTotal || generalMonthlyExpense}
                  data={expenseComposition}
                />
              </section>

              <section className="grid gap-4 xl:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)]">
                <UpcomingBillsCard bills={filteredBills} />
              </section>

              <section className="grid gap-4 xl:grid-cols-3">
                <CreditCardOverview cards={creditCards} monthlyIncome={generalMonthlyIncome} />
                <DebtsOverview debts={debts} />
                <ExpenseCompositionCard
                  fixedExpenses={fixedTotal}
                  variableExpenses={variableTotal}
                  eventualExpenses={eventualTotal}
                  income={generalMonthlyIncome}
                />
              </section>

              <section className="grid gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                <EmergencyReserveCard
                  currentValue={emergencyReserve.currentValue}
                  averageMonthlyCost={emergencyReserve.averageMonthlyCost}
                  recommendedMonths={emergencyReserve.recommendedMonths}
                />
                <FinancialGoalsCard goals={financialGoals} />
              </section>

              <FinancialInsights insights={financialInsights} />
            </>
          ) : null}

          {mode === 'account' ? (
            <>
              <section className="grid gap-4 xl:grid-cols-2">
                <BalanceEvolutionChart
                  data={activeBalanceSeries}
                  title={`Evolução do saldo: ${selectedAccountModel?.name}`}
                  subtitle="Saldo da conta ao longo dos últimos meses."
                  seriesName={selectedAccountModel?.name || 'Saldo'}
                  onSelect={openBalanceDetail}
                />
                <MonthlyComparisonChart
                  data={monthlyPerformance}
                  title={`Entradas e saídas: ${selectedAccountModel?.name}`}
                  subtitle="Fluxo mensal específico da conta selecionada."
                  height="320px"
                  onSelect={openMonthDetail}
                />
              </section>

              <section className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
                <HorizontalCategoryChart
                  data={categoryBreakdown}
                  title={`Categorias no ${selectedAccountModel?.name}`}
                  subtitle="Onde a conta concentrou mais saídas neste mês."
                  onSelect={openCategoryDetail}
                />
                <TopExpensesList
                  title={`Maiores movimentações: ${selectedAccountModel?.name}`}
                  description="Entradas e saídas que mais impactaram a conta."
                  mode="all"
                  transactions={currentTransactions}
                  categories={categories}
                  accounts={accounts}
                  onSelect={openTransactionDetail}
                />
              </section>

              <section className="grid gap-4 xl:grid-cols-2">
                <UpcomingBillsCard
                  title={`Vencimentos no ${selectedAccountModel?.name}`}
                  description="Contas futuras vinculadas a esta conta."
                  bills={filteredBills}
                />
                {accountCreditCards.length ? (
                  <CreditCardOverview cards={accountCreditCards} monthlyIncome={generalMonthlyIncome} />
                ) : (
                  <FinancialInsights insights={contextInsights} />
                )}
              </section>

              {accountCreditCards.length ? <FinancialInsights insights={contextInsights} /> : null}
            </>
          ) : null}

          {mode === 'category' ? (
            <>
              <section className="grid gap-4 xl:grid-cols-2">
                <TrendLineChart
                  title={`Evolução mensal: ${selectedCategoryModel?.name}`}
                  subtitle="Compare o gasto da categoria contra os meses anteriores."
                  seriesName={selectedCategoryModel?.name || 'Categoria'}
                  data={contextTrend}
                  onSelect={openTrendDetail}
                />
                <HorizontalBreakdownChart
                  title={`Distribuição por conta: ${selectedCategoryModel?.name}`}
                  subtitle="Onde essa categoria mais consumiu recursos."
                  data={accountBreakdown}
                />
              </section>

              <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(360px,0.95fr)]">
                <TopExpensesList
                  title={`Maiores despesas: ${selectedCategoryModel?.name}`}
                  description="Transações que explicam o comportamento da categoria."
                  transactions={currentTransactions}
                  categories={categories}
                  accounts={accounts}
                  onSelect={openTransactionDetail}
                />
                <UpcomingBillsCard
                  title={`Vencimentos de ${selectedCategoryModel?.name}`}
                  description="Contas futuras associadas a esta categoria."
                  bills={filteredBills}
                />
              </section>

              <FinancialInsights insights={contextInsights} />
            </>
          ) : null}

          {mode === 'accountCategory' ? (
            <>
              <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(360px,0.95fr)]">
                <TrendLineChart
                  title={`Evolução mensal: ${selectedCategoryModel?.name} no ${selectedAccountModel?.name}`}
                  subtitle="Tendência específica deste cruzamento."
                  seriesName={contextLabel}
                  data={contextTrend}
                  onSelect={openTrendDetail}
                />
                <TopExpensesList
                  title={`Transações: ${contextLabel}`}
                  description="Movimentações que compõem este recorte."
                  transactions={currentTransactions}
                  categories={categories}
                  accounts={accounts}
                  onSelect={openTransactionDetail}
                />
              </section>

              <section className="grid gap-4 xl:grid-cols-2">
                <UpcomingBillsCard
                  title={`Próximos vencimentos: ${contextLabel}`}
                  description="Vencimentos futuros deste recorte específico."
                  bills={filteredBills}
                />
                <FinancialInsights insights={contextInsights} />
              </section>
            </>
          ) : null}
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

function getDashboardMode(account: Account | null, category: Category | null): DashboardMode {
  if (account && category) return 'accountCategory'
  if (account) return 'account'
  if (category) return 'category'
  return 'general'
}

function getContextLabel(mode: DashboardMode, account: Account | null, category: Category | null) {
  if (mode === 'accountCategory') return `${category?.name} no ${account?.name}`
  if (mode === 'account') return `Conta: ${account?.name}`
  if (mode === 'category') return `Categoria: ${category?.name}`
  return 'Visão geral'
}

function getContextText({
  account,
  category,
  expenseTotal,
  generalMonthlyIncome,
  mode,
  next7BillsTotal,
  resultTotal,
}: {
  account: Account | null
  category: Category | null
  expenseTotal: number
  generalMonthlyIncome: number
  mode: DashboardMode
  next7BillsTotal: number
  resultTotal: number
}) {
  if (mode === 'accountCategory') {
    return `${category?.name} no ${account?.name} representa ${formatCurrency(expenseTotal)} no mês atual.`
  }

  if (mode === 'account') {
    return `${account?.name} concentrou ${formatCurrency(expenseTotal)} em saídas neste mês.`
  }

  if (mode === 'category') {
    const incomeShare = generalMonthlyIncome ? (expenseTotal / generalMonthlyIncome) * 100 : 0
    return `${category?.name} consumiu ${formatCurrency(expenseTotal)} neste mês, equivalente a ${formatPercentage(incomeShare)} da sua renda.`
  }

  return resultTotal >= 0
    ? `Seu mês está positivo, mas há ${formatCurrency(next7BillsTotal)} vencendo nos próximos 7 dias.`
    : `Seu mês está negativo e há ${formatCurrency(next7BillsTotal)} vencendo nos próximos 7 dias.`
}

function buildSummaryCards({
  account,
  accountBreakdown,
  balanceTotal,
  category,
  currentTransactions,
  expenseTotal,
  expenseTransactions,
  generalMonthlyIncome,
  incomeTotal,
  incomeTransactions,
  mode,
  next7Bills,
  next7BillsTotal,
  resultTotal,
  reserveMonths,
}: {
  account: Account | null
  accountBreakdown: HorizontalBreakdownItem[]
  balanceTotal: number
  category: Category | null
  currentTransactions: Transaction[]
  expenseTotal: number
  expenseTransactions: Transaction[]
  generalMonthlyIncome: number
  incomeTotal: number
  incomeTransactions: Transaction[]
  mode: DashboardMode
  next7Bills: UpcomingBill[]
  next7BillsTotal: number
  resultTotal: number
  reserveMonths: number
}): SummaryCardModel[] {
  const previousValue = estimatePreviousValue(expenseTotal, category?.id)
  const variation = calculateVariation(expenseTotal, previousValue)
  const average = buildContextTrend(account, category, currentTransactions).reduce((sum, item) => sum + item.value, 0) / 6
  const largestTransaction = getLargestTransaction(currentTransactions)
  const largestExpense = getLargestTransaction(expenseTransactions)
  const categoryShareInAccount = accountBreakdown.reduce((sum, item) => sum + item.value, 0)
  const topCategory = accountBreakdown[0]

  if (mode === 'account') {
    return [
      createCard('balance', 'Saldo da conta', balanceTotal, account?.name || 'Conta', '+6,4%', 'neutral', currentTransactions, 6.4, <WalletCards className="h-4 w-4" aria-hidden="true" />),
      createCard('income', 'Entradas na conta', incomeTotal, 'Mês atual', formatSignedPercentage(4.1), 'positive', incomeTransactions, 4.1, <ArrowUpRight className="h-4 w-4" aria-hidden="true" />),
      createCard('expense', 'Saídas na conta', expenseTotal, 'Mês atual', formatSignedPercentage(variation), variation > 0 ? 'negative' : 'positive', expenseTransactions, variation, <ArrowDownRight className="h-4 w-4" aria-hidden="true" />),
      createCard('result', 'Resultado da conta', resultTotal, resultTotal >= 0 ? 'Conta positiva' : 'Conta negativa', formatCurrency(resultTotal), resultTotal >= 0 ? 'positive' : 'warning', currentTransactions, 0, <TrendingUp className="h-4 w-4" aria-hidden="true" />),
      createCard('bills', 'Vencimentos na conta', next7BillsTotal, `${next7Bills.length} em 7 dias`, 'atenção', next7BillsTotal ? 'warning' : 'neutral', [], 0, <CalendarClock className="h-4 w-4" aria-hidden="true" />),
      createCard('top-category', 'Maior categoria', topCategory?.value || 0, topCategory?.name || 'Sem saídas', topCategory ? formatCurrency(topCategory.value) : '-', topCategory ? 'warning' : 'neutral', expenseTransactions, 0, <ReceiptText className="h-4 w-4" aria-hidden="true" />),
    ]
  }

  if (mode === 'category') {
    const incomeShare = generalMonthlyIncome ? (expenseTotal / generalMonthlyIncome) * 100 : 0

    return [
      createCard('category-total', `Total em ${category?.name}`, expenseTotal, 'Mês atual', formatCurrency(expenseTotal), 'warning', expenseTransactions, variation, <ReceiptText className="h-4 w-4" aria-hidden="true" />),
      createCard('variation', 'Variação mensal', variation, 'Contra o mês anterior', formatSignedPercentage(variation), variation > 0 ? 'negative' : 'positive', expenseTransactions, variation, <TrendingUp className="h-4 w-4" aria-hidden="true" />),
      createCard('income-share', 'Percentual da renda', incomeShare, 'Comprometimento mensal', formatPercentage(incomeShare), incomeShare > 35 ? 'warning' : 'neutral', expenseTransactions, 0, <Percent className="h-4 w-4" aria-hidden="true" />, `${formatPercentage(incomeShare)}`),
      createCard('average', 'Média mensal', average, 'Últimos 6 meses', formatCurrency(average), 'neutral', expenseTransactions, 0, <TrendingUp className="h-4 w-4" aria-hidden="true" />),
      createCard('bills', 'Vencimentos da categoria', next7BillsTotal, `${next7Bills.length} próximos`, 'atenção', next7BillsTotal ? 'warning' : 'neutral', [], 0, <CalendarClock className="h-4 w-4" aria-hidden="true" />),
      createCard('largest', 'Maior despesa', largestExpense?.amount || 0, largestExpense?.description || 'Sem despesa', largestExpense ? formatCurrency(largestExpense.amount) : '-', expenseTotal ? 'negative' : 'neutral', largestExpense ? [largestExpense] : [], 0, <ArrowDownRight className="h-4 w-4" aria-hidden="true" />),
    ]
  }

  if (mode === 'accountCategory') {
    const categoryAccountShare = categoryShareInAccount ? (expenseTotal / categoryShareInAccount) * 100 : 0

    return [
      createCard('combo-total', 'Total no recorte', expenseTotal, 'Mês atual', formatCurrency(expenseTotal), 'warning', expenseTransactions, variation, <ReceiptText className="h-4 w-4" aria-hidden="true" />),
      createCard('variation', 'Variação mensal', variation, 'Contra o mês anterior', formatSignedPercentage(variation), variation > 0 ? 'negative' : 'positive', expenseTransactions, variation, <TrendingUp className="h-4 w-4" aria-hidden="true" />),
      createCard('share', 'Peso na categoria', categoryAccountShare, account?.name || 'Conta', formatPercentage(categoryAccountShare), 'neutral', expenseTransactions, 0, <Percent className="h-4 w-4" aria-hidden="true" />, formatPercentage(categoryAccountShare)),
      createCard('largest', 'Maior transação', largestTransaction?.amount || 0, largestTransaction?.description || 'Sem transação', largestTransaction ? formatCurrency(largestTransaction.amount) : '-', largestTransaction?.type === 'income' ? 'positive' : 'negative', largestTransaction ? [largestTransaction] : [], 0, <ArrowDownRight className="h-4 w-4" aria-hidden="true" />),
      createCard('next-bill', 'Próximo vencimento', next7BillsTotal, `${next7Bills.length} próximos`, next7BillsTotal ? formatCurrency(next7BillsTotal) : '-', next7BillsTotal ? 'warning' : 'neutral', [], 0, <CalendarClock className="h-4 w-4" aria-hidden="true" />),
      createCard('count', 'Transações', currentTransactions.length, 'Quantidade no mês', `${currentTransactions.length}`, 'neutral', currentTransactions, 0, <ReceiptText className="h-4 w-4" aria-hidden="true" />, String(currentTransactions.length)),
    ]
  }

  const previousResult = (chartData.monthlyPerformance.find((item) => item.key === previousMonth)?.income || incomeTotal) -
    (chartData.monthlyPerformance.find((item) => item.key === previousMonth)?.expense || expenseTotal)
  const resultVariation = calculateVariation(resultTotal, previousResult)
  const incomeVariation = calculateVariation(incomeTotal || generalMonthlyIncome, chartData.monthlyPerformance.find((item) => item.key === previousMonth)?.income || incomeTotal)
  const expenseVariation = calculateVariation(expenseTotal, chartData.monthlyPerformance.find((item) => item.key === previousMonth)?.expense || expenseTotal)

  return [
    createCard('balance', 'Saldo atual', balanceTotal, 'Todas as contas', '+9,2%', 'neutral', currentTransactions, 9.2, <WalletCards className="h-4 w-4" aria-hidden="true" />),
    createCard('result', 'Resultado', resultTotal, 'Mês atual', formatSignedPercentage(resultVariation), resultTotal >= 0 ? 'positive' : 'warning', currentTransactions, resultVariation, resultTotal >= 0 ? <ArrowUpRight className="h-4 w-4" aria-hidden="true" /> : <ArrowDownRight className="h-4 w-4" aria-hidden="true" />),
    createCard('income', 'Receitas', incomeTotal || generalMonthlyIncome, 'Mês atual', formatSignedPercentage(incomeVariation), 'positive', incomeTransactions, incomeVariation, <ArrowUpRight className="h-4 w-4" aria-hidden="true" />),
    createCard('expense', 'Despesas', expenseTotal, 'Mês atual', formatSignedPercentage(expenseVariation), 'negative', expenseTransactions, expenseVariation, <ArrowDownRight className="h-4 w-4" aria-hidden="true" />),
    createCard('bills', 'Próximas contas', next7BillsTotal, `${next7Bills.length} vencimentos em 7 dias`, 'atenção', next7BillsTotal > 0 ? 'warning' : 'neutral', [], 0, <CalendarClock className="h-4 w-4" aria-hidden="true" />),
    createCard('reserve', 'Reserva', emergencyReserve.currentValue, `Cobre ${reserveMonths.toFixed(1).replace('.', ',')} meses`, formatPercentage((reserveMonths / emergencyReserve.recommendedMonths) * 100), reserveMonths >= 3 ? 'positive' : 'warning', [], 0, <ShieldCheck className="h-4 w-4" aria-hidden="true" />),
  ]
}

function createCard(
  key: string,
  title: string,
  total: number,
  subtitle: string,
  variation: string,
  tone: SummaryCardModel['tone'],
  transactions: Transaction[],
  previousDelta: number,
  icon: SummaryCardModel['icon'],
  value?: string,
): SummaryCardModel {
  return {
    key,
    title,
    value: value || formatCurrency(total),
    total,
    subtitle,
    variation,
    tone,
    transactions,
    previousDelta,
    icon,
  }
}

function buildCategoryBreakdown(items: Transaction[], allCategories: Category[]): CategoryBreakdownItem[] {
  const categoryMap = Object.fromEntries(allCategories.map((category) => [category.id, category]))
  const grouped = new Map<string, CategoryBreakdownItem>()

  items.forEach((transaction) => {
    const current =
      grouped.get(transaction.categoryId) ||
      ({
        categoryId: transaction.categoryId,
        name: categoryMap[transaction.categoryId]?.name || 'Sem categoria',
        color: '#94a3b8',
        value: 0,
        transactions: [],
        previousDelta: chartData.categoryExpenses.find((item) => item.categoryId === transaction.categoryId)?.previousDelta || 0,
      } satisfies CategoryBreakdownItem)

    current.value += transaction.amount
    current.transactions.push(transaction)
    grouped.set(transaction.categoryId, current)
  })

  return [...grouped.values()]
    .sort((a, b) => b.value - a.value)
    .map((item, index) => ({ ...item, color: premiumPalette[index % premiumPalette.length] }))
}

function buildAccountBreakdown(items: Transaction[], allAccounts: Account[]): HorizontalBreakdownItem[] {
  const accountMap = Object.fromEntries(allAccounts.map((account) => [account.id, account]))
  const grouped = new Map<string, HorizontalBreakdownItem>()

  items.forEach((transaction) => {
    const account = accountMap[transaction.accountId]
    const current = grouped.get(transaction.accountId) || {
      name: account?.name || 'Conta',
      value: 0,
      color: account?.color || '#94a3b8',
    }

    current.value += transaction.amount
    grouped.set(transaction.accountId, current)
  })

  return [...grouped.values()]
    .sort((a, b) => b.value - a.value)
    .map((item, index) => ({ ...item, color: premiumPalette[index % premiumPalette.length] }))
}

function buildComposition(items: Transaction[], allCategories: Category[]): DonutCompositionItem[] {
  const categoryMap = Object.fromEntries(allCategories.map((category) => [category.id, category]))
  const grouped = new Map<string, DonutCompositionItem>()

  items.forEach((transaction) => {
    const category = categoryMap[transaction.categoryId]
    const current = grouped.get(transaction.categoryId) || {
      name: category?.name || 'Sem categoria',
      value: 0,
      color: '#94a3b8',
    }

    current.value += transaction.amount
    grouped.set(transaction.categoryId, current)
  })

  return [...grouped.values()]
    .sort((a, b) => b.value - a.value)
    .map((item, index) => ({ ...item, color: premiumPalette[index % premiumPalette.length] }))
}

function buildAccountMonthlyPerformance(account: Account, currentTransactions: Transaction[], totalBalance: number): MonthlyPerformance[] {
  const share = Math.max(account.balance / totalBalance, 0.08)

  return chartData.monthlyPerformance.map((item, index) => {
    const monthTransactions = transactions.filter((transaction) => transaction.accountId === account.id && transaction.date.startsWith(item.key))
    const monthIncome = sumTransactions(monthTransactions.filter((transaction) => transaction.type === 'income'))
    const monthExpense = sumTransactions(monthTransactions.filter((transaction) => transaction.type === 'expense'))
    const factor = 0.88 + index * 0.032
    const income = monthTransactions.length ? monthIncome : item.income * share * factor
    const expense = monthTransactions.length ? monthExpense : item.expense * share * (factor + 0.04)

    return {
      key: item.key,
      month: item.month,
      income: item.key === currentMonth && currentTransactions.length ? sumTransactions(currentTransactions.filter((transaction) => transaction.type === 'income')) : Math.round(income),
      expense: item.key === currentMonth && currentTransactions.length ? sumTransactions(currentTransactions.filter((transaction) => transaction.type === 'expense')) : Math.round(expense),
      previousDelta: item.previousDelta,
    }
  })
}

function buildAccountBalanceEvolution(account: Account): TimeSeriesPoint[] {
  return chartData.balanceEvolution.map((item, index) => {
    const distanceFromCurrent = chartData.balanceEvolution.length - index - 1
    const estimatedValue = account.balance - account.monthFlow * distanceFromCurrent - distanceFromCurrent * 420

    return {
      month: item.month,
      value: Math.max(Math.round(estimatedValue), 0),
    }
  })
}

function buildContextTrend(account: Account | null, category: Category | null, currentTransactions: Transaction[]): TimeSeriesPoint[] {
  const currentValue = sumTransactions(
    currentTransactions.filter((transaction) => (!category || transaction.categoryId === category.id) && transaction.type === 'expense'),
  )
  const categoryReference = category ? chartData.categoryExpenses.find((item) => item.categoryId === category.id) : null
  const baseValue = currentValue || categoryReference?.value || 1200
  const previousValue = estimatePreviousValue(baseValue, category?.id)
  const factors = [0.72, 0.78, 0.84, 0.9, previousValue / baseValue || 0.94, 1]
  const accountScale = account ? Math.max(account.balance / accounts.reduce((sum, item) => sum + item.balance, 0), 0.18) : 1

  return chartData.monthlyPerformance.map((item, index) => {
    const monthTransactions = transactions.filter((transaction) => {
      const matchesMonth = transaction.date.startsWith(item.key)
      const matchesAccount = !account || transaction.accountId === account.id
      const matchesCategory = !category || transaction.categoryId === category.id
      return matchesMonth && matchesAccount && matchesCategory && transaction.type === 'expense'
    })
    const actualValue = sumTransactions(monthTransactions)
    const syntheticValue = baseValue * factors[index] * (account ? accountScale : 1)

    return {
      month: item.month,
      value: actualValue || Math.round(syntheticValue),
    }
  })
}

function estimatePreviousValue(currentValue: number, categoryId?: string) {
  const categoryDelta = chartData.categoryExpenses.find((item) => item.categoryId === categoryId)?.previousDelta
  if (typeof categoryDelta === 'number' && categoryDelta !== -100) {
    return currentValue / (1 + categoryDelta / 100)
  }

  return currentValue * 0.94
}

function filterBills(bills: UpcomingBill[], account: Account | null, category: Category | null) {
  return bills.filter((bill) => {
    const matchesAccount = !account || normalize(bill.account).includes(normalize(account.name))
    const matchesCategory = !category || normalize(bill.category) === normalize(category.name)
    return matchesAccount && matchesCategory
  })
}

function buildContextInsights({
  account,
  category,
  expenseTotal,
  generalMonthlyIncome,
  mode,
  next7BillsTotal,
  resultTotal,
}: {
  account: Account | null
  category: Category | null
  expenseTotal: number
  generalMonthlyIncome: number
  mode: DashboardMode
  next7BillsTotal: number
  resultTotal: number
}): FinancialInsight[] {
  if (mode === 'account') {
    return [
      {
        id: 'account-expense',
        title: `${account?.name} concentra ${formatCurrency(expenseTotal)}`,
        description: 'Revise as maiores movimentações para entender o consumo da conta.',
        tone: expenseTotal > 4000 ? 'warning' : 'info',
      },
      {
        id: 'account-result',
        title: resultTotal >= 0 ? 'Conta positiva no mês' : 'Conta negativa no mês',
        description: `Resultado atual: ${formatCurrency(resultTotal)}.`,
        tone: resultTotal >= 0 ? 'success' : 'warning',
      },
    ]
  }

  if (mode === 'category') {
    const incomeShare = generalMonthlyIncome ? (expenseTotal / generalMonthlyIncome) * 100 : 0
    return [
      {
        id: 'category-share',
        title: `${category?.name} representa ${formatPercentage(incomeShare)}`,
        description: 'Use essa leitura para avaliar se a categoria está dentro do planejado.',
        tone: incomeShare > 35 ? 'warning' : 'info',
      },
      {
        id: 'category-bills',
        title: next7BillsTotal ? 'Há vencimentos próximos' : 'Sem vencimentos críticos',
        description: next7BillsTotal ? `${formatCurrency(next7BillsTotal)} vencem nos próximos dias.` : 'Nenhuma conta próxima foi encontrada nesse recorte.',
        tone: next7BillsTotal ? 'warning' : 'success',
      },
    ]
  }

  if (mode === 'accountCategory') {
    return [
      {
        id: 'combo-total',
        title: `${category?.name} no ${account?.name}`,
        description: `Esse cruzamento soma ${formatCurrency(expenseTotal)} no mês atual.`,
        tone: expenseTotal > 2500 ? 'warning' : 'info',
      },
      {
        id: 'combo-bills',
        title: next7BillsTotal ? 'Acompanhe o próximo vencimento' : 'Sem vencimentos próximos',
        description: next7BillsTotal ? `${formatCurrency(next7BillsTotal)} ainda precisa de atenção.` : 'Não há vencimentos futuros para este cruzamento.',
        tone: next7BillsTotal ? 'warning' : 'success',
      },
    ]
  }

  return financialInsights
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function getLargestTransaction(items: Transaction[]) {
  return [...items].sort((a, b) => b.amount - a.amount)[0] || null
}
