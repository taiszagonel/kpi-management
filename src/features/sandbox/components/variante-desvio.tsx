import type { PropsVarianteEvolucao } from '../types/evolucao'
import { atingimento, resumirEvolucao } from '../utils/resumo-evolucao'
import { GraficoDesvio } from './grafico-desvio'
import { NumerosResumo } from './numeros-resumo'

const PERCENTUAL = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })
const emPercentual = (valor: number) => `${PERCENTUAL.format(valor)}%`
const plural = (quantidade: number) => (quantidade === 1 ? '1 período' : `${quantidade} períodos`)

/** Alternativa C: a distância de cada período até a meta, com a meta como linha zero. */
export function VarianteDesvio(props: PropsVarianteEvolucao) {
  const { pontos, meta, menorMelhor } = props
  const polaridade = { meta, menorMelhor }
  const { atingimentoMedio, sequencia } = resumirEvolucao(pontos, polaridade)
  const ultimo = pontos[pontos.length - 1]
  const numeros = [
    { rotulo: `Atingimento em ${ultimo.rotulo}`, valor: emPercentual(atingimento(ultimo.realizado, polaridade)) },
    { rotulo: 'Atingimento médio', valor: emPercentual(atingimentoMedio) },
    { rotulo: 'Sequência atual na meta', valor: plural(sequencia) },
  ]
  return (
    <>
      <NumerosResumo numeros={numeros} />
      <GraficoDesvio {...props} />
      <p className="text-nota text-muted-foreground mt-3">Acima da linha, melhor que a meta; abaixo, pior. Em "Quanto menos, melhor", o cálculo já vem invertido.</p>
    </>
  )
}
