import { TituloPagina } from '@/components/layouts/titulo-pagina'
import { PaginaLogin } from '@/features/autenticacao'

// Tela cheia, fora do AppShell: não usa ConteudoPagina.
export function LoginRoute() {
  return (
    <>
      <TituloPagina pagina="Login" />
      <PaginaLogin />
    </>
  )
}
