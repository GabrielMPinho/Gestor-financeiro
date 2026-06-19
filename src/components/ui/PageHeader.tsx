import type { ReactNode } from 'react'

type PageHeaderProps = {
  action?: ReactNode
  description: string
  eyebrow?: string
  title: string
}

export function PageHeader({ action, description, eyebrow, title }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{eyebrow}</p> : null}
        <h1 className={eyebrow ? 'mt-2 text-2xl font-extrabold text-white sm:text-3xl' : 'text-2xl font-extrabold text-white sm:text-3xl'}>
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  )
}
