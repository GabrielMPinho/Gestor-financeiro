<script setup>
import { computed, ref } from 'vue'
import { Plus } from '@lucide/vue'
import { accounts, chartData, investmentMovements, investments } from '../data/mockData'
import { formatCurrency, formatDate } from '../utils/formatters'
import Button from '../components/ui/Button.vue'
import ChartCard from '../components/ChartCard.vue'
import InvestmentCard from '../components/InvestmentCard.vue'
import Input from '../components/ui/Input.vue'
import Modal from '../components/ui/Modal.vue'
import Select from '../components/ui/Select.vue'

const modalOpen = ref(false)
const successMessage = ref('')
const movements = ref([...investmentMovements])
const form = ref({
  investmentId: investments[0]?.id || '',
  type: 'aplicacao',
  amount: '',
  date: new Date().toISOString().slice(0, 10),
  note: '',
})

const totalInvested = computed(() =>
  investments.reduce((total, investment) => total + investment.currentValue, 0),
)

const totalYield = computed(() =>
  investments.reduce((total, investment) => total + investment.yieldAmount, 0),
)

const accountMap = computed(() => Object.fromEntries(accounts.map((account) => [account.id, account])))

const investmentOptions = computed(() =>
  investments.map((investment) => ({ value: investment.id, label: investment.name })),
)

const movementTypeOptions = [
  { value: 'aplicacao', label: 'Aplicação' },
  { value: 'resgate', label: 'Resgate' },
  { value: 'rendimento', label: 'Rendimento' },
  { value: 'ajuste', label: 'Ajuste' },
]

const chartTextColor = '#94a3b8'
const investmentOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(9, 13, 18, 0.94)',
    borderColor: 'rgba(255,255,255,0.12)',
    textStyle: { color: '#e7edf5' },
    valueFormatter: (value) => formatCurrency(value),
  },
  grid: { top: 28, right: 18, bottom: 28, left: 56 },
  xAxis: {
    type: 'category',
    data: chartData.investmentEvolution.map((item) => item.month),
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.08)' } },
    axisTick: { show: false },
    axisLabel: { color: chartTextColor },
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: chartTextColor, formatter: (value) => `${value / 1000}k` },
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.08)' } },
  },
  series: [
    {
      name: 'Investimentos',
      type: 'line',
      smooth: true,
      symbolSize: 7,
      lineStyle: { color: '#55f0d4', width: 3 },
      itemStyle: { color: '#55f0d4' },
      areaStyle: { color: 'rgba(85, 240, 212, 0.12)' },
      data: chartData.investmentEvolution.map((item) => item.value),
    },
  ],
}))

function addMovement() {
  movements.value.unshift({
    ...form.value,
    id: Date.now(),
    amount: Number(form.value.amount),
  })
  modalOpen.value = false
  successMessage.value = 'Movimentação adicionada localmente.'
  form.value.amount = ''
  form.value.note = ''

  window.setTimeout(() => {
    successMessage.value = ''
  }, 2600)
}
</script>

<template>
  <div class="mx-auto max-w-7xl space-y-6">
    <header class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-aurora-cyan">Carteira investida</p>
        <h1 class="mt-2 text-2xl font-extrabold text-white sm:text-3xl">Investimentos</h1>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Caixinhas, reservas e renda fixa com evolução visual mockada.
        </p>
      </div>
      <Button @click="modalOpen = true">
        <template #icon>
          <Plus class="h-4 w-4" aria-hidden="true" />
        </template>
        Nova movimentação
      </Button>
    </header>

    <section class="grid gap-4 md:grid-cols-3">
      <div class="panel p-4">
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Valor investido</p>
        <p class="mt-3 font-mono text-2xl font-semibold text-white">{{ formatCurrency(totalInvested) }}</p>
      </div>
      <div class="panel p-4">
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Rendimento</p>
        <p class="mt-3 font-mono text-2xl font-semibold text-aurora-green">{{ formatCurrency(totalYield) }}</p>
      </div>
      <div class="panel p-4">
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Produtos</p>
        <p class="mt-3 font-mono text-2xl font-semibold text-white">{{ investments.length }}</p>
      </div>
    </section>

    <div v-if="successMessage" class="rounded-lg border border-aurora-green/25 bg-aurora-green/10 px-3 py-2 text-sm text-aurora-green">
      {{ successMessage }}
    </div>

    <ChartCard title="Evolução dos investimentos" subtitle="Série consolidada da carteira" :option="investmentOption" height="330px" />

    <section class="grid gap-4 lg:grid-cols-3">
      <InvestmentCard
        v-for="investment in investments"
        :key="investment.id"
        :investment="investment"
        :account="accountMap[investment.accountId]"
      />
    </section>

    <section class="panel p-4">
      <div class="mb-4">
        <h2 class="text-base font-bold text-white">Movimentações recentes</h2>
        <p class="mt-1 text-sm text-slate-500">Aplicação, resgate, rendimento e ajuste</p>
      </div>
      <div class="space-y-3">
        <article
          v-for="movement in movements"
          :key="movement.id"
          class="flex flex-col gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p class="text-sm font-bold text-white">
              {{ movementTypeOptions.find((option) => option.value === movement.type)?.label }}
            </p>
            <p class="mt-1 text-xs text-slate-500">
              {{ investments.find((investment) => investment.id === movement.investmentId)?.name }} • {{ formatDate(movement.date) }}
            </p>
          </div>
          <p class="font-mono text-sm font-semibold text-aurora-cyan">{{ formatCurrency(movement.amount) }}</p>
        </article>
      </div>
    </section>

    <Modal
      :open="modalOpen"
      title="Nova movimentação"
      description="Movimento visual mockado para validar o fluxo de investimentos."
      @close="modalOpen = false"
    >
      <form class="space-y-4" @submit.prevent="addMovement">
        <Select v-model="form.investmentId" label="Investimento" :options="investmentOptions" />
        <Select v-model="form.type" label="Tipo" :options="movementTypeOptions" />
        <div class="grid gap-4 sm:grid-cols-2">
          <Input v-model="form.amount" label="Valor" type="number" placeholder="0,00" required />
          <Input v-model="form.date" label="Data" type="date" required />
        </div>
        <Input v-model="form.note" label="Observação" placeholder="Detalhes opcionais" />
        <footer class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" @click="modalOpen = false">Cancelar</Button>
          <Button type="submit">Adicionar</Button>
        </footer>
      </form>
    </Modal>
  </div>
</template>
