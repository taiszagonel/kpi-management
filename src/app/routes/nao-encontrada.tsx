import { Link } from 'react-router'
import { TituloPagina } from '@/components/layouts/titulo-pagina'
import { paths } from '@/config/paths'

export function NaoEncontradaRoute() {
  return (
    <>
      <TituloPagina pagina="Página não encontrada" />
      <h1 className="text-titulo-pagina">Página não encontrada</h1>
      <Link to={paths.inicio} className="foco-anel text-corpo text-foreground mt-2 inline-block underline">
        Voltar ao início
      </Link>
    </>
  )
}
