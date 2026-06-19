import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type SectionCardProps = {
  action?: ReactNode
  children: ReactNode
  className?: string
  contentClassName?: string
  description?: string
  title?: string
}

export function SectionCard({ action, children, className, contentClassName, description, title }: SectionCardProps) {
  return (
    <section className={cn('panel p-4 sm:p-5', className)}>
      {title || description || action ? (
        <header className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            {title ? <h2 className="text-base font-bold text-white">{title}</h2> : null}
            {description ? <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-400">{description}</p> : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </header>
      ) : null}
      <div className={contentClassName}>{children}</div>
    </section>
  )
}
