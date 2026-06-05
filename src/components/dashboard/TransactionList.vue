<script setup>
import { computed } from 'vue'
import { formatCurrency, formatDate } from '../../utils/formatters'
import EmptyState from '../ui/EmptyState.vue'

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

const emit = defineEmits(['select'])

const categoryMap = computed(() => Object.fromEntries(props.categories.map((category) => [category.id, category])))
const accountMap = computed(() => Object.fromEntries(props.accounts.map((account) => [account.id, account])))
</script>

<template>
  <EmptyState
    v-if="!transactions.length"
    title="Nenhuma movimentação encontrada"
    description="Ajuste os filtros para ver transações relacionadas."
  />

  <div v-else class="overflow-hidden rounded-lg border border-white/[0.08]">
    <table class="hidden w-full table-fixed divide-y divide-white/[0.08] md:table">
      <thead class="bg-white/[0.025]">
        <tr class="text-left text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
          <th class="px-4 py-3">Descrição</th>
          <th class="px-4 py-3">Categoria</th>
          <th class="px-4 py-3">Conta</th>
          <th class="px-4 py-3">Data</th>
          <th class="px-4 py-3 text-right">Valor</th>
          <th class="px-4 py-3">Status</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-white/[0.07]">
        <tr
          v-for="transaction in transactions"
          :key="transaction.id"
          class="cursor-pointer transition hover:bg-white/[0.035]"
          @click="emit('select', transaction)"
        >
          <td class="px-4 py-3">
            <p class="truncate text-sm font-semibold text-white" :title="transaction.description">
              {{ transaction.description }}
            </p>
          </td>
          <td class="px-4 py-3">
            <span class="inline-flex max-w-full items-center gap-2 text-sm text-slate-300">
              <span
                class="h-2 w-2 shrink-0 rounded-full"
                :style="{ backgroundColor: categoryMap[transaction.categoryId]?.color || '#94a3b8' }"
              />
              <span class="truncate" :title="categoryMap[transaction.categoryId]?.name">
                {{ categoryMap[transaction.categoryId]?.name }}
              </span>
            </span>
          </td>
          <td class="px-4 py-3 text-sm text-slate-400">{{ accountMap[transaction.accountId]?.name }}</td>
          <td class="px-4 py-3 text-sm text-slate-400">{{ formatDate(transaction.date) }}</td>
          <td
            class="px-4 py-3 text-right font-mono text-sm font-semibold"
            :class="transaction.type === 'income' ? 'text-emerald-300' : 'text-rose-300'"
          >
            {{ transaction.type === 'income' ? '+' : '-' }} {{ formatCurrency(transaction.amount) }}
          </td>
          <td class="px-4 py-3">
            <span
              class="inline-flex rounded-md border px-2 py-1 text-xs font-semibold"
              :class="
                transaction.paid
                  ? 'border-emerald-300/15 bg-emerald-300/[0.08] text-emerald-300'
                  : 'border-amber-300/15 bg-amber-300/[0.08] text-amber-300'
              "
            >
              {{ transaction.paid ? 'Pago' : 'Pendente' }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="divide-y divide-white/[0.07] md:hidden">
      <button
        v-for="transaction in transactions"
        :key="transaction.id"
        type="button"
        class="w-full p-4 text-left transition hover:bg-white/[0.035]"
        @click="emit('select', transaction)"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <p class="truncate text-sm font-semibold text-white" :title="transaction.description">
              {{ transaction.description }}
            </p>
            <p class="mt-1 truncate text-xs text-slate-500">
              {{ categoryMap[transaction.categoryId]?.name }} • {{ accountMap[transaction.accountId]?.name }}
            </p>
          </div>
          <p
            class="shrink-0 font-mono text-sm font-semibold"
            :class="transaction.type === 'income' ? 'text-emerald-300' : 'text-rose-300'"
          >
            {{ transaction.type === 'income' ? '+' : '-' }} {{ formatCurrency(transaction.amount) }}
          </p>
        </div>
      </button>
    </div>
  </div>
</template>
