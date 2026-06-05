<script setup>
import { X } from '@lucide/vue'
import Button from './Button.vue'

defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  size: {
    type: String,
    default: 'md',
  },
})

const emit = defineEmits(['close'])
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
      <div v-if="open" class="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm sm:items-center">
        <div class="absolute inset-0" aria-hidden="true" @click="emit('close')" />
        <section
          role="dialog"
          aria-modal="true"
          class="panel relative max-h-[92vh] w-full overflow-y-auto p-5"
          :class="size === 'lg' ? 'max-w-3xl' : 'max-w-xl'"
        >
          <header class="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 class="text-lg font-bold text-white">{{ title }}</h2>
              <p v-if="description" class="mt-1 text-sm text-slate-400">{{ description }}</p>
            </div>
            <Button variant="ghost" size="sm" aria-label="Fechar modal" @click="emit('close')">
              <template #icon>
                <X class="h-4 w-4" aria-hidden="true" />
              </template>
            </Button>
          </header>
          <slot />
        </section>
      </div>
    </Transition>
  </Teleport>
</template>
