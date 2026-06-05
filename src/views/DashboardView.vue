<script setup>
import { computed, onMounted, ref } from 'vue'
import {
  accounts,
  categories,
  chartData,
  transactions,
} from '../data/mockData'
import { formatCurrency, getMonthLabel } from '../utils/formatters'
import LoadingState from '../components/ui/LoadingState.vue'
import DashboardSummaryCards from '../components/dashboard/DashboardSummaryCards.vue'
import DetailDrawer from '../components/dashboard/DetailDrawer.vue'
import FilterBar from '../components/dashboard/FilterBar.vue'
import HorizontalCategoryChart from '../components/dashboard/HorizontalCategoryChart.vue'
import InteractiveChartCard from '../components/dashboard/InteractiveChartCard.vue'
import MonthlyComparisonChart from '../components/dashboard/MonthlyComparisonChart.vue'
import TransactionList from '../components/dashboard/TransactionList.vue'

const loading = ref(true)
const selectedMonth = ref('2026-06')
const selectedAccount = ref('all')
const selectedCategory = ref('all')
const selectedDetail = ref(null)

const monthOptions = [
  { value: '2026-06', label: 'Junho 2026' },
  { value: '2026-05', label: 'Maio 2026' },
  { value: '2026-04', label: 'Abril 2026' },
]

const accountOptions = computed(() => [
  { value: 'all', label: 'Todas as contas' },
  ...accounts.map((account) => ({ value: account.id, label: account.name })),
])

const categoryOptions = computed(() => [
  { value: 'all', label: 'Todas as categorias' },
  ...categories.map((category) => ({ value: category.id, label: category.name })),
])

const categoryMap = computed(() => Object.fromEntries(categories.map((category) => [category.id, category])))
const accountMap = computed(() => Object.fromEntries(accounts.map((account) => [account.id, account])))

const filteredTransactions = computed(() =>
  transactions
    .filter((transaction) => {
      const matchesMonth = transaction.date.startsWith(selectedMonth.value)
      const matchesAccount = selectedAccount.value === 'all' || transaction.accountId === selectedAccount.value
      const matchesCategory = selectedCategory.value === 'all' || transaction.categoryId === selectedCategory.value

      return matchesMonth && matchesAccount && matchesCategory
    })
    .sort((a, b) => `${b.date}-${b.id}`.localeCompare(`${a.date}-${a.id}`)),
)

const incomeTransactions = computed(() =>
  filteredTransactions.value.filter((transaction) => transaction.type === 'income'),
)

const expenseTransactions = computed(() =>
  filteredTransactions.value.filter((transaction) => transaction.type === 'expense'),
)

const incomeTotal = computed(() => sumTransactions(incomeTransactions.value))
const expenseTotal = computed(() => sumTransactions(expenseTransactions.value))
const resultTotal = computed(() => incomeTotal.value - expenseTotal.value)

const balanceTotal = computed(() => {
  if (selectedAccount.value === 'all') {
    return accounts.reduce((total, account) => total + account.balance, 0)
  }

  return accounts.find((account) => account.id === selectedAccount.value)?.balance || 0
})

const summaryCards = computed(() => [
  {
    key: 'balance',
    title: 'Saldo atual',
    value: formatCurrency(balanceTotal.value),
    total: balanceTotal.value,
    subtitle: selectedAccount.value === 'all' ? 'Todas as contas' : accountMap.value[selectedAccount.value]?.name,
    variation: '+8,4%',
    tone: 'neutral',
    transactions: filteredTransactions.value,
    previousDelta: 8.4,
  },
  {
    key: 'income',
    title: 'Receitas do mês',
    value: formatCurrency(incomeTotal.value),
    total: incomeTotal.value,
    subtitle: getMonthLabel(selectedMonth.value),
    variation: '+4,1%',
    tone: 'positive',
    transactions: incomeTransactions.value,
    previousDelta: 4.1,
  },
  {
    key: 'expense',
    title: 'Despesas do mês',
    value: formatCurrency(expenseTotal.value),
    total: expenseTotal.value,
    subtitle: 'Pagas e pendentes',
    variation: '-2,3%',
    tone: 'negative',
    transactions: expenseTransactions.value,
    previousDelta: -2.3,
  },
  {
    key: 'result',
    title: 'Resultado do mês',
    value: formatCurrency(resultTotal.value),
    total: resultTotal.value,
    subtitle: resultTotal.value >= 0 ? 'Economia no período' : 'Déficit no período',
    variation: '+12,8%',
    tone: resultTotal.value >= 0 ? 'positive' : 'warning',
    transactions: filteredTransactions.value,
    previousDelta: 12.8,
  },
])

const categoryBreakdown = computed(() => {
  const grouped = new Map()

  expenseTransactions.value.forEach((transaction) => {
    const current = grouped.get(transaction.categoryId) || {
      categoryId: transaction.categoryId,
      name: categoryMap.value[transaction.categoryId]?.name || 'Sem categoria',
      color: categoryMap.value[transaction.categoryId]?.color || '#94a3b8',
      value: 0,
      transactions: [],
      previousDelta: chartData.categoryExpenses.find((item) => item.categoryId === transaction.categoryId)?.previousDelta || 0,
    }

    current.value += transaction.amount
    current.transactions.push(transaction)
    grouped.set(transaction.categoryId, current)
  })

  return [...grouped.values()].sort((a, b) => b.value - a.value)
})

const compositionData = computed(() => {
  const fixed = expenseTransactions.value.filter((transaction) => transaction.fixed)
  const variable = expenseTransactions.value.filter((transaction) => !transaction.fixed)

  return [
    { key: 'fixed', name: 'Fixas', value: sumTransactions(fixed), transactions: fixed, color: '#93c5fd', previousDelta: 0.7 },
    { key: 'variable', name: 'Variáveis', value: sumTransactions(variable), transactions: variable, color: '#fbbf24', previousDelta: 3.8 },
  ]
})

