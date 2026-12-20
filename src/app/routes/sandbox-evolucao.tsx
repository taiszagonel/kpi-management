import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'
import { PaginaEvolucaoRealizado } from '@/features/sandbox'

export function SandboxEvolucaoRoute() {
  return (
    <ConteudoPagina>
      <TituloPagina pagina="Evolução do realizado" />
      <PaginaEvolucaoRealizado />
    </ConteudoPagina>
  )
}
