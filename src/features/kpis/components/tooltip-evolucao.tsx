import type { PropsTendencia } from '../types/tendencia'
import { percentualAtingimento } from '../utils/atingimento'
import { formatarPercentual } from '../utils/formatar-kpi'
import { atingiuMeta } from '../utils/resumo-evolucao'
import { StatusMeta } from './status-meta'

type PropsTooltip = PropsTendencia & { active?: boolean; label?: unknown }

/** Cartão flutuante do gráfico: período, realizado, meta, atingimento (sem ele, com meta zero) e situação; sem meta, só o realizado. */
export function TooltipEvolucao({ active, label, pontos, meta, menorMelhor, formatarExato }: PropsTooltip) {
  const ponto = pontos.find(({ rotulo }) => rotulo === label)
  if (!active || !ponto) return null
  const percentual = meta === undefined || meta === 0 ? '' : ` · ${formatarPercentual(percentualAtingimento(ponto.realizado, meta, menorMelhor))} da meta`
  return (
    <div className="bg-popover text-popover-foreground border-border rounded-controle min-w-44 border px-3 py-2.5 shadow-elevada">
      <p className="text-nota text-muted-foreground">{ponto.rotulo}</p>
      <p className="text-titulo-cartao tabular-nums">{formatarExato(ponto.realizado)}</p>
      {meta !== undefined && (
        <>
          <p className="text-nota text-muted-foreground mb-1.5 tabular-nums">{`Meta ${formatarExato(meta)}${percentual}`}</p>
          <StatusMeta atingiu={atingiuMeta(ponto.realizado, meta, menorMelhor)} menorMelhor={menorMelhor} />
        </>
      )}
    </div>
  )
}
