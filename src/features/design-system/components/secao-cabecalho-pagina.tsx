import { Botao, Cartao } from '@/components/design-system'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { Secao } from './secao'

export function SecaoCabecalhoPagina() {
  return (
    <Secao id="cabecalho-pagina" titulo="Cabeçalho de página">
      <p className="text-corpo text-muted-foreground mb-4">
        Faixa com as cores da barra lateral no topo das telas de cadastro, com ações opcionais à direita do texto (abaixo dele em telas estreitas). Ocupa toda a largura ao lado do menu, e o conteúdo
        (limitado a 72 rem) sobe sobre ela.
      </p>
      <div className="@container rounded-painel overflow-hidden border">
        <CabecalhoPagina secao="Cadastros" titulo="KPIs" descricao="Indicadores acompanhados pela empresa, com unidade e periodicidade." nivelTitulo={3} acoes={<Botao>Novo cadastro</Botao>} />
        <ConteudoPagina sobreposto>
          <Cartao titulo="Conteúdo da tela">
            <p className="text-corpo text-muted-foreground">O cartão começa dentro da faixa e segue pela página.</p>
          </Cartao>
        </ConteudoPagina>
      </div>
    </Secao>
  )
}
