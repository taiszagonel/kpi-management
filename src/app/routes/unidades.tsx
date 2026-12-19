import { Cartao } from '@/components/design-system'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function UnidadesRoute() {
  return (
    <>
      <TituloPagina pagina="Unidades" />
      <CabecalhoPagina
        secao="Cadastros"
        titulo="Unidades"
        descricao="Unidades de medida usadas para registrar e exibir os KPIs."
      />
      <ConteudoPagina sobreposto>
        <Cartao>
          <p className="text-corpo text-muted-foreground">Nenhum registro disponível ainda.</p>
        </Cartao>
      </ConteudoPagina>
    </>
  )
}
