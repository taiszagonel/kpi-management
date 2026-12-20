import { IconeAlta, IconeQueda } from '@/components/icons'
import type { Kpi } from '../types/kpi'
import { cn } from '@/lib/utils'
import { ehMenorMelhor } from '../utils/polaridade'

const COR_STATUS = { Ativo: 'bg-sucesso', 'Stand-by': 'bg-alerta', Inativo: 'bg-neutro' }

/** Polaridade, status e periodicidade numa linha discreta, com o texto sempre ao lado do sinal. */
export function SinaisKpi({ kpi, className }: { kpi: Kpi; className?: string }) {
  const Seta = ehMenorMelhor(kpi.polaridade) ? IconeQueda : IconeAlta
  return (
    <ul className={cn('text-nota text-muted-foreground flex flex-wrap gap-x-6 gap-y-2', className)}>
      <li className="flex items-center gap-1.5"><Seta aria-hidden className="size-3.5!" />{kpi.polaridade}</li>
      <li className="flex items-center gap-2"><span aria-hidden className={cn('size-2 rounded-full', COR_STATUS[kpi.status])} />{kpi.status}</li>
      <li>Medição {kpi.periodicidade.toLowerCase()}</li>
    </ul>
  )
}
