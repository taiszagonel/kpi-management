import type { PropsVarianteEvolucao } from '../types/evolucao'
import { resumirEvolucao } from '../utils/resumo-evolucao'
import { GraficoColunasMeta } from './grafico-colunas-meta'
import { LegendaAtingimento } from './legenda-atingimento'
import { NumerosResumo } from './numeros-resumo'

function BarraProgresso({ parte, total }: { parte: number; total: number }) {
  return (
    <div className="bg-muted mt-1.5 h-1.5 max-w-40 overflow-hidden rounded-full">
      <div className="bg-sucesso h-full rounded-full" style={{ width: `${(parte / total) * 100}%` }} />
    </div>
  )
}

/** Alternativa B: cada período como coluna, com a meta como régua e a contagem de acertos. */
export function VarianteColunas(props: PropsVarianteEvolucao) {
  const { pontos, meta, menorMelhor, formatarValor } = props
  const { naMeta } = resumirEvolucao(pontos, { meta, menorMelhor })
  const melhor = pontos.reduce((a, b) => ((menorMelhor ? b.realizado < a.realizado : b.realizado > a.realizado) ? b : a))
  const media = pontos.reduce((soma, { realizado }) => soma + realizado, 0) / pontos.length
  const numeros = [
    { rotulo: 'Períodos na meta', valor: `${naMeta} de ${pontos.length}`, detalhe: <BarraProgresso parte={naMeta} total={pontos.length} /> },
    { rotulo: `Melhor período, ${melhor.rotulo}`, valor: formatarValor(melhor.realizado) },
    { rotulo: 'Média do período', valor: formatarValor(media) },
  ]
  return (
    <>
      <NumerosResumo numeros={numeros} />
      <LegendaAtingimento menorMelhor={menorMelhor} />
      <GraficoColunasMeta {...props} />
    </>
  )
}
