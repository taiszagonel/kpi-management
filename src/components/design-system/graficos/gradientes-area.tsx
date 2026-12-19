import { corDaSerie } from './cor-serie'
import type { SerieGrafico } from './tipos'

export function Gradientes({ prefixo, series }: { prefixo: string; series: SerieGrafico[] }) {
  return (
    <defs>
      {series.map((serie, indice) => (
        <linearGradient key={serie.id} id={`${prefixo}${serie.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={corDaSerie(indice)} stopOpacity={0.25} />
          <stop offset="100%" stopColor={corDaSerie(indice)} stopOpacity={0} />
        </linearGradient>
      ))}
    </defs>
  )
}
