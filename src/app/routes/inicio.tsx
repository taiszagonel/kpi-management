import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function InicioRoute() {
  return (
    <>
      <TituloPagina pagina="Dashboard" />
      <h1 className="text-titulo-pagina">Dashboard</h1>
      <p className="text-corpo text-muted-foreground mt-2">Nenhum indicador disponível ainda.</p>
    </>
  )
}
