import { z } from 'zod'
import { CONSOLIDACOES, PERIODICIDADES, POLARIDADES, STATUS_KPI } from '../types/kpi'
import { PESO_TOTAL, arredondarPeso, lerTextoPeso } from '../utils/pesos'

const obrigatorio = (rotulo: string) => z.string().trim().min(1, `${rotulo} é obrigatório`)
const paraNumero = (texto: string) => Number(texto.replace(',', '.'))
const numero = (texto: string) => Number.isFinite(paraNumero(texto))
const pesoValido = (texto: string) => texto === '' || lerTextoPeso(texto) !== null

export const VALORES_INICIAIS_KPI = {
  codigo: '', nome: '', descricao: '', categoria: '', objetivo: '',
  unidade: '', polaridade: undefined, consolidacao: undefined, periodicidade: undefined, meta: '', peso: '', defasagem: '',
  responsavel: '', vigencia: '', status: 'Ativo' as (typeof STATUS_KPI)[number], relacionados: [] as string[],
}

/** `somaOutros`: soma dos pesos dos outros KPIs que contam na meta final. */
export function criarKpiSchema(codigosExistentes: readonly string[], somaOutros = 0) {
  const existentes = codigosExistentes.map((codigo) => codigo.toLowerCase())
  return z.object({
    codigo: obrigatorio('Código').refine((codigo) => !existentes.includes(codigo.toLowerCase()), 'Código já cadastrado'),
    nome: obrigatorio('Nome'),
    descricao: obrigatorio('Descrição'),
    categoria: obrigatorio('Categoria'),
    objetivo: obrigatorio('Objetivo estratégico'),
    unidade: obrigatorio('Unidade de medida'),
    polaridade: z.enum(POLARIDADES, 'Polaridade é obrigatória'),
    consolidacao: z.enum(CONSOLIDACOES, 'Método de consolidação é obrigatório'),
    periodicidade: z.enum(PERIODICIDADES, 'Periodicidade é obrigatória'),
    meta: z.string().trim().refine((texto) => texto === '' || numero(texto), 'Meta deve ser um número'),
    peso: z.string().trim().refine(pesoValido, 'Peso deve estar entre 0 e 100'),
    defasagem: z.string().trim().regex(/^\d*$/, 'Defasagem deve ser um número inteiro de meses'),
    responsavel: obrigatorio('Responsável pela apuração'),
    vigencia: obrigatorio('Início da vigência'),
    status: z.enum(STATUS_KPI),
    relacionados: z.array(z.string()),
  }).superRefine((valores, contexto) => {
    const disponivel = arredondarPeso(PESO_TOTAL - somaOutros)
    const conta = valores.status === 'Ativo' && valores.meta !== '' && valores.peso !== '' && pesoValido(valores.peso) && paraNumero(valores.peso) !== 0
    if (conta && paraNumero(valores.peso) > disponivel) {
      contexto.addIssue({ code: 'custom', path: ['peso'], message: `A soma dos pesos passa de 100%. Disponível: ${disponivel.toLocaleString('pt-BR')}%` })
    }
  })
}

export type KpiFormulario = z.infer<ReturnType<typeof criarKpiSchema>>
