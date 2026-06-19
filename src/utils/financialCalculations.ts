import type { Transaction } from '../types'

export type FinancialStatus = 'positive' | 'neutral' | 'attention' | 'critical'

export function sumTransactions(items: Transaction[]) {
  return items.reduce((total, transaction) => total + transaction.amount, 0)
}

export function calculateMonthlyResult(income: number, expense: number) {
  return income - expense
}

export function calculateCommitmentPercentage(fixedExpenses: number, monthlyIncome: number) {
  if (!monthlyIncome) return 0
  return (fixedExpenses / monthlyIncome) * 100
}

export function calculateEmergencyMonths(reserveValue: number, averageMonthlyCost: number) {
  if (!averageMonthlyCost) return 0
  return reserveValue / averageMonthlyCost
}

export function calculateGoalProgress(currentValue: number, targetValue: number) {
  if (!targetValue) return 0
  return Math.min((currentValue / targetValue) * 100, 100)
}

export function calculateVariation(currentValue: number, previousValue: number) {
  if (!previousValue) return 0
  return ((currentValue - previousValue) / previousValue) * 100
}

export function classifyCommitmentStatus(percentage: number): FinancialStatus {
  if (percentage > 90) return 'critical'
  if (percentage > 70) return 'attention'
  if (percentage > 50) return 'neutral'
  return 'positive'
}

export function classifyReserveStatus(months: number): FinancialStatus {
  if (months < 1) return 'critical'
  if (months < 3) return 'attention'
  if (months < 6) return 'positive'
  return 'positive'
}

export function calculateProjectedBalance(
  openingBalance: number,
  entries: Array<{ income: number; expense: number }>,
) {
  let runningBalance = openingBalance

  return entries.map((entry) => {
    runningBalance += entry.income - entry.expense
    return runningBalance
  })
}
