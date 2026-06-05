<script setup>
import { computed, reactive, watch } from 'vue'
import Button from './ui/Button.vue'
import Input from './ui/Input.vue'
import Select from './ui/Select.vue'

const props = defineProps({
  categories: {
    type: Array,
    default: () => [],
  },
  accounts: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  description: '',
  type: 'expense',
  categoryId: 'food',
  accountId: 'nubank',
  amount: '',
  date: new Date().toISOString().slice(0, 10),
  fixed: false,
  paid: true,
  note: '',
})

const typeOptions = [
  { value: 'expense', label: 'Despesa' },
  { value: 'income', label: 'Receita' },
]

const accountOptions = computed(() =>
  props.accounts.map((account) => ({ value: account.id, label: account.name })),
)

const categoryOptions = computed(() =>
  props.categories
    .filter((category) => category.type === form.type)
    .map((category) => ({ value: category.id, label: category.name })),
)

watch(
  () => form.type,
  (type) => {
    const firstCategory = props.categories.find((category) => category.type === type)
    if (firstCategory) {
      form.categoryId = firstCategory.id
    }
  },
)

function submit() {
  emit('submit', {
    ...form,
    id: Date.now(),
    amount: Number(form.amount),
  })
}
</script>

<template>
  <form class="space-y-4" @submit.prevent="submit">
    <div class="grid gap-4 sm:grid-cols-2">
      <Input v-model="form.description" label="Descrição" placeholder="Ex.: Mercado semanal" required />
      <Input v-model="form.amount" label="Valor" type="number" placeholder="0,00" required />
      <Select v-model="form.type" label="Tipo" :options="typeOptions" />
      <Select v-model="form.categoryId" label="Categoria" :options="categoryOptions" />
      <Select v-model="form.accountId" label="Conta" :options="accountOptions" />
      <Input v-model="form.date" label="Data" type="date" required />
    </div>

    <label class="block">
      <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Observação</span>
      <textarea
        v-model="form.note"
        rows="3"
        class="focus-ring w-full rounded-lg border border-white/10 bg-obsidian-900/80 px-3 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20"
        placeholder="Detalhes opcionais"
      />
    </label>

    <div class="grid gap-3 sm:grid-cols-2">
      <label class="panel-subtle flex cursor-pointer items-center justify-between gap-3 p-3">
        <span>
          <span class="block text-sm font-semibold text-white">Fixo</span>
          <span class="text-xs text-slate-500">Recorrente no mês</span>
        </span>
        <input v-model="form.fixed" type="checkbox" class="h-5 w-5 accent-aurora-cyan" />
      </label>
      <label class="panel-subtle flex cursor-pointer items-center justify-between gap-3 p-3">
        <span>
          <span class="block text-sm font-semibold text-white">Pago</span>
          <span class="text-xs text-slate-500">Movimento confirmado</span>
        </span>
        <input v-model="form.paid" type="checkbox" class="h-5 w-5 accent-aurora-cyan" />
      </label>
    </div>

    <footer class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
      <Button variant="secondary" @click="emit('cancel')">Cancelar</Button>
      <Button type="submit">Adicionar transação</Button>
    </footer>
  </form>
</template>
