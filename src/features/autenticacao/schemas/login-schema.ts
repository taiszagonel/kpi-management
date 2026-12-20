import { z } from 'zod'

export const loginSchema = z.object({
  usuario: z.string().trim().min(1, 'O campo Usuário é obrigatório'),
  senha: z.string().min(1, 'O campo Senha é obrigatório'),
})

export type DadosLogin = z.infer<typeof loginSchema>
