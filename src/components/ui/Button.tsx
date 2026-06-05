import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Loader2 } from '@lucide/react'
import { cn } from '../../utils/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  full?: boolean
  icon?: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border-slate-100 bg-slate-100 text-obsidian-950 hover:border-white hover:bg-white',
  secondary: 'border-white/[0.08] bg-white/[0.04] text-slate-200 hover:border-white/15 hover:bg-white/[0.075]',
  ghost: 'border-transparent bg-transparent text-slate-400 hover:bg-white/[0.055] hover:text-white',
  danger: 'border-rose-300/35 bg-rose-300/10 text-rose-300 hover:bg-rose-300/15',
  success: 'border-emerald-300/35 bg-emerald-300/10 text-emerald-300 hover:bg-emerald-300/15',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-sm',
}

export function Button({
  children,
  className,
  disabled,
  full = false,
  icon,
  loading = false,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        'focus-ring inline-flex items-center justify-center gap-2 rounded-lg border font-semibold tracking-normal transition duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        full && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : icon}
      {children}
    </button>
  )
}
