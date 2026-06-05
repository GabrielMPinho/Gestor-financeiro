<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  modelValue: {
    type: [String, Number, Boolean],
    default: '',
  },
  options: {
    type: Array,
    default: () => [],
  },
  id: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const selectId = computed(() => props.id || `select-${props.label.toLowerCase().replace(/\s+/g, '-')}`)
</script>

<template>
  <label class="block">
    <span v-if="label" class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
      {{ label }}
    </span>
    <select
      :id="selectId"
      :value="modelValue"
      class="focus-ring h-10 w-full rounded-lg border border-white/[0.08] bg-obsidian-900/70 px-3 text-sm text-white outline-none transition hover:border-white/15"
      @change="emit('update:modelValue', $event.target.value)"
    >
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        class="bg-obsidian-900 text-white"
      >
        {{ option.label }}
      </option>
    </select>
  </label>
</template>
