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

const mensagens = (valores: object, codigos: string[] = [], somaOutros = 0) => {
  const resultado = criarKpiSchema(codigos, somaOutros).safeParse(valores)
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

  it('CA-02.01: aceita peso de 0 a 100 com decimais', () => {
    ;['', '0', '12,5', '100', '33.3'].forEach((peso) => expect(mensagens({ ...validos, peso })).toEqual([]))
  })

  it('CA-02.01: recusa peso fora de 0 a 100', () => {
    ;['-1', '100,1', 'abc'].forEach((peso) => expect(mensagens({ ...validos, peso })).toEqual(['peso: Peso deve estar entre 0 e 100']))
  })

  it('CA-02.03: recusa peso que leva a soma acima de 100%', () => {
    expect(mensagens({ ...validos, peso: '15' }, [], 90)).toEqual(['peso: A soma dos pesos passa de 100%. Disponível: 10%'])
    expect(mensagens({ ...validos, peso: '10' }, [], 90)).toEqual([])
    expect(mensagens({ ...validos, peso: '15' }, [], 89.5)).toEqual(['peso: A soma dos pesos passa de 100%. Disponível: 10,5%'])
  })

  it('CA-02.04: a soma não bloqueia o KPI que não conta (inativo, stand-by ou sem meta)', () => {
    ;[{ status: 'Inativo' }, { status: 'Stand-by' }, { meta: '' }].forEach((parcial) =>
      expect(mensagens({ ...validos, peso: '50', ...parcial }, [], 90)).toEqual([]))
  })

  it('exige os campos obrigatórios', () => {
    expect(mensagens(VALORES_INICIAIS_KPI)).toHaveLength(11)
  })
})
