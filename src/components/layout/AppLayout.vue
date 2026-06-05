<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { user } from '../../data/mockData'
import Sidebar from './Sidebar.vue'
import AppHeader from './AppHeader.vue'

const router = useRouter()
const sidebarOpen = ref(false)

function logout() {
  localStorage.removeItem('gestor-financeiro-auth')
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-obsidian-950">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div class="lg:pl-[284px]">
      <AppHeader :user="user" @menu="sidebarOpen = true" @logout="logout" />
      <main class="px-4 py-6 sm:px-6 lg:py-8">
        <RouterView />
      </main>
    </div>
  </div>
</template>
