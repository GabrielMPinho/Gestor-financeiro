export type CashFlowPoint = {
  date: string
  label: string
  income: number
  expense: number
  projectedBalance: number
}

export type UpcomingBill = {
  id: string
  title: string
  category: string
  account: string
  amount: number
  dueDate: string
  status: 'overdue' | 'today' | 'next7' | 'next15' | 'next30'
}

export type CreditCardSnapshot = {
  id: string
  name: string
  invoiceAmount: number
  limitUsed: number
  limitTotal: number
  dueDate: string
  installmentsFuture: number
}

export type DebtSnapshot = {
  id: string
  title: string
  remainingAmount: number
  monthlyPayment: number
  installmentsLeft: number
  nextDueDate: string
}

export type FinancialGoal = {
  id: string
  title: string
  currentValue: number
  targetValue: number
  deadline: string
}

export type FinancialInsight = {
  id: string
  title: string
  description: string
  tone: 'success' | 'warning' | 'danger' | 'info'
}

export const cashFlowProjection: CashFlowPoint[] = [
  { date: '2026-06-20', label: '20/06', income: 0, expense: 320, projectedBalance: 40880 },
  { date: '2026-06-23', label: '23/06', income: 0, expense: 480, projectedBalance: 40400 },
  { date: '2026-06-26', label: '26/06', income: 1800, expense: 1290, projectedBalance: 40910 },
  { date: '2026-06-30', label: '30/06', income: 0, expense: 760, projectedBalance: 40150 },
  { date: '2026-07-05', label: '05/07', income: 9200, expense: 3150, projectedBalance: 46200 },
]

export const upcomingBills: UpcomingBill[] = [
  {
    id: 'energy',
    title: 'Energia elétrica',
    category: 'Moradia',
    account: 'Inter',
    amount: 320.5,
    dueDate: '2026-06-20',
    status: 'next7',
  },
  {
    id: 'credit-card',
    title: 'Fatura Nubank',
    category: 'Cartão de crédito',
    account: 'Nubank',
    amount: 1280,
    dueDate: '2026-06-24',
    status: 'next7',
  },
  {
    id: 'internet',
    title: 'Internet residencial',
    category: 'Assinaturas',
    account: 'Nubank',
    amount: 129.9,
    dueDate: '2026-06-27',
    status: 'next15',
  },
  {
    id: 'school',
    title: 'Curso de especialização',
    category: 'Educação',
    account: 'Inter',
    amount: 620,
    dueDate: '2026-07-03',
    status: 'next30',
  },
]

export const creditCards: CreditCardSnapshot[] = [
  {
    id: 'nubank-card',
    name: 'Nubank Platinum',
    invoiceAmount: 3420.8,
    limitUsed: 3420.8,
    limitTotal: 8500,
    dueDate: '2026-06-24',
    installmentsFuture: 2840,
  },
  {
    id: 'inter-card',
    name: 'Inter Gold',
    invoiceAmount: 760.4,
    limitUsed: 1120.4,
    limitTotal: 5200,
    dueDate: '2026-06-28',
    installmentsFuture: 940,
  },
]

export const debts: DebtSnapshot[] = [
  {
    id: 'car-loan',
    title: 'Financiamento do carro',
    remainingAmount: 18400,
    monthlyPayment: 720,
    installmentsLeft: 24,
    nextDueDate: '2026-06-30',
  },
  {
    id: 'phone-installments',
    title: 'Parcelamento celular',
    remainingAmount: 2100,
    monthlyPayment: 350,
    installmentsLeft: 6,
    nextDueDate: '2026-07-05',
  },
]

export const emergencyReserve = {
  currentValue: 15900.25,
  averageMonthlyCost: 7098,
  recommendedMonths: 6,
}

export const financialGoals: FinancialGoal[] = [
  {
    id: 'reserve',
    title: 'Reserva de emergência',
    currentValue: 15900.25,
    targetValue: 42588,
    deadline: '2026-12-31',
  },
  {
    id: 'travel',
    title: 'Viagem de férias',
    currentValue: 6800,
    targetValue: 12000,
    deadline: '2027-01-15',
  },
  {
    id: 'debt-free',
    title: 'Quitar parcelamentos',
    currentValue: 6400,
    targetValue: 20500,
    deadline: '2027-06-30',
  },
]

export const financialInsights: FinancialInsight[] = [
  {
    id: 'positive-month',
    title: 'Seu mês está positivo',
    description: 'O resultado atual está acima do gasto fixo previsto para a próxima semana.',
    tone: 'success',
  },
  {
    id: 'next-bills',
    title: 'Atenção às contas dos próximos 7 dias',
    description: 'Há R$ 1.600,50 com vencimento próximo.',
    tone: 'warning',
  },
  {
    id: 'card-usage',
    title: 'Cartão com uso moderado',
    description: 'A fatura atual compromete cerca de 29% da renda do mês.',
    tone: 'info',
  },
  {
    id: 'reserve-health',
    title: 'Reserva abaixo do ideal',
    description: 'A reserva cobre pouco mais de 2 meses; a meta recomendada é 6 meses.',
    tone: 'warning',
  },
]
