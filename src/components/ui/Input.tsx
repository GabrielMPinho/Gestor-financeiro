import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
  icon?: ReactNode
}

export function Input({ className, error, icon, id, label, ...props }: InputProps) {
  const inputId = id || (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined)

  return (
    <label className="block">
      {label ? (
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
          {label}
        </span>
      ) : null}
      <span className="relative block">
        {icon ? (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
            {icon}
          </span>
        ) : null}
        <input
          id={inputId}
          className={cn(
            'focus-ring h-11 w-full rounded-lg border border-white/[0.08] bg-obsidian-900/70 px-3 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/15',
            icon && 'pl-10',
            error && 'border-rose-300/60',
            className,
          )}
          {...props}
        />
      </span>
      {error ? <span className="mt-2 block text-xs font-medium text-rose-300">{error}</span> : null}
    </label>
  )
}
