import type { KpiFormulario } from '../schemas/kpi-schema'
import type { Kpi } from '../types/kpi'

const paraNumero = (texto: string) => Number(texto.replace(',', '.'))

/** Converte os valores do formulário (textos) para os campos tipados do KPI, sem `id` nem `versao`. */
export function converterFormulario(valores: KpiFormulario): Omit<Kpi, 'id' | 'versao'> {
  const { meta, realizado, defasagem, ...demais } = valores
  return {
    ...demais,
    codigo: valores.codigo.trim(),
    meta: paraNumero(meta),
    realizado: paraNumero(realizado),
    defasagem: defasagem === '' ? undefined : Number(defasagem),
  }
}

export const criarKpi = (valores: KpiFormulario): Kpi => ({ ...converterFormulario(valores), id: crypto.randomUUID(), versao: '1' })
