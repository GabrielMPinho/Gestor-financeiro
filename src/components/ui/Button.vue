<script setup>
import { computed } from 'vue'
import { Loader2 } from '@lucide/vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
  size: {
    type: String,
    default: 'md',
  },
  type: {
    type: String,
    default: 'button',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  full: {
    type: Boolean,
    default: false,
  },
})

const variantClass = computed(() => {
  const variants = {
    primary:
      'border-slate-100 bg-slate-100 text-obsidian-950 hover:bg-white hover:border-white',
    secondary:
      'border-white/[0.08] bg-white/[0.04] text-slate-200 hover:bg-white/[0.075] hover:border-white/15',
    ghost: 'border-transparent bg-transparent text-slate-400 hover:bg-white/[0.055] hover:text-white',
    danger: 'border-aurora-rose/35 bg-aurora-rose/12 text-aurora-rose hover:bg-aurora-rose/18',
    success: 'border-aurora-green/35 bg-aurora-green/12 text-aurora-green hover:bg-aurora-green/18',
  }

  return variants[props.variant] || variants.primary
})

const sizeClass = computed(() => {
  const sizes = {
    sm: 'h-9 px-3 text-xs',
    md: 'h-11 px-4 text-sm',
    lg: 'h-12 px-5 text-sm',
  }

  return sizes[props.size] || sizes.md
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border font-semibold tracking-normal transition duration-200 disabled:cursor-not-allowed disabled:opacity-50"
    :class="[variantClass, sizeClass, full ? 'w-full' : '']"
  >
    <Loader2 v-if="loading" class="h-4 w-4 animate-spin" aria-hidden="true" />
    <slot name="icon" />
    <slot />
  </button>
</template>
