import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type MetricTone = 'neutral' | 'positive' | 'negative' | 'warning' | 'info' | 'investment'

type MetricCardProps = {
  actionLabel?: string
  className?: string
  icon?: ReactNode
  meta?: ReactNode
  onClick?: () => void
  selected?: boolean
  subtitle?: string
  title: string
  tone?: MetricTone
  value: ReactNode
  variation?: ReactNode
}

const toneClasses: Record<MetricTone, string> = {
  neutral: 'from-slate-300/[0.08] to-white/[0.025]',
  positive: 'from-emerald-300/[0.14] to-white/[0.025]',
  negative: 'from-rose-300/[0.14] to-white/[0.025]',
  warning: 'from-amber-300/[0.14] to-white/[0.025]',
  info: 'from-sky-300/[0.14] to-white/[0.025]',
  investment: 'from-violet-300/[0.14] to-white/[0.025]',
}

const dotClasses: Record<MetricTone, string> = {
  neutral: 'bg-slate-300',
  positive: 'bg-emerald-300',
  negative: 'bg-rose-300',
  warning: 'bg-amber-300',
  info: 'bg-sky-300',
  investment: 'bg-violet-300',
}

export function MetricCard({
  actionLabel,
  className,
  icon,
  meta,
  onClick,
  selected = false,
  subtitle,
  title,
  tone = 'neutral',
  value,
  variation,
}: MetricCardProps) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{title}</p>
          <div className="mt-3">{value}</div>
        </div>
        <span
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300',
            !icon && 'h-2 w-2 rounded-full border-0',
            !icon && dotClasses[tone],
          )}
        >
          {icon}
        </span>
      </div>
      {subtitle || variation || meta ? (
        <div className="mt-5 flex items-center justify-between gap-3 text-xs">
          <span className="min-w-0 truncate text-slate-500">{subtitle}</span>
          <span className="shrink-0 font-semibold text-slate-300">{variation}</span>
        </div>
      ) : null}
      {meta ? <div className="mt-4">{meta}</div> : null}
    </>
  )

  const classes = cn(
    'panel bg-gradient-to-br p-4 text-left transition duration-200',
    toneClasses[tone],
    selected && 'border-white/20 bg-white/[0.06]',
    onClick && 'focus-ring hover:border-white/15 hover:bg-white/[0.055]',
    className,
  )

  if (onClick) {
    return (
      <button type="button" className={classes} aria-label={actionLabel || title} aria-pressed={selected} onClick={onClick}>
        {content}
      </button>
    )
  }

  return <article className={classes}>{content}</article>
}
