import { describe, expect, it } from 'vitest'
import { nomeArquivoGrafico } from './nome-arquivo-grafico'

describe('nomeArquivoGrafico', () => {
  it('monta kpi-<código>-<gráfico>-AAAA-MM-DD.png sem acentos', () => {
    expect(nomeArquivoGrafico('KPI-001', 'Realizado por competência', new Date(2026, 11, 5))).toBe('kpi-kpi-001-realizado-por-competencia-2026-12-05.png')
  })
})
