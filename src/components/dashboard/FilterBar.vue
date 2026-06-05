<script setup>
import { SlidersHorizontal } from '@lucide/vue'
import Button from '../ui/Button.vue'
import Select from '../ui/Select.vue'

defineProps({
  month: {
    type: String,
    required: true,
  },
  account: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  monthOptions: {
    type: Array,
    default: () => [],
  },
  accountOptions: {
    type: Array,
    default: () => [],
  },
  categoryOptions: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['update:month', 'update:account', 'update:category', 'apply'])
</script>

<template>
  <section class="panel-subtle p-3">
    <div class="grid gap-3 md:grid-cols-[minmax(150px,0.75fr)_minmax(170px,1fr)_minmax(190px,1fr)_auto] md:items-end">
      <Select
        label="Mês"
        :model-value="month"
        :options="monthOptions"
        @update:model-value="emit('update:month', $event)"
      />
      <Select
        label="Conta"
        :model-value="account"
        :options="accountOptions"
        @update:model-value="emit('update:account', $event)"
      />
      <Select
        label="Categoria"
        :model-value="category"
        :options="categoryOptions"
        @update:model-value="emit('update:category', $event)"
      />
      <Button variant="secondary" class="h-10" @click="emit('apply')">
        <template #icon>
          <SlidersHorizontal class="h-4 w-4" aria-hidden="true" />
        </template>
        Aplicar
      </Button>
    </div>
  </section>
</template>
