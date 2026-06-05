import type { ReactNode } from 'react'
import { Inbox } from '@lucide/react'

type EmptyStateProps = {
  children?: ReactNode
  description?: string
  title?: string
}

export function EmptyState({
  children,
  description = 'Ajuste os filtros ou cadastre um novo item para começar.',
  title = 'Nenhum dado encontrado',
}: EmptyStateProps) {
  return (
    <div className="panel-subtle flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-bold text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">{description}</p>
      {children}
    </div>
  )
}
