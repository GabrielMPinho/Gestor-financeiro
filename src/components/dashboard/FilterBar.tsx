import { SlidersHorizontal } from '@lucide/react'
import { Button } from '../ui/Button'
import { Select, type SelectOption } from '../ui/Select'

type FilterBarProps = {
  account: string
  accountOptions: SelectOption[]
  category: string
  categoryOptions: SelectOption[]
  month: string
  monthOptions: SelectOption[]
  onAccountChange: (value: string) => void
  onApply?: () => void
  onCategoryChange: (value: string) => void
  onMonthChange: (value: string) => void
}

export function FilterBar({
  account,
  accountOptions,
  category,
  categoryOptions,
  month,
  monthOptions,
  onAccountChange,
  onApply,
  onCategoryChange,
  onMonthChange,
}: FilterBarProps) {
  return (
    <section className="panel-subtle p-3">
      <div className="grid gap-3 md:grid-cols-[minmax(150px,0.75fr)_minmax(170px,1fr)_minmax(190px,1fr)_auto] md:items-end">
        <Select label="Mês" value={month} options={monthOptions} onChange={(event) => onMonthChange(event.target.value)} />
        <Select label="Conta" value={account} options={accountOptions} onChange={(event) => onAccountChange(event.target.value)} />
        <Select label="Categoria" value={category} options={categoryOptions} onChange={(event) => onCategoryChange(event.target.value)} />
        <Button variant="secondary" className="h-10" icon={<SlidersHorizontal className="h-4 w-4" />} onClick={onApply}>
          Aplicar
        </Button>
      </div>
    </section>
  )
}
