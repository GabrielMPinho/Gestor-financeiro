import { Bell, LogOut, Menu, Search } from '@lucide/react'
import type { User } from '../../types'
import { Button } from '../ui/Button'

type AppHeaderProps = {
  user: User
  onLogout: () => void
  onMenu: () => void
}

export function AppHeader({ onLogout, onMenu, user }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/[0.08] bg-obsidian-950/95 backdrop-blur">
      <div className="flex min-h-16 items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Button className="lg:hidden" variant="ghost" size="sm" aria-label="Abrir menu" icon={<Menu className="h-5 w-5" />} onClick={onMenu} />
          <div className="hidden h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 text-slate-500 sm:flex">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="text-sm">Buscar transações, contas ou categorias</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button variant="ghost" size="sm" aria-label="Notificações" icon={<Bell className="h-4 w-4" />} />
          <div className="flex items-center gap-3 rounded-lg border border-white/[0.08] bg-white/[0.025] p-1.5 pr-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-xs font-extrabold text-obsidian-950">
              {user.initials}
            </span>
            <span className="hidden sm:block">
              <span className="block text-sm font-bold text-white">{user.name}</span>
              <span className="block text-xs text-slate-500">{user.role}</span>
            </span>
          </div>
          <Button variant="ghost" size="sm" aria-label="Sair" icon={<LogOut className="h-4 w-4" />} onClick={onLogout} />
        </div>
      </div>
    </header>
  )
}
