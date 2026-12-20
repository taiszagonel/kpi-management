import type { Formatador } from '@/components/design-system/graficos/tipos'
import type { ValorCompetencia } from '../utils/competencia'
import { compararComAnterior, formatarMesAbreviado, resumirSaldos } from '../utils/resumo-competencia'

type PropsPainel = { saldos: ValorCompetencia[]; indice: number; formatarValor: Formatador; menorMelhor?: boolean }

/** Em cor neutra: se subir é bom ou ruim depende da polaridade do KPI. */
function Diferenca({ saldos, indice, formatarValor }: PropsPainel) {
  const comparacao = compararComAnterior(saldos, indice)
  if (!comparacao) return <p className="text-nota text-muted-foreground">Primeira competência com ajuste</p>
  const { diferenca, anterior } = comparacao
  return (
    <p className="text-nota text-muted-foreground">
      <strong className="text-foreground font-semibold">{`${diferenca < 0 ? '−' : '+'}${formatarValor(Math.abs(diferenca))}`}</strong>
      {` em relação a ${formatarMesAbreviado(anterior)}`}
    </p>
  )
}

function Numero({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div>
      <dt className="text-nota text-muted-foreground">{rotulo}</dt>
      <dd className="text-titulo-cartao">{valor}</dd>
    </div>
  )
}

/** Primeiro o mês escolhido, depois os números do período inteiro, que não mudam com a escolha. */
export function PainelCompetencia({ saldos, indice, formatarValor, menorMelhor = false }: PropsPainel) {
  const { competencia, valor } = saldos[indice]
  const { total, media, maior, menor } = resumirSaldos(saldos)
  const destaque = menorMelhor ? { rotulo: 'Menor valor', ...menor } : { rotulo: 'Maior valor', ...maior }
  return (
    <div className="space-y-4 lg:w-64 lg:shrink-0 lg:border-l lg:pl-6">
      <div aria-live="polite">
        <p className="text-rotulo">{formatarMesAbreviado(competencia)}</p>
        <p className="text-indicador">{formatarValor(valor)}</p>
        <Diferenca saldos={saldos} indice={indice} formatarValor={formatarValor} />
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
        {!menorMelhor && <Numero rotulo="Total do período" valor={formatarValor(total)} />}
        <Numero rotulo="Média por competência" valor={formatarValor(media)} />
        <Numero rotulo={`${destaque.rotulo}, ${formatarMesAbreviado(destaque.competencia)}`} valor={formatarValor(destaque.valor)} />
      </dl>
    </div>
  )
}
