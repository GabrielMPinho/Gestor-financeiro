<script setup>
import { computed } from 'vue'
import { Landmark, PiggyBank, Wallet, WalletCards } from '@lucide/vue'
import { formatCurrency } from '../utils/formatters'

const props = defineProps({
  account: {
    type: Object,
    required: true,
  },
})

const icons = {
  Landmark,
  PiggyBank,
  Wallet,
  WalletCards,
}

const flowText = computed(() => {
  const prefix = props.account.monthFlow >= 0 ? '+' : '-'
  return `${prefix} ${formatCurrency(Math.abs(props.account.monthFlow))}`
})
</script>

<template>
  <article class="panel p-5 transition duration-200 hover:-translate-y-0.5 hover:border-white/20">
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <p class="truncate text-base font-bold text-white">{{ account.name }}</p>
        <p class="mt-1 text-sm text-slate-500">{{ account.type }} • {{ account.institution }}</p>
      </div>
      <span
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10"
        :style="{ color: account.color, backgroundColor: `${account.color}16` }"
      >
        <component :is="icons[account.icon] || Wallet" class="h-5 w-5" aria-hidden="true" />
      </span>
    </div>

    <p class="mt-8 font-mono text-2xl font-semibold text-white">{{ formatCurrency(account.balance) }}</p>
    <div class="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
      <span class="text-slate-500">Fluxo no mês</span>
      <span class="font-mono font-semibold" :class="account.monthFlow >= 0 ? 'text-aurora-green' : 'text-aurora-rose'">
        {{ flowText }}
      </span>
    </div>
  </article>
</template>
