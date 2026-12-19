import { useId } from 'react'
import { limparId } from './estilo-grafico'
import { DesenhoArea } from './desenho-area'
import { GraficoVazio } from './grafico-vazio'
import { LegendaSeries } from './legenda-series'
import { TabelaEquivalente } from './tabela-equivalente'
import type { Formatador, SerieGrafico } from './tipos'
import { useSeriesVisiveis } from './use-series-visiveis'

type PropsGraficoArea = {
  titulo: string
  categorias: string[]
  series: SerieGrafico[]
  formatarValor: Formatador
  mensagemVazia: string
}

export function GraficoArea({ titulo, categorias, series, formatarValor, mensagemVazia }: PropsGraficoArea) {
  const prefixo = limparId(useId())
  const { ocultas, alternar, visiveis } = useSeriesVisiveis(series)
  if (categorias.length === 0 || series.length === 0) return <GraficoVazio mensagem={mensagemVazia} />
  const linhas = categorias.map((categoria, i) => ({
    rotulo: categoria,
    valores: visiveis.map((serie) => formatarValor(serie.valores[i])),
  }))
  return (
    <figure aria-label={titulo}>
      <LegendaSeries series={series} ocultas={ocultas} aoAlternar={alternar} />
      <DesenhoArea prefixo={prefixo} categorias={categorias} series={series} visiveis={visiveis}
        formatarValor={formatarValor} />
      <TabelaEquivalente titulo={titulo} colunas={['Período', ...visiveis.map((s) => s.nome)]} linhas={linhas} />
    </figure>
  )
}
