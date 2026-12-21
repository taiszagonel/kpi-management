import type { PropsTendencia } from '../types/tendencia'
import { atingiuMeta, formatarVariacao, variacaoRecente } from '../utils/resumo-evolucao'
import { StatusMeta } from './status-meta'

/** Em cor neutra: se subir é bom ou ruim depende da polaridade do KPI. */
function Variacao({ pontos }: { pontos: PropsTendencia['pontos'] }) {
  const variacao = variacaoRecente(pontos)
  if (!variacao) return <p className="text-nota text-muted-foreground mt-1">Primeiro período com ajuste</p>
  return (
    <p className="text-nota text-muted-foreground mt-1 tabular-nums">
      <strong className="text-foreground font-semibold">{formatarVariacao(variacao.percentual)}</strong>
      {` em relação a ${variacao.anterior}`}
    </p>
  )
}

/** O período mais recente em número grande, com a variação sobre o anterior e a situação diante da meta. */
export function DestaqueEvolucao({ pontos, meta, menorMelhor, formatarExato }: PropsTendencia) {
  const ultimo = pontos[pontos.length - 1]
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="text-nota text-muted-foreground">{`Realizado em ${ultimo.rotulo}`}</p>
        <p className="text-indicador tabular-nums">{formatarExato(ultimo.realizado)}</p>
        <Variacao pontos={pontos} />
      </div>
      {meta !== undefined && (
        <div className="text-right">
          <StatusMeta atingiu={atingiuMeta(ultimo.realizado, meta, menorMelhor)} menorMelhor={menorMelhor} />
          <p className="text-nota text-muted-foreground tabular-nums">{`Meta ${formatarExato(meta)}`}</p>
        </div>
      )}
    </div>
  )
}
