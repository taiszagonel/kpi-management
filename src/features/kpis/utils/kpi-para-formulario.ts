import { type KpiFormulario, criarKpiSchema } from '../schemas/kpi-schema'
import type { Kpi } from '../types/kpi'

const schema = criarKpiSchema([])

/** Mantém só os campos do formulário (descarta `id` e `versao`) e converte número em texto. */
export function kpiParaFormulario(kpi: Kpi): KpiFormulario {
  const { meta, realizado, defasagem } = kpi
  return schema.parse({ ...kpi, meta: String(meta), realizado: String(realizado), defasagem: defasagem === undefined ? '' : String(defasagem) })
}
