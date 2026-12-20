import type { PropsVarianteEvolucao } from '../types/evolucao'
import { atingimento, atingiuMeta } from '../utils/resumo-evolucao'
import { StatusMeta } from './status-meta'

type PropsTooltip = PropsVarianteEvolucao & { active?: boolean; label?: unknown }

const PERCENTUAL = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })

/** Cartão flutuante comum às três alternativas: período, realizado, meta e atingimento. */
export function TooltipEvolucao({ active, label, pontos, meta, menorMelhor, formatarValor }: PropsTooltip) {
  const ponto = pontos.find(({ rotulo }) => rotulo === label)
  if (!active || !ponto) return null
  const polaridade = { meta, menorMelhor }
  return (
    <div className="bg-popover text-popover-foreground border-border rounded-controle min-w-44 border px-3 py-2.5 shadow-elevada">
      <p className="text-nota text-muted-foreground">{ponto.rotulo}</p>
      <p className="text-titulo-cartao tabular-nums">{formatarValor(ponto.realizado)}</p>
      <p className="text-nota text-muted-foreground mb-1.5 tabular-nums">
        {`Meta ${formatarValor(meta)} · ${PERCENTUAL.format(atingimento(ponto.realizado, polaridade))}% da meta`}
      </p>
      <StatusMeta atingiu={atingiuMeta(ponto.realizado, polaridade)} menorMelhor={menorMelhor} />
    </div>
  )
}
