import { type KpiFormulario, criarKpiSchema } from '../schemas/kpi-schema'
import type { Kpi } from '../types/kpi'
import { lerPeso } from './pesos'

const schema = criarKpiSchema([])

/** Mantém só os campos do formulário (descarta `id` e `versao`) e converte número em texto. */
export function kpiParaFormulario(kpi: Kpi): KpiFormulario {
  const { meta, defasagem } = kpi
  return schema.parse({ ...kpi, meta: meta === undefined ? '' : String(meta), peso: String(lerPeso(kpi)), defasagem: defasagem === undefined ? '' : String(defasagem) })
}
