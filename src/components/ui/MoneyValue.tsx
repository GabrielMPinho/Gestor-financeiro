import { formatCurrency } from '../../utils/formatters'
import { cn } from '../../utils/cn'

type MoneyTone = 'default' | 'income' | 'expense' | 'warning' | 'investment' | 'muted'
type MoneySize = 'sm' | 'md' | 'lg' | 'xl'

type MoneyValueProps = {
  value: number
  tone?: MoneyTone
  size?: MoneySize
  signed?: boolean
  className?: string
}

const toneClasses: Record<MoneyTone, string> = {
  default: 'text-white',
  income: 'text-emerald-300',
  expense: 'text-rose-300',
  warning: 'text-amber-300',
  investment: 'text-violet-300',
  muted: 'text-slate-300',
}

const sizeClasses: Record<MoneySize, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-xl sm:text-2xl',
  xl: 'text-3xl sm:text-4xl',
}

export function MoneyValue({ className, signed = false, size = 'md', tone = 'default', value }: MoneyValueProps) {
  const prefix = signed && value > 0 ? '+ ' : signed && value < 0 ? '- ' : ''

  return (
    <span className={cn('font-mono font-semibold tabular-nums leading-none tracking-normal', toneClasses[tone], sizeClasses[size], className)}>
      {prefix}
      {formatCurrency(Math.abs(value))}
    </span>
  )
}
