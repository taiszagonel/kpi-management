import { Cartao } from '@/components/design-system'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function PeriodicidadesRoute() {
  return (
    <>
      <TituloPagina pagina="Periodicidades" />
      <h1 className="text-titulo-pagina">Periodicidades</h1>
      <Cartao className="mt-6">
        <p className="text-corpo text-muted-foreground">Nenhum registro disponível ainda.</p>
      </Cartao>
    </>
  )
}
