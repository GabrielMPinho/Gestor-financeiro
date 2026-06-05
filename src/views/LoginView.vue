<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { LockKeyhole, Mail, ShieldCheck } from '@lucide/vue'
import Button from '../components/ui/Button.vue'
import Input from '../components/ui/Input.vue'

const router = useRouter()
const email = ref('gabriel@gestorfinanceiro.dev')
const password = ref('')
const error = ref('')
const loading = ref(false)

function submit() {
  error.value = ''

  if (!email.value || !password.value) {
    error.value = 'Preencha email e senha para simular a entrada.'
    return
  }

  loading.value = true
  window.setTimeout(() => {
    localStorage.setItem('gestor-financeiro-auth', 'true')
    router.push('/dashboard')
  }, 450)
}
</script>

<template>
  <main class="min-h-screen bg-grid bg-[length:28px_28px] px-4 py-6 sm:px-6">
    <div class="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <section class="order-2 hidden lg:block">
        <div class="panel relative overflow-hidden p-6">
          <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aurora-cyan/70 to-transparent" />
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-aurora-cyan">Visão consolidada</p>
          <h1 class="mt-4 max-w-lg text-4xl font-extrabold leading-tight text-white">
            Gestor Financeiro
          </h1>
          <p class="mt-4 max-w-xl text-base leading-7 text-slate-400">
            Painel pessoal para acompanhar saldo, gastos, contas e investimentos com leitura rápida e visual limpo.
          </p>

          <div class="mt-8 grid gap-4 sm:grid-cols-3">
            <div class="rounded-lg border border-white/10 bg-white/[0.045] p-4">
              <p class="text-xs text-slate-500">Saldo</p>
              <p class="mt-3 font-mono text-xl font-semibold text-white">R$ 36,7k</p>
            </div>
            <div class="rounded-lg border border-white/10 bg-white/[0.045] p-4">
              <p class="text-xs text-slate-500">Economia</p>
              <p class="mt-3 font-mono text-xl font-semibold text-aurora-green">R$ 4,5k</p>
            </div>
            <div class="rounded-lg border border-white/10 bg-white/[0.045] p-4">
              <p class="text-xs text-slate-500">Rendimento</p>
              <p class="mt-3 font-mono text-xl font-semibold text-aurora-cyan">+9,1%</p>
            </div>
          </div>

          <div class="mt-8 h-40 rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(85,240,212,0.12),rgba(122,167,255,0.06),rgba(255,255,255,0.03))] p-4">
            <div class="flex h-full items-end gap-3">
              <span class="h-[36%] flex-1 rounded-t bg-aurora-blue/50" />
              <span class="h-[52%] flex-1 rounded-t bg-aurora-cyan/70" />
              <span class="h-[45%] flex-1 rounded-t bg-aurora-blue/50" />
              <span class="h-[64%] flex-1 rounded-t bg-aurora-cyan/70" />
              <span class="h-[58%] flex-1 rounded-t bg-aurora-blue/50" />
              <span class="h-[78%] flex-1 rounded-t bg-aurora-cyan/70" />
            </div>
          </div>
        </div>
      </section>

      <section class="mx-auto w-full max-w-md">
        <div class="mb-8">
          <div class="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-aurora-cyan/30 bg-aurora-cyan/12 text-aurora-cyan">
            <ShieldCheck class="h-6 w-6" aria-hidden="true" />
          </div>
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-aurora-cyan">Acesso mockado</p>
          <h2 class="mt-3 text-3xl font-extrabold text-white">Entrar no Gestor Financeiro</h2>
          <p class="mt-3 text-sm leading-6 text-slate-400">
            Esta primeira versão usa autenticação visual simulada e dados locais.
          </p>
        </div>

        <form class="panel space-y-4 p-5" @submit.prevent="submit">
          <Input v-model="email" label="Email" type="email" autocomplete="email" placeholder="voce@email.com">
            <template #icon>
              <Mail class="h-4 w-4" aria-hidden="true" />
            </template>
          </Input>
          <Input v-model="password" label="Senha" type="password" autocomplete="current-password" placeholder="Digite qualquer senha">
            <template #icon>
              <LockKeyhole class="h-4 w-4" aria-hidden="true" />
            </template>
          </Input>

          <div v-if="error" class="rounded-lg border border-aurora-rose/25 bg-aurora-rose/10 px-3 py-2 text-sm text-aurora-rose">
            {{ error }}
          </div>

          <Button type="submit" :loading="loading" full>Entrar</Button>
        </form>
      </section>
    </div>
  </main>
</template>
