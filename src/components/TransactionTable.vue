<script setup>
import { computed } from 'vue'
import { CheckCircle2, Clock3 } from '@lucide/vue'
import { formatCurrency, formatDate } from '../utils/formatters'
import CategoryBadge from './CategoryBadge.vue'
import EmptyState from './ui/EmptyState.vue'

const props = defineProps({
  transactions: {
    type: Array,
    default: () => [],
  },
  categories: {
    type: Array,
    default: () => [],
  },
  accounts: {
    type: Array,
    default: () => [],
  },
})

const categoryMap = computed(() => Object.fromEntries(props.categories.map((category) => [category.id, category])))
const accountMap = computed(() => Object.fromEntries(props.accounts.map((account) => [account.id, account])))
</script>

<template>
  <div>
    <EmptyState
      v-if="!transactions.length"
      title="Nenhuma transação encontrada"
      description="Ajuste os filtros ou crie uma nova transação mockada."
    />

    <div v-else class="hidden overflow-hidden rounded-lg border border-white/10 md:block">
      <table class="w-full table-fixed divide-y divide-white/10">
        <thead class="bg-white/[0.045]">
          <tr class="text-left text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
            <th class="px-4 py-3">Descrição</th>
            <th class="px-4 py-3">Categoria</th>
            <th class="px-4 py-3">Conta</th>
            <th class="px-4 py-3">Data</th>
            <th class="px-4 py-3 text-right">Valor</th>
            <th class="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-white/10 bg-obsidian-900/40">
          <tr v-for="transaction in transactions" :key="transaction.id" class="transition hover:bg-white/[0.045]">
            <td class="px-4 py-4">
              <p class="truncate text-sm font-bold text-white">{{ transaction.description }}</p>
              <p class="mt-1 truncate text-xs text-slate-500">{{ transaction.fixed ? 'Fixa' : 'Variável' }}</p>
            </td>
            <td class="px-4 py-4">
              <CategoryBadge :category="categoryMap[transaction.categoryId]" compact />
            </td>
            <td class="px-4 py-4 text-sm text-slate-300">{{ accountMap[transaction.accountId]?.name }}</td>
            <td class="px-4 py-4 text-sm text-slate-400">{{ formatDate(transaction.date) }}</td>
            <td
              class="px-4 py-4 text-right font-mono text-sm font-bold"
              :class="transaction.type === 'income' ? 'text-aurora-green' : 'text-aurora-rose'"
            >
              {{ transaction.type === 'income' ? '+' : '-' }} {{ formatCurrency(transaction.amount) }}
            </td>
            <td class="px-4 py-4">
              <span
                class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold"
                :class="
                  transaction.paid
                    ? 'border-aurora-green/20 bg-aurora-green/10 text-aurora-green'
                    : 'border-aurora-amber/20 bg-aurora-amber/10 text-aurora-amber'
                "
              >
                <CheckCircle2 v-if="transaction.paid" class="h-3.5 w-3.5" aria-hidden="true" />
                <Clock3 v-else class="h-3.5 w-3.5" aria-hidden="true" />
                {{ transaction.paid ? 'Pago' : 'Pendente' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="transactions.length" class="space-y-3 md:hidden">
      <article
        v-for="transaction in transactions"
        :key="transaction.id"
        class="panel-subtle p-4"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <p class="truncate text-sm font-bold text-white">{{ transaction.description }}</p>
            <p class="mt-1 text-xs text-slate-500">{{ formatDate(transaction.date) }} • {{ accountMap[transaction.accountId]?.name }}</p>
          </div>
          <p
            class="shrink-0 font-mono text-sm font-bold"
            :class="transaction.type === 'income' ? 'text-aurora-green' : 'text-aurora-rose'"
          >
            {{ transaction.type === 'income' ? '+' : '-' }} {{ formatCurrency(transaction.amount) }}
          </p>
        </div>
        <div class="mt-4 flex items-center justify-between gap-3">
          <CategoryBadge :category="categoryMap[transaction.categoryId]" compact />
          <span class="text-xs font-semibold text-slate-500">{{ transaction.paid ? 'Pago' : 'Pendente' }}</span>
        </div>
      </article>
    </div>
  </div>
</template>
