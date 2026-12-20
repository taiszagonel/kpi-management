import { z } from 'zod'
import { POLARIDADES, STATUS_KPI } from '../types/kpi'

const obrigatorio = (rotulo: string) => z.string().trim().min(1, `${rotulo} é obrigatório`)
const numero = (texto: string) => Number.isFinite(Number(texto.replace(',', '.')))

export const VALORES_INICIAIS_KPI = {
  codigo: '', nome: '', descricao: '', categoria: '', objetivo: '',
  unidade: '', polaridade: undefined, consolidacao: '', periodicidade: '', meta: '', realizado: '0', defasagem: '',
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
    consolidacao: obrigatorio('Método de consolidação'),
    periodicidade: obrigatorio('Periodicidade'),
    meta: z.string().trim().min(1, 'Meta é obrigatória').refine(numero, 'Meta deve ser um número'),
    realizado: z.string().trim().min(1, 'Realizado é obrigatório').refine(numero, 'Realizado deve ser um número'),
    defasagem: z.string().trim().regex(/^\d*$/, 'Defasagem deve ser um número inteiro de meses'),
    responsavel: obrigatorio('Responsável pela apuração'),
    vigencia: obrigatorio('Início da vigência'),
    status: z.enum(STATUS_KPI),
    relacionados: z.array(z.string()),
  })
}

export type KpiFormulario = z.infer<ReturnType<typeof criarKpiSchema>>
