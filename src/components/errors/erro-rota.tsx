import { Botao } from '@/components/design-system'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function ErroRota() {
  return (
    <main role="alert" className="mx-auto max-w-6xl px-6 py-8">
      <TituloPagina pagina="Erro" />
      <h1 className="text-titulo-pagina">Algo deu errado</h1>
      <p className="text-corpo text-muted-foreground my-4">Não foi possível abrir esta página.</p>
      <Botao onClick={() => window.location.reload()}>Tentar novamente</Botao>
    </main>
  )
}
