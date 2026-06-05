import { FormEvent, useState } from 'react'
import { LockKeyhole, Mail, ShieldCheck } from '@lucide/react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function LoginView() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('gabriel@gestorfinanceiro.dev')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function submit(event: FormEvent) {
    event.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Preencha email e senha para simular a entrada.')
      return
    }

    setLoading(true)
    window.setTimeout(() => {
      localStorage.setItem('gestor-financeiro-auth', 'true')
      navigate('/dashboard')
    }, 450)
  }

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="order-2 hidden lg:block">
          <div className="panel relative overflow-hidden p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Visão consolidada</p>
            <h1 className="mt-4 max-w-lg text-4xl font-extrabold leading-tight text-white">Gestor Financeiro</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-400">
              Painel pessoal para acompanhar saldo, gastos, contas e investimentos com leitura rápida e visual limpo.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-500">Saldo</p>
                <p className="mt-3 font-mono text-xl font-semibold text-white">R$ 36,7k</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-500">Economia</p>
                <p className="mt-3 font-mono text-xl font-semibold text-emerald-300">R$ 4,5k</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-500">Rendimento</p>
                <p className="mt-3 font-mono text-xl font-semibold text-slate-200">+9,1%</p>
              </div>
            </div>

            <div className="mt-8 h-40 rounded-lg border border-white/10 bg-white/[0.025] p-4">
              <div className="flex h-full items-end gap-3">
                {[36, 52, 45, 64, 58, 78].map((height, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-t"
                    style={{ height: `${height}%`, backgroundColor: index % 2 ? '#86efac' : '#93c5fd', opacity: 0.55 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-md">
          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-100">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Acesso mockado</p>
            <h2 className="mt-3 text-3xl font-extrabold text-white">Entrar no Gestor Financeiro</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Esta primeira versão usa autenticação visual simulada e dados locais.
            </p>
          </div>

          <form className="panel space-y-4 p-5" onSubmit={submit}>
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="voce@email.com"
              value={email}
              icon={<Mail className="h-4 w-4" aria-hidden="true" />}
              onChange={(event) => setEmail(event.target.value)}
            />
            <Input
              label="Senha"
              type="password"
              autoComplete="current-password"
              placeholder="Digite qualquer senha"
              value={password}
              icon={<LockKeyhole className="h-4 w-4" aria-hidden="true" />}
              onChange={(event) => setPassword(event.target.value)}
            />

            {error ? <div className="rounded-lg border border-rose-300/25 bg-rose-300/10 px-3 py-2 text-sm text-rose-300">{error}</div> : null}

            <Button type="submit" loading={loading} full>
              Entrar
            </Button>
          </form>
        </section>
      </div>
    </main>
  )
}
