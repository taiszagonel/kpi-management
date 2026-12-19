import { Link } from 'react-router'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'
import { paths } from '@/config/paths'

export function NaoEncontradaRoute() {
  return (
    <ConteudoPagina>
      <TituloPagina pagina="Página não encontrada" />
      <h1 className="text-titulo-pagina">Página não encontrada</h1>
      <Link to={paths.inicio} className="foco-anel text-corpo text-foreground mt-2 inline-block underline">
        Voltar ao início
      </Link>
    </ConteudoPagina>
  )
}
