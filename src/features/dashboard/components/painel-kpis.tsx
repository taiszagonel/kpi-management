import { useRef } from 'react'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { useDadosPainel } from '../hooks/use-dados-painel'
import { nomeArquivoPdf } from '../utils/nome-arquivo-pdf'
import { BotaoExportarPdf } from './botao-exportar-pdf'
import { CartaoAtingimento } from './cartao-atingimento'
import { CartaoCategorias } from './cartao-categorias'
import { CartaoPeriodicidades } from './cartao-periodicidades'

type Props = { titulo: string; descricao: string }

export function PainelKpis({ titulo, descricao }: Props) {
  const { ativos, categorias, periodicidades } = useDadosPainel()
  const alvo = useRef<HTMLDivElement>(null)
  return (
    <div ref={alvo} className="bg-background">
      <CabecalhoPagina secao="Acompanhamento" titulo={titulo} descricao={descricao} acoes={<BotaoExportarPdf alvo={alvo} nomeArquivo={nomeArquivoPdf()} desativado={ativos.length === 0} />} />
      <ConteudoPagina sobreposto>
        <div className="grid gap-4 lg:grid-cols-2">
          <CartaoCategorias kpis={ativos} categorias={categorias} />
          <CartaoPeriodicidades kpis={ativos} periodicidades={periodicidades} />
          <CartaoAtingimento kpis={ativos} />
        </div>
      </ConteudoPagina>
    </div>
  )
}
