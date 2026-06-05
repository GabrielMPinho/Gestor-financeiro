<script setup>
import { computed, ref } from 'vue'
import { Plus } from '@lucide/vue'
import { accounts } from '../data/mockData'
import { formatCurrency } from '../utils/formatters'
import AccountCard from '../components/AccountCard.vue'
import Button from '../components/ui/Button.vue'
import EmptyState from '../components/ui/EmptyState.vue'

const successMessage = ref('')

const totalBalance = computed(() => accounts.reduce((total, account) => total + account.balance, 0))

function mockCreate() {
  successMessage.value = 'A criação de conta será conectada ao backend depois.'
  window.setTimeout(() => {
    successMessage.value = ''
  }, 2600)
}
</script>

<template>
  <div class="mx-auto max-w-7xl space-y-6">
    <header class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-aurora-cyan">Carteiras e bancos</p>
        <h1 class="mt-2 text-2xl font-extrabold text-white sm:text-3xl">Contas</h1>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Saldos por conta para validar a organização financeira principal.
        </p>
      </div>
      <Button @click="mockCreate">
        <template #icon>
          <Plus class="h-4 w-4" aria-hidden="true" />
        </template>
        Nova conta
      </Button>
    </header>

    <section class="panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p class="text-sm font-semibold text-slate-400">Saldo consolidado</p>
        <p class="mt-2 font-mono text-2xl font-semibold text-white">{{ formatCurrency(totalBalance) }}</p>
      </div>
      <p class="text-sm text-slate-500">{{ accounts.length }} contas mockadas</p>
    </section>

    <div v-if="successMessage" class="rounded-lg border border-aurora-green/25 bg-aurora-green/10 px-3 py-2 text-sm text-aurora-green">
      {{ successMessage }}
    </div>

    <EmptyState v-if="!accounts.length" title="Nenhuma conta cadastrada" description="Adicione bancos, carteiras ou reservas para acompanhar os saldos." />

    <section v-else class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <AccountCard v-for="account in accounts" :key="account.id" :account="account" />
    </section>
  </div>
</template>
