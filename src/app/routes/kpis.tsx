import { Cartao } from '@/components/design-system'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function KpisRoute() {
  return (
    <>
      <TituloPagina pagina="KPIs" />
      <h1 className="text-titulo-pagina">KPIs</h1>
      <Cartao className="mt-6">
        <p className="text-corpo text-muted-foreground">Nenhum registro disponível ainda.</p>
      </Cartao>
    </>
  )
}
