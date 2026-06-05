<script setup>
import { computed, ref } from 'vue'
import { Plus } from '@lucide/vue'
import { categories } from '../data/mockData'
import Button from '../components/ui/Button.vue'
import CategoryBadge from '../components/CategoryBadge.vue'
import EmptyState from '../components/ui/EmptyState.vue'

const successMessage = ref('')
const incomeCategories = computed(() => categories.filter((category) => category.type === 'income'))
const expenseCategories = computed(() => categories.filter((category) => category.type === 'expense'))

function mockCreate() {
  successMessage.value = 'O cadastro de categoria ficará pronto quando houver persistência.'
  window.setTimeout(() => {
    successMessage.value = ''
  }, 2600)
}
</script>

<template>
  <div class="mx-auto max-w-7xl space-y-6">
    <header class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.16em] text-aurora-cyan">Classificação financeira</p>
        <h1 class="mt-2 text-2xl font-extrabold text-white sm:text-3xl">Categorias</h1>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Categorias com cor, ícone e tipo para sustentar filtros e gráficos.
        </p>
      </div>
      <Button @click="mockCreate">
        <template #icon>
          <Plus class="h-4 w-4" aria-hidden="true" />
        </template>
        Nova categoria
      </Button>
    </header>

    <div v-if="successMessage" class="rounded-lg border border-aurora-green/25 bg-aurora-green/10 px-3 py-2 text-sm text-aurora-green">
      {{ successMessage }}
    </div>

    <EmptyState v-if="!categories.length" title="Nenhuma categoria cadastrada" description="Cadastre categorias para classificar receitas e despesas." />

    <section v-else class="grid gap-4 lg:grid-cols-2">
      <article class="panel p-4">
        <div class="mb-5">
          <h2 class="text-base font-bold text-white">Receitas</h2>
          <p class="mt-1 text-sm text-slate-500">Entradas financeiras recorrentes ou variáveis</p>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          <CategoryBadge
            v-for="category in incomeCategories"
            :key="category.id"
            :category="category"
            show-type
          />
        </div>
      </article>

      <article class="panel p-4">
        <div class="mb-5">
          <h2 class="text-base font-bold text-white">Despesas</h2>
          <p class="mt-1 text-sm text-slate-500">Saídas usadas nos filtros e gráficos do dashboard</p>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          <CategoryBadge
            v-for="category in expenseCategories"
            :key="category.id"
            :category="category"
            show-type
          />
        </div>
      </article>
    </section>
  </div>
</template>
