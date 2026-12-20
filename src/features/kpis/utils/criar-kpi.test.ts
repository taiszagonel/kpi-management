import { expect, it } from 'vitest'
import { VALORES_INICIAIS_KPI } from '../schemas/kpi-schema'
import { criarKpi } from './criar-kpi'

const valores = { ...VALORES_INICIAIS_KPI, polaridade: 'Quanto mais, melhor' as const, codigo: ' F-20 ', meta: '12,5', realizado: '10,5' }

it('converte meta e defasagem para número e fixa a versão "1"', () => {
  const kpi = criarKpi({ ...valores, defasagem: '2' })

  expect(kpi).toMatchObject({ codigo: 'F-20', meta: 12.5, realizado: 10.5, defasagem: 2, versao: '1' })
})

it('deixa a defasagem indefinida quando em branco', () => {
  expect(criarKpi({ ...valores, defasagem: '' }).defasagem).toBeUndefined()
})
