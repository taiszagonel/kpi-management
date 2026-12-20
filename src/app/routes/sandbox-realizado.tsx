import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'
import { PaginaRealizadoCompetencia } from '@/features/sandbox'

export function SandboxRealizadoRoute() {
  return (
    <ConteudoPagina>
      <TituloPagina pagina="Realizado por competência" />
      <PaginaRealizadoCompetencia />
    </ConteudoPagina>
  )
}
