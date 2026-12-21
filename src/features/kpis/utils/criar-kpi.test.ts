import { expect, it } from 'vitest'
import { VALORES_INICIAIS_KPI } from '../schemas/kpi-schema'
import { criarKpi } from './criar-kpi'

const valores = { ...VALORES_INICIAIS_KPI, polaridade: 'Quanto mais, melhor' as const, consolidacao: 'Soma' as const, periodicidade: 'Mensal' as const, codigo: ' F-20 ', meta: '12,5' }

it('converte meta e defasagem para número e fixa a versão "1"', () => {
  const kpi = criarKpi({ ...valores, defasagem: '2' })

  expect(kpi).toMatchObject({ codigo: 'F-20', meta: 12.5, defasagem: 2, versao: '1' })
})

it('deixa a defasagem indefinida quando em branco', () => {
  expect(criarKpi({ ...valores, defasagem: '' }).defasagem).toBeUndefined()
})

it('CA-01.01: cria o KPI sem meta quando o campo está vazio', () => {
  expect(criarKpi({ ...valores, meta: '' }).meta).toBeUndefined()
})

it('CA-02.01: converte o peso para número e o peso vazio em 0', () => {
  expect(criarKpi({ ...valores, peso: '12,5' }).peso).toBe(12.5)
  expect(criarKpi({ ...valores, peso: '' }).peso).toBe(0)
})
