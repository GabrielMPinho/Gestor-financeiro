import { FormEvent, useMemo, useState } from 'react'
import type { EChartsOption } from 'echarts'
import { Plus } from 'lucide-react'
import { accounts, chartData, investmentMovements, investments } from '../data/mockData'
import type { InvestmentMovement, MovementType } from '../types'
import { formatCurrency, formatDate } from '../utils/formatters'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { InteractiveChartCard } from '../components/dashboard/InteractiveChartCard'
import { InvestmentCard } from '../components/InvestmentCard'
import { Modal } from '../components/ui/Modal'
import { Select } from '../components/ui/Select'

const movementTypeOptions: Array<{ value: MovementType; label: string }> = [
  { value: 'aplicacao', label: 'Aplicação' },
  { value: 'resgate', label: 'Resgate' },
  { value: 'rendimento', label: 'Rendimento' },
  { value: 'ajuste', label: 'Ajuste' },
]

export function InvestmentsView() {
  const [modalOpen, setModalOpen] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [movements, setMovements] = useState<InvestmentMovement[]>(investmentMovements)
  const [investmentId, setInvestmentId] = useState(investments[0]?.id || '')
  const [type, setType] = useState<MovementType>('aplicacao')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [note, setNote] = useState('')

  const totalInvested = useMemo(() => investments.reduce((total, investment) => total + investment.currentValue, 0), [])
  const totalYield = useMemo(() => investments.reduce((total, investment) => total + investment.yieldAmount, 0), [])
  const accountMap = useMemo(() => Object.fromEntries(accounts.map((account) => [account.id, account])), [])

  const investmentOption = useMemo<EChartsOption>(
    () => ({
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(15, 23, 42, 0.96)',
        borderColor: 'rgba(255,255,255,0.12)',
        textStyle: { color: '#e5e7eb' },
        valueFormatter: (value) => formatCurrency(Number(value)),
      },
      grid: { top: 28, right: 18, bottom: 28, left: 56 },
      xAxis: {
        type: 'category',
        data: chartData.investmentEvolution.map((item) => item.month),
        axisLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.18)' } },
        axisTick: { show: false },
        axisLabel: { color: '#94a3b8' },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: '#94a3b8', formatter: (value: number) => `${value / 1000}k` },
        splitLine: { lineStyle: { color: 'rgba(148, 163, 184, 0.12)' } },
      },
      series: [
        {
          name: 'Investimentos',
          type: 'line',
          smooth: true,
          symbolSize: 7,
          lineStyle: { color: '#86efac', width: 3 },
          itemStyle: { color: '#86efac' },
          areaStyle: { color: 'rgba(134, 239, 172, 0.12)' },
          data: chartData.investmentEvolution.map((item) => item.value),
        },
      ],
    }),
    [],
  )

  function addMovement(event: FormEvent) {
    event.preventDefault()
    setMovements((current) => [
      {
        id: Date.now(),
        investmentId,
        type,
        amount: Number(amount),
        date,
        note,
      },
      ...current,
    ])
    setModalOpen(false)
    setSuccessMessage('Movimentação adicionada localmente.')
    setAmount('')
    setNote('')
    window.setTimeout(() => setSuccessMessage(''), 2600)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Carteira investida</p>
          <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">Investimentos</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Caixinhas, reservas e renda fixa com evolução visual mockada.
          </p>
        </div>
        <Button icon={<Plus className="h-4 w-4" aria-hidden="true" />} onClick={() => setModalOpen(true)}>
          Nova movimentação
        </Button>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="panel p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Valor investido</p>
          <p className="mt-3 font-mono text-2xl font-semibold text-white">{formatCurrency(totalInvested)}</p>
        </div>
        <div className="panel p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Rendimento</p>
          <p className="mt-3 font-mono text-2xl font-semibold text-emerald-300">{formatCurrency(totalYield)}</p>
        </div>
        <div className="panel p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Produtos</p>
          <p className="mt-3 font-mono text-2xl font-semibold text-white">{investments.length}</p>
        </div>
      </section>

      {successMessage ? <div className="rounded-lg border border-emerald-300/25 bg-emerald-300/10 px-3 py-2 text-sm text-emerald-300">{successMessage}</div> : null}

      <InteractiveChartCard title="Evolução dos investimentos" subtitle="Série consolidada da carteira" option={investmentOption} height="330px" />

      <section className="grid gap-4 lg:grid-cols-3">
        {investments.map((investment) => (
          <InvestmentCard key={investment.id} investment={investment} account={accountMap[investment.accountId]} />
        ))}
      </section>

      <section className="panel p-4">
        <div className="mb-4">
          <h2 className="text-base font-bold text-white">Movimentações recentes</h2>
          <p className="mt-1 text-sm text-slate-500">Aplicação, resgate, rendimento e ajuste</p>
        </div>
        <div className="space-y-3">
          {movements.map((movement) => (
            <article
              key={movement.id}
              className="flex flex-col gap-3 rounded-lg border border-white/10 bg-white/[0.025] p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-bold text-white">
                  {movementTypeOptions.find((option) => option.value === movement.type)?.label}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {investments.find((investment) => investment.id === movement.investmentId)?.name} • {formatDate(movement.date)}
                </p>
              </div>
              <p className="font-mono text-sm font-semibold text-slate-200">{formatCurrency(movement.amount)}</p>
            </article>
          ))}
        </div>
      </section>

      <Modal
        open={modalOpen}
        title="Nova movimentação"
        description="Movimento visual mockado para validar o fluxo de investimentos."
        onClose={() => setModalOpen(false)}
      >
        <form className="space-y-4" onSubmit={addMovement}>
          <Select
            label="Investimento"
            value={investmentId}
            options={investments.map((investment) => ({ value: investment.id, label: investment.name }))}
            onChange={(event) => setInvestmentId(event.target.value)}
          />
          <Select
            label="Tipo"
            value={type}
            options={movementTypeOptions}
            onChange={(event) => setType(event.target.value as MovementType)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Valor" value={amount} type="number" placeholder="0,00" required onChange={(event) => setAmount(event.target.value)} />
            <Input label="Data" value={date} type="date" required onChange={(event) => setDate(event.target.value)} />
          </div>
          <Input label="Observação" value={note} placeholder="Detalhes opcionais" onChange={(event) => setNote(event.target.value)} />
          <footer className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Adicionar</Button>
          </footer>
        </form>
      </Modal>
    </div>
  )
}
