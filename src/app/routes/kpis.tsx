import { Cartao } from '@/components/design-system'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

export function KpisRoute() {
  return (
    <>
      <TituloPagina pagina="KPIs" />
      <CabecalhoPagina
        secao="Cadastros"
        titulo="KPIs"
        descricao="Indicadores acompanhados pela empresa, com unidade e periodicidade."
      />
      <ConteudoPagina sobreposto>
        <Cartao>
          <p className="text-corpo text-muted-foreground">Nenhum registro disponível ainda.</p>
        </Cartao>
      </ConteudoPagina>
    </>
  )
}
