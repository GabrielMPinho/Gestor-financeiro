import type { ElementType } from 'react'
import {
  BadgeDollarSign,
  Boxes,
  ChartNoAxesCombined,
  FolderKanban,
  Landmark,
  ReceiptText,
  X,
} from '@lucide/react'
import { NavLink } from 'react-router-dom'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

type SidebarProps = {
  open: boolean
  onClose: () => void
}

type NavItem = {
  name: string
  to: string
  icon: ElementType
}

const navigation: NavItem[] = [
  { name: 'Dashboard', to: '/dashboard', icon: ChartNoAxesCombined },
  { name: 'Transações', to: '/transactions', icon: ReceiptText },
  { name: 'Contas', to: '/accounts', icon: Landmark },
  { name: 'Categorias', to: '/categories', icon: FolderKanban },
  { name: 'Investimentos', to: '/investments', icon: Boxes },
]

export function Sidebar({ onClose, open }: SidebarProps) {
  return (
    <>
      {open ? <div className="fixed inset-0 z-30 bg-black/55 backdrop-blur-sm lg:hidden" aria-hidden="true" onClick={onClose} /> : null}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-[284px] flex-col border-r border-white/[0.08] bg-obsidian-950 px-4 py-5 transition-transform duration-200 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="mb-8 flex items-center justify-between gap-3">
          <NavLink to="/dashboard" className="flex items-center gap-3" onClick={onClose}>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-100">
              <BadgeDollarSign className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-extrabold uppercase tracking-[0.16em] text-white">Gestor</span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Financeiro</span>
            </span>
          </NavLink>
          <Button className="lg:hidden" variant="ghost" size="sm" aria-label="Fechar menu" icon={<X className="h-4 w-4" />} onClick={onClose} />
        </div>

        <nav className="space-y-1" aria-label="Navegação principal">
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'focus-ring flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-slate-400 transition hover:bg-white/[0.055] hover:text-white',
                    isActive && 'bg-white/[0.075] text-white shadow-insetline',
                  )
                }
                onClick={onClose}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.name}
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-auto rounded-lg border border-white/[0.08] bg-white/[0.025] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Modo mock</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Dados locais prontos para serem trocados por API quando o backend existir.
          </p>
        </div>
      </aside>
    </>
  )
}
