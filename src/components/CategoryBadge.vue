<script setup>
import {
  BriefcaseBusiness,
  Car,
  GraduationCap,
  HeartPulse,
  Home,
  Laptop,
  Sparkles,
  Tag,
  Utensils,
} from '@lucide/vue'

defineProps({
  category: {
    type: Object,
    required: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
  showType: {
    type: Boolean,
    default: false,
  },
})

const icons = {
  BriefcaseBusiness,
  Car,
  GraduationCap,
  HeartPulse,
  Home,
  Laptop,
  Sparkles,
  Utensils,
}
</script>

<template>
  <span
    class="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-white/[0.055] font-semibold text-white"
    :class="compact ? 'px-2 py-1 text-xs' : 'px-3 py-2 text-sm'"
  >
    <span
      class="flex items-center justify-center rounded-md"
      :class="compact ? 'h-6 w-6' : 'h-8 w-8'"
      :style="{ color: category.color, backgroundColor: `${category.color}18` }"
    >
      <component :is="icons[category.icon] || Tag" :class="compact ? 'h-3.5 w-3.5' : 'h-4 w-4'" aria-hidden="true" />
    </span>
    <span class="truncate">{{ category.name }}</span>
    <span v-if="showType" class="hidden text-xs text-slate-500 sm:inline">
      {{ category.type === 'income' ? 'Receita' : 'Despesa' }}
    </span>
  </span>
</template>
