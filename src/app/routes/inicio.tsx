import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function InicioRoute() {
  return (
    <>
      <TituloPagina pagina="Início" />
      <h1 className="text-titulo-pagina">Início</h1>
      <p className="text-corpo text-muted-foreground mt-2">Nenhum indicador disponível ainda.</p>
    </>
  )
}
