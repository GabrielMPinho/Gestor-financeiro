<script setup>
import { Bell, LogOut, Menu, Search } from '@lucide/vue'
import Button from '../ui/Button.vue'

defineProps({
  user: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['menu', 'logout'])
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-white/[0.08] bg-obsidian-950/95 backdrop-blur">
    <div class="flex min-h-16 items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <div class="flex items-center gap-3">
        <Button class="lg:hidden" variant="ghost" size="sm" aria-label="Abrir menu" @click="emit('menu')">
          <template #icon>
            <Menu class="h-5 w-5" aria-hidden="true" />
          </template>
        </Button>
        <div class="hidden h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 text-slate-500 sm:flex">
          <Search class="h-4 w-4" aria-hidden="true" />
          <span class="text-sm">Buscar transações, contas ou categorias</span>
        </div>
      </div>

      <div class="flex items-center gap-2 sm:gap-3">
        <Button variant="ghost" size="sm" aria-label="Notificações">
          <template #icon>
            <Bell class="h-4 w-4" aria-hidden="true" />
          </template>
        </Button>
        <div class="flex items-center gap-3 rounded-lg border border-white/[0.08] bg-white/[0.025] p-1.5 pr-3">
          <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs font-extrabold text-obsidian-950">
            {{ user.initials }}
          </span>
          <span class="hidden sm:block">
            <span class="block text-sm font-bold text-white">{{ user.name }}</span>
            <span class="block text-xs text-slate-500">{{ user.role }}</span>
          </span>
        </div>
        <Button variant="ghost" size="sm" aria-label="Sair" @click="emit('logout')">
          <template #icon>
            <LogOut class="h-4 w-4" aria-hidden="true" />
          </template>
        </Button>
      </div>
    </div>
  </header>
</template>
