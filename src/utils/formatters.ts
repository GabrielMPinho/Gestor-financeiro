const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

const percentageFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

const shortDateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
})

export function formatCurrency(value: number) {
  return currencyFormatter.format(Number(value || 0))
}

export function formatPercentage(value: number) {
  return `${percentageFormatter.format(Number(value || 0))}%`
}

export function formatSignedPercentage(value: number) {
  const normalizedValue = Number(value || 0)
  return `${normalizedValue > 0 ? '+' : ''}${formatPercentage(normalizedValue)}`
}

export function formatDate(value: string) {
  if (!value) return '-'
  return dateFormatter.format(new Date(`${value}T00:00:00`))
}

export function getMonthLabel(value: string) {
  if (!value) return 'Todos'
  const [year, month] = value.split('-')

  return new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(
    new Date(Number(year), Number(month) - 1, 1),
  )
}
