import { z } from 'zod'

const esquemaPoc = z.object({
  VITE_POC_USUARIO: z.string().min(1),
  VITE_POC_SENHA: z.string().min(1),
})

export type CredenciaisPoc = { usuario: string; senha: string }

/**
 * Credenciais fixas da POC. Variáveis `VITE_*` vão para o JavaScript do navegador, então isto não
 * é segurança de verdade: vale só para demonstração com dados fictícios. Sem as duas variáveis, `null`.
 */
export function lerCredenciaisPoc(): CredenciaisPoc | null {
  const lido = esquemaPoc.safeParse(import.meta.env)
  return lido.success ? { usuario: lido.data.VITE_POC_USUARIO, senha: lido.data.VITE_POC_SENHA } : null
}
