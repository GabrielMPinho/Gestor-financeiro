<script setup>
import { computed } from 'vue'
import { ArrowUpRight, X } from '@lucide/vue'
import { formatCurrency, formatDate } from '../../utils/formatters'
import Button from '../ui/Button.vue'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  detail: {
    type: Object,
    default: null,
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

const emit = defineEmits(['close'])

const categoryMap = computed(() => Object.fromEntries(props.categories.map((category) => [category.id, category])))
const accountMap = computed(() => Object.fromEntries(props.accounts.map((account) => [account.id, account])))
const transactions = computed(() => props.detail?.transactions || [])
const largestTransaction = computed(() => props.detail?.largestTransaction || transactions.value[0] || null)
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="open && detail" class="fixed inset-0 z-50 bg-black/45">
        <button class="absolute inset-0 h-full w-full cursor-default" aria-label="Fechar detalhes" @click="emit('close')" />

        <aside
          class="absolute right-0 top-0 h-full w-full max-w-[460px] overflow-y-auto border-l border-white/[0.08] bg-obsidian-950 p-5"
          role="dialog"
          aria-modal="true"
        >
          <header class="flex items-start justify-between gap-4">
            <div class="min-w-0">
              <p class="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{{ detail.label }}</p>
              <h2 class="mt-2 text-xl font-bold text-white">{{ detail.title }}</h2>
              <p v-if="detail.description" class="mt-2 text-sm leading-6 text-slate-400">{{ detail.description }}</p>
            </div>
            <Button variant="ghost" size="sm" aria-label="Fechar detalhes" @click="emit('close')">
              <template #icon>
                <X class="h-4 w-4" aria-hidden="true" />
              </template>
            </Button>
          </header>

          <section class="mt-6 grid grid-cols-2 gap-3">
            <div class="panel-subtle p-3">
              <p class="text-xs text-slate-500">Valor total</p>
              <p class="mt-2 font-mono text-lg font-semibold text-white">{{ formatCurrency(detail.total || 0) }}</p>
            </div>
            <div class="panel-subtle p-3">
              <p class="text-xs text-slate-500">Transações</p>
              <p class="mt-2 font-mono text-lg font-semibold text-white">{{ detail.count || 0 }}</p>
            </div>
            <div class="panel-subtle p-3">
              <p class="text-xs text-slate-500">Mês anterior</p>
              <p
                class="mt-2 font-mono text-lg font-semibold"
                :class="(detail.previousDelta || 0) >= 0 ? 'text-emerald-300' : 'text-rose-300'"
              >
                {{ (detail.previousDelta || 0) >= 0 ? '+' : '' }}{{ detail.previousDelta || 0 }}%
              </p>
            </div>
            <div class="panel-subtle p-3">
              <p class="text-xs text-slate-500">Maior valor</p>
              <p class="mt-2 font-mono text-lg font-semibold text-white">
                {{ formatCurrency(largestTransaction?.amount || detail.largestAmount || 0) }}
              </p>
            </div>
          </section>

          <section class="mt-6">
            <div class="mb-3 flex items-center justify-between gap-3">
              <h3 class="text-sm font-bold text-white">Movimentações relacionadas</h3>
              <span class="text-xs text-slate-500">{{ transactions.length }} itens</span>
            </div>

            <div v-if="transactions.length" class="divide-y divide-white/[0.07] rounded-lg border border-white/[0.08]">
              <article v-for="transaction in transactions.slice(0, 6)" :key="transaction.id" class="p-3">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <p class="truncate text-sm font-semibold text-white" :title="transaction.description">
                      {{ transaction.description }}
                    </p>
                    <p class="mt-1 text-xs text-slate-500">
                      {{ categoryMap[transaction.categoryId]?.name }} • {{ accountMap[transaction.accountId]?.name }} • {{ formatDate(transaction.date) }}
                    </p>
                  </div>
                  <p
                    class="shrink-0 font-mono text-sm font-semibold"
                    :class="transaction.type === 'income' ? 'text-emerald-300' : 'text-rose-300'"
                  >
                    {{ transaction.type === 'income' ? '+' : '-' }} {{ formatCurrency(transaction.amount) }}
                  </p>
                </div>
              </article>
            </div>

            <div v-else class="panel-subtle p-4 text-sm leading-6 text-slate-400">
              Ainda não há transações detalhadas para este agregado nos mocks.
            </div>
          </section>

          <Button class="mt-6" variant="secondary" full>
            <template #icon>
              <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
            </template>
            Ver mais detalhes
          </Button>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
