import { ShieldCheck } from 'lucide-react'
import { cn } from '../../utils/cn'
import { calculateEmergencyMonths } from '../../utils/financialCalculations'
import { formatCurrency, formatPercentage } from '../../utils/formatters'
import { SectionCard } from '../ui/SectionCard'
import { StatusBadge } from '../ui/StatusBadge'

type EmergencyReserveCardProps = {
  averageMonthlyCost: number
  currentValue: number
  recommendedMonths: number
}

export function EmergencyReserveCard({ averageMonthlyCost, currentValue, recommendedMonths }: EmergencyReserveCardProps) {
  const coveredMonths = calculateEmergencyMonths(currentValue, averageMonthlyCost)
  const targetValue = averageMonthlyCost * recommendedMonths
  const progress = targetValue ? Math.min((currentValue / targetValue) * 100, 100) : 0
  const status =
    coveredMonths < 1
      ? { label: 'Crítico', tone: 'danger' as const, color: 'bg-rose-300' }
      : coveredMonths < 3
        ? { label: 'Atenção', tone: 'warning' as const, color: 'bg-amber-300' }
        : coveredMonths < 6
          ? { label: 'Bom', tone: 'success' as const, color: 'bg-emerald-300' }
          : { label: 'Excelente', tone: 'success' as const, color: 'bg-emerald-300' }

  return (
    <SectionCard
      title="Reserva de emergência"
      description="Quanto tempo sua reserva cobre no custo atual."
      action={
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-emerald-300">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-2xl font-semibold text-white">{formatCurrency(currentValue)}</p>
            <p className="mt-1 text-sm text-slate-500">Cobre {coveredMonths.toFixed(1).replace('.', ',')} meses</p>
          </div>
          <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3 text-xs text-slate-500">
            <span>Progresso até {recommendedMonths} meses</span>
            <span>{formatPercentage(progress)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
            <span className={cn('block h-full rounded-full', status.color)} style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="panel-subtle p-3">
            <p className="text-xs text-slate-500">Custo médio mensal</p>
            <p className="mt-2 font-mono text-sm font-semibold text-white">{formatCurrency(averageMonthlyCost)}</p>
          </div>
          <div className="panel-subtle p-3">
            <p className="text-xs text-slate-500">Meta recomendada</p>
            <p className="mt-2 font-mono text-sm font-semibold text-white">{formatCurrency(targetValue)}</p>
          </div>
        </div>
      </div>
    </SectionCard>
  )
}
