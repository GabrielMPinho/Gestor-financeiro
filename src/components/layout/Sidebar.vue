<script setup>
import {
  BadgeDollarSign,
  Boxes,
  ChartNoAxesCombined,
  FolderKanban,
  Landmark,
  ReceiptText,
  X,
} from '@lucide/vue'
import Button from '../ui/Button.vue'

defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const navigation = [
  { name: 'Dashboard', to: '/dashboard', icon: ChartNoAxesCombined },
  { name: 'Transações', to: '/transactions', icon: ReceiptText },
  { name: 'Contas', to: '/accounts', icon: Landmark },
  { name: 'Categorias', to: '/categories', icon: FolderKanban },
  { name: 'Investimentos', to: '/investments', icon: Boxes },
]
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-30 bg-black/55 backdrop-blur-sm lg:hidden"
    aria-hidden="true"
    @click="emit('close')"
  />

  <aside
    class="fixed inset-y-0 left-0 z-40 flex w-[284px] flex-col border-r border-white/[0.08] bg-obsidian-950 px-4 py-5 transition-transform duration-200 lg:translate-x-0"
    :class="open ? 'translate-x-0' : '-translate-x-full'"
  >
    <div class="mb-8 flex items-center justify-between gap-3">
      <RouterLink to="/dashboard" class="flex items-center gap-3" @click="emit('close')">
        <span class="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-100">
          <BadgeDollarSign class="h-5 w-5" aria-hidden="true" />
        </span>
        <span>
          <span class="block text-sm font-extrabold uppercase tracking-[0.16em] text-white">Gestor</span>
          <span class="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Financeiro</span>
        </span>
      </RouterLink>
      <Button class="lg:hidden" variant="ghost" size="sm" aria-label="Fechar menu" @click="emit('close')">
        <template #icon>
          <X class="h-4 w-4" aria-hidden="true" />
        </template>
      </Button>
    </div>

    <nav class="space-y-1" aria-label="Navegação principal">
      <RouterLink
        v-for="item in navigation"
        :key="item.to"
        :to="item.to"
        class="focus-ring flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-slate-400 transition hover:bg-white/[0.055] hover:text-white"
        active-class="bg-white/[0.075] text-white shadow-insetline"
        @click="emit('close')"
      >
        <component :is="item.icon" class="h-4 w-4" aria-hidden="true" />
        {{ item.name }}
      </RouterLink>
    </nav>

    <div class="mt-auto rounded-lg border border-white/[0.08] bg-white/[0.025] p-4">
      <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Modo mock</p>
      <p class="mt-2 text-sm leading-6 text-slate-400">
        Dados locais prontos para serem trocados por API quando o backend existir.
      </p>
    </div>
  </aside>
</template>
