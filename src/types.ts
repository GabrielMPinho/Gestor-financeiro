export type TransactionType = 'income' | 'expense'
export type MovementType = 'aplicacao' | 'resgate' | 'rendimento' | 'ajuste'

export type User = {
  name: string
  email: string
  role: string
  initials: string
}

export type Account = {
  id: string
  name: string
  type: string
  institution: string
  balance: number
  monthFlow: number
  color: string
  icon: string
}

export type Category = {
  id: string
  name: string
  type: TransactionType
  color: string
  icon: string
}

export type Transaction = {
  id: number
  description: string
  type: TransactionType
  categoryId: string
  accountId: string
  amount: number
  date: string
  fixed: boolean
  paid: boolean
  note: string
}

export type Investment = {
  id: string
  name: string
  accountId: string
  type: string
  initialValue: number
  currentValue: number
  yieldAmount: number
  yieldPercent: number
  liquidity: string
  color: string
  series: number[]
}

export type InvestmentMovement = {
  id: number
  investmentId: string
  type: MovementType
  amount: number
  date: string
  note: string
}

export type MonthlyPerformance = {
  key: string
  month: string
  income: number
  expense: number
  previousDelta: number
}

export type CategoryExpense = {
  categoryId: string
  name: string
  value: number
  previousDelta: number
}

export type CompositionItem = {
  key: 'fixed' | 'variable'
  name: string
  value: number
  previousDelta: number
}

export type TimeSeriesPoint = {
  month: string
  value: number
}

export type DetailModel = {
  key?: string
  label: string
  title: string
  description?: string
  total: number
  count: number
  previousDelta: number
  largestTransaction?: Transaction | null
  largestAmount?: number
  transactions: Transaction[]
}
