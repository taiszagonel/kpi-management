import type { PropsVarianteEvolucao } from '../types/evolucao'
import { atingiuMeta, formatarVariacao, variacaoRecente } from '../utils/resumo-evolucao'
import { GraficoTendencia } from './grafico-tendencia'
import { StatusMeta } from './status-meta'

function Destaque({ pontos, meta, menorMelhor, formatarValor }: PropsVarianteEvolucao) {
  const ultimo = pontos[pontos.length - 1]
  const variacao = variacaoRecente(pontos)
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-nota text-muted-foreground">{`Realizado em ${ultimo.rotulo}`}</p>
        <p className="text-indicador tabular-nums">{formatarValor(ultimo.realizado)}</p>
        <p className="text-nota text-muted-foreground mt-1 tabular-nums">
          {variacao === null ? 'Primeiro período com ajuste' : (
            <><strong className="text-foreground font-semibold">{formatarVariacao(variacao)}</strong>{` em relação a ${pontos[pontos.length - 2].rotulo}`}</>
          )}
        </p>
      </div>
      <div className="text-right">
        <StatusMeta atingiu={atingiuMeta(ultimo.realizado, { meta, menorMelhor })} menorMelhor={menorMelhor} />
        <p className="text-nota text-muted-foreground tabular-nums">{`Meta ${formatarValor(meta)}`}</p>
      </div>
    </div>
  )
}

/** Alternativa A: o período mais recente em destaque e a tendência em linha suave. */
export function VarianteTendencia(props: PropsVarianteEvolucao) {
  return (
    <>
      <Destaque {...props} />
      <GraficoTendencia {...props} />
    </>
  )
}
