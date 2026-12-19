import { Cartao } from '@/components/design-system'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function UnidadesRoute() {
  return (
    <>
      <TituloPagina pagina="Unidades" />
      <h1 className="text-titulo-pagina">Unidades</h1>
      <Cartao className="mt-6">
        <p className="text-corpo text-muted-foreground">Nenhum registro disponível ainda.</p>
      </Cartao>
    </>
  )
}
