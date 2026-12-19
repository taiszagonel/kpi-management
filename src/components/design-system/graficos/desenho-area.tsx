import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { corDaSerie } from './cor-serie'
import { CLASSE_EIXOS, ESTILO_TOOLTIP, formatarNoTooltip } from './estilo-grafico'
import { Gradientes } from './gradientes-area'
import { prefereMovimentoReduzido } from './movimento-reduzido'
import type { Formatador, SerieGrafico } from './tipos'

type PropsDesenhoArea = {
  prefixo: string
  categorias: string[]
  series: SerieGrafico[]
  visiveis: SerieGrafico[]
  formatarValor: Formatador
}

function montarDados(categorias: string[], series: SerieGrafico[]) {
  return categorias.map((categoria, indice) => ({
    categoria,
    ...Object.fromEntries(series.map((serie) => [serie.id, serie.valores[indice]])),
  }))
}

export function DesenhoArea({ prefixo, categorias, series, visiveis, formatarValor }: PropsDesenhoArea) {
  return (
    <div aria-hidden="true" className={`h-56 ${CLASSE_EIXOS}`}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={montarDados(categorias, visiveis)} accessibilityLayer={false}>
          <Gradientes prefixo={prefixo} series={series} />
          <CartesianGrid vertical={false} />
          <XAxis dataKey="categoria" tickLine={false} axisLine={false} interval="preserveStartEnd" />
          <Tooltip contentStyle={ESTILO_TOOLTIP} formatter={formatarNoTooltip(formatarValor)} />
          {visiveis.map((serie) => (
            <Area key={serie.id} dataKey={serie.id} name={serie.nome} type="stepAfter" strokeWidth={2}
              stroke={corDaSerie(series.indexOf(serie))} fill={`url(#${prefixo}${serie.id})`}
              isAnimationActive={!prefereMovimentoReduzido()} />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
