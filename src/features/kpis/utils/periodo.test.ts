import { describe, expect, it } from 'vitest'
import { dentroDoPeriodo, periodoDe, periodosPorAno } from './periodo'

describe('periodoDe', () => {
  it('CA-01: o período é o mês, trimestre, semestre ou ano de calendário da competência', () => {
    expect(periodoDe('Mensal', '2026-12')).toEqual({ inicio: '2026-12', fim: '2026-12', rotulo: '12/2026' })
    expect(periodoDe('Trimestral', '2026-11')).toEqual({ inicio: '2026-10', fim: '2026-12', rotulo: '4º tri/2026' })
    expect(periodoDe('Trimestral', '2026-01')).toEqual({ inicio: '2026-01', fim: '2026-03', rotulo: '1º tri/2026' })
    expect(periodoDe('Semestral', '2026-07')).toEqual({ inicio: '2026-07', fim: '2026-12', rotulo: '2º sem/2026' })
    expect(periodoDe('Anual', '2026-05')).toEqual({ inicio: '2026-01', fim: '2026-12', rotulo: '2026' })
  })

  it('CA-01: dentroDoPeriodo inclui as duas pontas e exclui os meses vizinhos', () => {
    const periodo = periodoDe('Trimestral', '2026-11')

    expect(['2026-09', '2026-10', '2026-12', '2027-01'].map((competencia) => dentroDoPeriodo(periodo, competencia)))
      .toEqual([false, true, true, false])
  })
})

describe('periodosPorAno', () => {
  it('CA-01: quantos períodos da periodicidade cabem no ano', () => {
    expect(['Mensal', 'Trimestral', 'Semestral', 'Anual'].map((periodicidade) => periodosPorAno(periodicidade as never))).toEqual([12, 4, 2, 1])
  })
})
