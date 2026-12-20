import { paths } from '@/config/paths'

/** Só aceita endereços internos do app (evita redirecionar para outro site); senão, o início. */
export function destinoSeguro(valor: string | null): string {
  const interno = valor !== null && valor.startsWith('/') && !valor.startsWith('//') && !valor.includes('\\')
  return interno && !valor.startsWith(paths.login) ? valor : paths.inicio
}
