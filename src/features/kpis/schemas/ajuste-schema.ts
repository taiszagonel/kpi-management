import { z } from 'zod'

export const converterQuantidade = (texto: string) => Number(texto.trim().replace(',', '.'))

const numeroValido = (texto: string) => Number.isFinite(converterQuantidade(texto))

/** Com `aceitaZero` (quanto menos, melhor), 0 é um valor válido; sem ele, o valor é maior que zero. */
export function criarAjusteSchema(aceitaZero: boolean) {
  const limite = aceitaZero ? 'maior ou igual a zero' : 'maior que zero'
  const dentroDoLimite = (texto: string) => numeroValido(texto) && (aceitaZero ? converterQuantidade(texto) >= 0 : converterQuantidade(texto) > 0)
  return z.object({
    quantidade: z.string().trim().min(1, 'Realizado do mês é obrigatório').refine(dentroDoLimite, `Realizado do mês deve ser um número ${limite}`),
    competencia: z.string().min(1, 'Competência é obrigatória'),
  })
}

export const ajusteSchema = criarAjusteSchema(false)

export type AjusteFormulario = z.infer<typeof ajusteSchema>
