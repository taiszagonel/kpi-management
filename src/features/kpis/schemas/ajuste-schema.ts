import { z } from 'zod'

export const converterQuantidade = (texto: string) => Number(texto.trim().replace(',', '.'))

const maiorQueZero = (texto: string) => Number.isFinite(converterQuantidade(texto)) && converterQuantidade(texto) > 0

export const ajusteSchema = z.object({
  quantidade: z.string().trim().min(1, 'Realizado do mês é obrigatório').refine(maiorQueZero, 'Realizado do mês deve ser um número maior que zero'),
  competencia: z.string().min(1, 'Competência é obrigatória'),
})

export type AjusteFormulario = z.infer<typeof ajusteSchema>
