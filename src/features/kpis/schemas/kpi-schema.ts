import { z } from 'zod'
import { CONSOLIDACOES, PERIODICIDADES, POLARIDADES, STATUS_KPI } from '../types/kpi'

const obrigatorio = (rotulo: string) => z.string().trim().min(1, `${rotulo} é obrigatório`)
const numero = (texto: string) => Number.isFinite(Number(texto.replace(',', '.')))

export const VALORES_INICIAIS_KPI = {
  codigo: '', nome: '', descricao: '', categoria: '', objetivo: '',
  unidade: '', polaridade: undefined, consolidacao: undefined, periodicidade: undefined, meta: '', defasagem: '',
  responsavel: '', vigencia: '', status: 'Ativo' as (typeof STATUS_KPI)[number], relacionados: [] as string[],
}

export function criarKpiSchema(codigosExistentes: readonly string[]) {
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
    defasagem: z.string().trim().regex(/^\d*$/, 'Defasagem deve ser um número inteiro de meses'),
    responsavel: obrigatorio('Responsável pela apuração'),
    vigencia: obrigatorio('Início da vigência'),
    status: z.enum(STATUS_KPI),
    relacionados: z.array(z.string()),
  })
}

export type KpiFormulario = z.infer<ReturnType<typeof criarKpiSchema>>
