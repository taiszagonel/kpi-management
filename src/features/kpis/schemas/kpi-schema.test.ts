import { describe, expect, it } from 'vitest'
import { VALORES_INICIAIS_KPI, criarKpiSchema } from './kpi-schema'

const validos = {
  ...VALORES_INICIAIS_KPI,
  codigo: 'F-10',
  nome: 'Margem',
  descricao: 'Margem bruta',
  categoria: 'Resultado',
  objetivo: 'Crescer',
  unidade: '%',
  polaridade: 'Quanto mais, melhor',
  consolidacao: 'Média',
  periodicidade: 'Mensal',
  meta: '12,5',
  responsavel: 'Ana',
  vigencia: '2026-01-01',
}

const mensagens = (valores: object, codigos: string[] = []) => {
  const resultado = criarKpiSchema(codigos).safeParse(valores)
  return resultado.success ? [] : resultado.error.issues.map((erro) => `${erro.path.join('.')}: ${erro.message}`)
}

describe('criarKpiSchema', () => {
  it('aceita um KPI completo sem defasagem nem relacionados', () => {
    expect(mensagens(validos)).toEqual([])
  })

  it('CA-01: aceita só as duas polaridades', () => {
    expect(mensagens({ ...validos, polaridade: 'Quanto menos, melhor' })).toEqual([])
    expect(mensagens({ ...validos, polaridade: undefined })).toEqual(['polaridade: Polaridade é obrigatória'])
    expect(mensagens({ ...validos, polaridade: 'Outra' })).toHaveLength(1)
  })

  it('CA-01.01: aceita a meta vazia', () => {
    expect(mensagens({ ...validos, meta: '' })).toEqual([])
    expect(mensagens({ ...validos, meta: '  ' })).toEqual([])
  })

  it('CA-01.01: recusa meta não numérica', () => {
    expect(mensagens({ ...validos, meta: 'abc' })).toContain('meta: Meta deve ser um número')
    expect(mensagens({ ...validos, meta: '1.5' })).toEqual([])
  })

  it('CA-06: o KPI não tem realizado e aceita só as periodicidades e os métodos da lista fixa', () => {
    expect(VALORES_INICIAIS_KPI).not.toHaveProperty('realizado')
    expect(mensagens({ ...validos, periodicidade: 'Semanal' })).toContain('periodicidade: Periodicidade é obrigatória')
    expect(mensagens({ ...validos, consolidacao: 'Mediana' })).toContain('consolidacao: Método de consolidação é obrigatório')
    expect(['Mensal', 'Trimestral', 'Semestral', 'Anual'].map((periodicidade) => mensagens({ ...validos, periodicidade }))).toEqual([[], [], [], []])
  })

  it('CA-03: defasagem é opcional e, se preenchida, inteira', () => {
    expect(mensagens({ ...validos, defasagem: '' })).toEqual([])
    expect(mensagens({ ...validos, defasagem: '3' })).toEqual([])
    expect(mensagens({ ...validos, defasagem: '1,5' })).toContain('defasagem: Defasagem deve ser um número inteiro de meses')
  })

  it('CA-05: recusa código já cadastrado, sem diferenciar maiúsculas', () => {
    expect(mensagens({ ...validos, codigo: 'f-01' }, ['F-01'])).toContain('codigo: Código já cadastrado')
  })

  it('exige os campos obrigatórios', () => {
    expect(mensagens(VALORES_INICIAIS_KPI)).toHaveLength(11)
  })
})
