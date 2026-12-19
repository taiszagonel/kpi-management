import { corDaSerie } from './cor-serie'
import type { SerieGrafico } from './tipos'

type PropsLegendaSeries = {
  series: SerieGrafico[]
  ocultas: string[]
  aoAlternar: (id: string) => void
}

export function LegendaSeries({ series, ocultas, aoAlternar }: PropsLegendaSeries) {
  return (
    <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-2">
      {series.map((serie, indice) => (
        <li key={serie.id}>
          <label className="text-corpo flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              className="foco-anel size-4 cursor-pointer"
              style={{ accentColor: corDaSerie(indice) }}
              checked={!ocultas.includes(serie.id)}
              onChange={() => aoAlternar(serie.id)}
            />
            {serie.nome}
          </label>
        </li>
      ))}
    </ul>
  )
}