const compositionOption = computed(() => ({
  color: compositionData.value.map((item) => item.color),
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(148, 163, 184, 0.08)' } },
    backgroundColor: 'rgba(15, 23, 42, 0.96)',
    borderColor: 'rgba(255,255,255,0.12)',
    textStyle: { color: '#e5e7eb' },
    valueFormatter: (value) => formatCurrency(value),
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
  series: compositionData.value.map((item) => ({
    name: item.name,
    type: 'bar',
    stack: 'composition',
    barWidth: 24,
    itemStyle: { borderRadius: item.key === 'fixed' ? [5, 0, 0, 5] : [0, 5, 5, 0] },
    emphasis: { focus: 'series' },
    data: [item.value],
  })),
}))

const latestTransactions = computed(() => filteredTransactions.value.slice(0, 7))

onMounted(() => {
  window.setTimeout(() => {
    loading.value = false
  }, 220)
})

function sumTransactions(items) {
  return items.reduce((total, transaction) => total + transaction.amount, 0)
}

function getLargestTransaction(items) {
  return [...items].sort((a, b) => b.amount - a.amount)[0] || null
}

function openCardDetail(card) {
  selectedDetail.value = {
    label: 'Indicador',
    key: card.key,
    title: card.title,
    description: `${card.subtitle}. Clique nas transações para refinar a análise.`,
    total: card.total,
    count: card.transactions.length,
    previousDelta: card.previousDelta,
    largestTransaction: getLargestTransaction(card.transactions),
    transactions: card.transactions,
  }
}

function openMonthDetail({ item, params }) {
  const type = params.seriesName === 'Receitas' ? 'income' : 'expense'
  const relatedTransactions = transactions
    .filter((transaction) => transaction.date.startsWith(item.key) && transaction.type === type)
    .sort((a, b) => `${b.date}-${b.id}`.localeCompare(`${a.date}-${a.id}`))

  selectedDetail.value = {
    label: 'Mês selecionado',
    title: `${params.seriesName} em ${item.month}`,
    description: 'Agregado mensal do gráfico de comparação.',
    total: params.seriesName === 'Receitas' ? item.income : item.expense,
    count: relatedTransactions.length,
    previousDelta: item.previousDelta,
    largestTransaction: getLargestTransaction(relatedTransactions),
    transactions: relatedTransactions,
  }
}

function openCategoryDetail(category) {
  selectedDetail.value = {
    label: 'Categoria',
    title: category.name,
    description: 'Despesas relacionadas à categoria selecionada.',
    total: category.value,
    count: category.transactions.length,
    previousDelta: category.previousDelta,
    largestTransaction: getLargestTransaction(category.transactions),
    transactions: category.transactions,
  }
}

function openCompositionDetail(params) {
  const item = compositionData.value.find((entry) => entry.name === params.seriesName)
  if (!item) return

  selectedDetail.value = {
    label: 'Composição',
    title: `Despesas ${item.name.toLowerCase()}`,
    description: 'Recorte de despesas fixas ou variáveis no período filtrado.',
    total: item.value,
    count: item.transactions.length,
    previousDelta: item.previousDelta,
    largestTransaction: getLargestTransaction(item.transactions),
    transactions: item.transactions,
  }
}

function openTransactionDetail(transaction) {
  selectedDetail.value = {
    label: 'Transação',
    title: transaction.description,
    description: `${categoryMap.value[transaction.categoryId]?.name} • ${accountMap.value[transaction.accountId]?.name}`,
    total: transaction.amount,
    count: 1,
    previousDelta: 0,
    largestTransaction: transaction,
    transactions: [transaction],
  }
}

</script>

<template>
  <div class="mx-auto max-w-7xl space-y-5">
    <header class="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
      <div>
        <h1 class="text-2xl font-extrabold text-white sm:text-3xl">Dashboard</h1>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Visão financeira objetiva com filtros globais e análise por clique.
        </p>
      </div>
      <FilterBar
        v-model:month="selectedMonth"
        v-model:account="selectedAccount"
        v-model:category="selectedCategory"
        :month-options="monthOptions"
        :account-options="accountOptions"
        :category-options="categoryOptions"
      />
    </header>

    <LoadingState v-if="loading" :rows="4" />

    <template v-else>
      <DashboardSummaryCards :cards="summaryCards" :selected-key="selectedDetail?.key" @select="openCardDetail" />

      <section class="grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(360px,0.9fr)]">
        <MonthlyComparisonChart :data="chartData.monthlyPerformance" @select="openMonthDetail" />

        <div class="grid gap-4">
          <HorizontalCategoryChart :data="categoryBreakdown" @select="openCategoryDetail" />
          <InteractiveChartCard
            title="Fixas vs variáveis"
            subtitle="Composição das despesas filtradas"
            :option="compositionOption"
            height="168px"
            :empty="!expenseTransactions.length"
            @chart-click="openCompositionDetail"
          />
        </div>
      </section>

      <section class="panel p-4">
        <header class="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 class="text-base font-bold text-white">Últimas transações</h2>
            <p class="mt-1 text-sm text-slate-500">Lista compacta do período filtrado</p>
          </div>
          <span class="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
            {{ latestTransactions.length }} itens
          </span>
        </header>
        <TransactionList
          :transactions="latestTransactions"
          :categories="categories"
          :accounts="accounts"
          @select="openTransactionDetail"
        />
      </section>
    </template>

    <DetailDrawer
      :open="Boolean(selectedDetail)"
      :detail="selectedDetail"
      :categories="categories"
      :accounts="accounts"
      @close="selectedDetail = null"
    />
  </div>
</template>
