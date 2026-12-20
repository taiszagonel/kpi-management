import { type LoaderFunctionArgs, redirect } from 'react-router'
import { paths } from '@/config/paths'
import { estaAutenticado } from '@/features/autenticacao'

/** Sem sessão, leva ao login guardando o endereço pedido para voltar a ele depois. */
export function exigirSessao({ request }: LoaderFunctionArgs) {
  if (estaAutenticado()) return null
  const { pathname, search } = new URL(request.url)
  const pedido = pathname + search
  return redirect(pedido === paths.inicio ? paths.login : `${paths.login}?destino=${encodeURIComponent(pedido)}`)
}

/** Quem já entrou não precisa ver o login. */
export function dispensarLogin() {
  return estaAutenticado() ? redirect(paths.inicio) : null
}
