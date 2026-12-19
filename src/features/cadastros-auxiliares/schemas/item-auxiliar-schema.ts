import { z } from 'zod'

export function criarItemAuxiliarSchema(rotuloCampo: string) {
  return z.object({ texto: z.string().trim().min(1, `${rotuloCampo} é obrigatório`) })
}

export type ItemAuxiliarFormulario = z.infer<ReturnType<typeof criarItemAuxiliarSchema>>
