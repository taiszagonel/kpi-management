import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { useDadosPainel } from '../hooks/use-dados-painel'
import { CartaoAtingimento } from './cartao-atingimento'
import { CartaoCategorias } from './cartao-categorias'
import { CartaoPeriodicidades } from './cartao-periodicidades'

type Props = { titulo: string; descricao: string }

export function PainelKpis({ titulo, descricao }: Props) {
  const { ativos, categorias, periodicidades } = useDadosPainel()
  return (
    <>
      <CabecalhoPagina secao="Acompanhamento" titulo={titulo} descricao={descricao} />
      <ConteudoPagina sobreposto>
        <div className="grid gap-4 lg:grid-cols-2">
          <CartaoCategorias kpis={ativos} categorias={categorias} />
          <CartaoPeriodicidades kpis={ativos} periodicidades={periodicidades} />
          <CartaoAtingimento kpis={ativos} />
        </div>
      </ConteudoPagina>
    </>
  )
}
