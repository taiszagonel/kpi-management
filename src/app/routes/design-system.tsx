import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'
import { PaginaDesignSystem } from '@/features/design-system'

export function DesignSystemRoute() {
  return (
    <ConteudoPagina>
      <TituloPagina pagina="Design system" />
      <PaginaDesignSystem />
    </ConteudoPagina>
  )
}
