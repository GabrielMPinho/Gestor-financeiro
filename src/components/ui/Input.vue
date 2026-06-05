<script setup>
import { computed } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  modelValue: {
    type: [String, Number],
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: {
    type: String,
    default: '',
  },
  autocomplete: {
    type: String,
    default: '',
  },
  error: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const inputId = computed(() => props.id || `input-${props.label.toLowerCase().replace(/\s+/g, '-')}`)
</script>

<template>
  <label class="block">
    <span v-if="label" class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
      {{ label }}
    </span>
    <span class="relative block">
      <span v-if="$slots.icon" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
        <slot name="icon" />
      </span>
      <input
        :id="inputId"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :autocomplete="autocomplete || undefined"
        v-bind="$attrs"
        class="focus-ring h-11 w-full rounded-lg border border-white/10 bg-obsidian-900/80 px-3 text-sm text-white outline-none transition placeholder:text-slate-600"
        :class="[$slots.icon ? 'pl-10' : '', error ? 'border-aurora-rose/60' : 'hover:border-white/20']"
        @input="emit('update:modelValue', $event.target.value)"
      />
    </span>
    <span v-if="error" class="mt-2 block text-xs font-medium text-aurora-rose">{{ error }}</span>
  </label>
</template>
