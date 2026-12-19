import { TituloPagina } from '@/components/layouts/titulo-pagina'
import { PaginaDesignSystem } from '@/features/design-system'

export function DesignSystemRoute() {
  return (
    <>
      <TituloPagina pagina="Design system" />
      <PaginaDesignSystem />
    </>
  )
}
