import { useState } from 'react'
import type { SerieGrafico } from './tipos'

export function useSeriesVisiveis(series: SerieGrafico[]) {
  const [ocultas, setOcultas] = useState<string[]>([])
  const alternar = (id: string) =>
    setOcultas((atuais) => (atuais.includes(id) ? atuais.filter((outro) => outro !== id) : [...atuais, id]))
  return { ocultas, alternar, visiveis: series.filter((serie) => !ocultas.includes(serie.id)) }
}
