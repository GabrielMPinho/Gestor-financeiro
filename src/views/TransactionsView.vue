<script setup>
import { computed, ref } from 'vue'
import { Plus } from '@lucide/vue'
import { accounts, categories, transactions } from '../data/mockData'
import Button from '../components/ui/Button.vue'
import Input from '../components/ui/Input.vue'
import Modal from '../components/ui/Modal.vue'
import Select from '../components/ui/Select.vue'
import TransactionForm from '../components/TransactionForm.vue'
import TransactionTable from '../components/TransactionTable.vue'

const transactionList = ref([...transactions])
const modalOpen = ref(false)
const successMessage = ref('')

const filters = ref({
  type: 'all',
  categoryId: 'all',
  accountId: 'all',
  month: '2026-06',
})

const typeOptions = [
  { value: 'all', label: 'Todos os tipos' },
  { value: 'income', label: 'Receitas' },
  { value: 'expense', label: 'Despesas' },
]

const categoryOptions = computed(() => [
  { value: 'all', label: 'Todas as categorias' },
  ...categories.map((category) => ({ value: category.id, label: category.name })),
])

const accountOptions = computed(() => [
  { value: 'all', label: 'Todas as contas' },
  ...accounts.map((account) => ({ value: account.id, label: account.name })),
])

const filteredTransactions = computed(() =>
  transactionList.value.filter((transaction) => {
    const matchesType = filters.value.type === 'all' || transaction.type === filters.value.type
    const matchesCategory =
      filters.value.categoryId === 'all' || transaction.categoryId === filters.value.categoryId
    const matchesAccount =
      filters.value.accountId === 'all' || transaction.accountId === filters.value.accountId
    const matchesMonth = !filters.value.month || transaction.date.startsWith(filters.value.month)

    return matchesType && matchesCategory && matchesAccount && matchesMonth
  }),
)

function addTransaction(transaction) {
  transactionList.value.unshift(transaction)
  modalOpen.value = false
  successMessage.value = 'Transação adicionada localmente.'

  window.setTimeout(() => {
    successMessage.value = ''
  }, 2600)
}
</script>

<template>
  <div class="mx-auto max-w-7xl space-y-6">
    <header class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-aurora-cyan">Controle operacional</p>
        <h1 class="mt-2 text-2xl font-extrabold text-white sm:text-3xl">Transações</h1>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Lista visual com filtros e cadastro mockado em estado local.
        </p>
      </div>
      <Button @click="modalOpen = true">
        <template #icon>
          <Plus class="h-4 w-4" aria-hidden="true" />
        </template>
        Nova transação
      </Button>
    </header>

    <section class="panel p-4">
      <div class="grid gap-3 md:grid-cols-4">
        <Select v-model="filters.type" label="Tipo" :options="typeOptions" />
        <Select v-model="filters.categoryId" label="Categoria" :options="categoryOptions" />
        <Select v-model="filters.accountId" label="Conta" :options="accountOptions" />
        <Input v-model="filters.month" label="Mês" type="month" />
      </div>
      <div v-if="successMessage" class="mt-4 rounded-lg border border-aurora-green/25 bg-aurora-green/10 px-3 py-2 text-sm text-aurora-green">
        {{ successMessage }}
      </div>
    </section>

    <section class="panel p-4">
      <TransactionTable :transactions="filteredTransactions" :categories="categories" :accounts="accounts" />
    </section>

    <Modal
      :open="modalOpen"
      title="Nova transação"
      description="Cadastro visual mockado. O item entra apenas no estado local."
      size="lg"
      @close="modalOpen = false"
    >
      <TransactionForm :categories="categories" :accounts="accounts" @submit="addTransaction" @cancel="modalOpen = false" />
    </Modal>
  </div>
</template>
