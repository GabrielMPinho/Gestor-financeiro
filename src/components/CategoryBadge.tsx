import type { ElementType } from 'react'
import {
  BriefcaseBusiness,
  Car,
  GraduationCap,
  HeartPulse,
  Home,
  Laptop,
  Sparkles,
  Tag,
  Utensils,
} from '@lucide/react'
import type { Category } from '../types'

const icons: Record<string, ElementType> = {
  BriefcaseBusiness,
  Car,
  GraduationCap,
  HeartPulse,
  Home,
  Laptop,
  Sparkles,
  Utensils,
}

type CategoryBadgeProps = {
  category?: Category
  compact?: boolean
  showType?: boolean
}

export function CategoryBadge({ category, compact = false, showType = false }: CategoryBadgeProps) {
  if (!category) return null

  const Icon = icons[category.icon] || Tag

  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] font-semibold text-white ${
        compact ? 'px-2 py-1 text-xs' : 'px-3 py-2 text-sm'
      }`}
    >
      <span
        className={`flex items-center justify-center rounded-md ${compact ? 'h-6 w-6' : 'h-8 w-8'}`}
        style={{ color: category.color, backgroundColor: `${category.color}18` }}
      >
        <Icon className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
      </span>
      <span className="truncate">{category.name}</span>
      {showType ? <span className="hidden text-xs text-slate-500 sm:inline">{category.type === 'income' ? 'Receita' : 'Despesa'}</span> : null}
    </span>
  )
}
