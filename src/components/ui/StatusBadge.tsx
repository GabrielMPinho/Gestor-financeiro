import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type StatusTone = 'neutral' | 'success' | 'danger' | 'warning' | 'info' | 'investment'

type StatusBadgeProps = {
  children: ReactNode
  tone?: StatusTone
  className?: string
}

const toneClasses: Record<StatusTone, string> = {
  neutral: 'border-slate-300/15 bg-slate-300/[0.08] text-slate-300',
  success: 'border-emerald-300/20 bg-emerald-300/[0.10] text-emerald-300',
  danger: 'border-rose-300/20 bg-rose-300/[0.10] text-rose-300',
  warning: 'border-amber-300/20 bg-amber-300/[0.10] text-amber-300',
  info: 'border-sky-300/20 bg-sky-300/[0.10] text-sky-300',
  investment: 'border-violet-300/20 bg-violet-300/[0.10] text-violet-300',
}

export function StatusBadge({ children, className, tone = 'neutral' }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center rounded-md border px-2 py-1 text-xs font-semibold leading-none',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
