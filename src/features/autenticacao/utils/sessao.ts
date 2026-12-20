import { lerCredenciaisPoc } from '@/config/env'

const CHAVE_SESSAO = 'fi-kpi:sessao'
const SESSAO_ATIVA = 'ativa'

export function estaAutenticado(): boolean {
  try {
    return localStorage.getItem(CHAVE_SESSAO) === SESSAO_ATIVA
  } catch {
    return false
  }
}

/** Grava só o indicador de sessão; a senha nunca é guardada. */
export function iniciarSessao() {
  try {
    localStorage.setItem(CHAVE_SESSAO, SESSAO_ATIVA)
  } catch {
    // Sem armazenamento, o login não se mantém.
  }
}

export function sair() {
  try {
    localStorage.removeItem(CHAVE_SESSAO)
  } catch {
    // Sem armazenamento, não há sessão a encerrar.
  }
}

/** Confere as credenciais e, se corretas, abre a sessão. */
export function entrar(usuario: string, senha: string): boolean {
  const esperadas = lerCredenciaisPoc()
  const corretas = esperadas !== null && usuario === esperadas.usuario && senha === esperadas.senha
  if (corretas) iniciarSessao()
  return corretas
}
