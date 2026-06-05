import type { SelectHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

export type SelectOption = {
  value: string
  label: string
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string
  options: SelectOption[]
}

export function Select({ className, id, label, options, ...props }: SelectProps) {
  const selectId = id || (label ? `select-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined)

  return (
    <label className="block">
      {label ? (
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
          {label}
        </span>
      ) : null}
      <select
        id={selectId}
        className={cn(
          'focus-ring h-10 w-full rounded-lg border border-white/[0.08] bg-obsidian-900/70 px-3 text-sm text-white outline-none transition hover:border-white/15',
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-obsidian-900 text-white">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
