import { useRef } from 'react'
import { CabecalhoPagina } from '@/components/layouts/cabecalho-pagina'
import { ConteudoPagina } from '@/components/layouts/conteudo-pagina'
import { paths } from '@/config/paths'
import { useMetaFinal } from '@/features/kpis'
import { useDadosPainel } from '../hooks/use-dados-painel'
import { nomeArquivoPdf } from '../utils/nome-arquivo-pdf'
import { BotaoExportarPdf } from './botao-exportar-pdf'
import { CartaoAtingimento } from './cartao-atingimento'
import { CartaoMetaFinal } from './cartao-meta-final'
import { CartaoCategorias } from './cartao-categorias'
import { CartaoPeriodicidades } from './cartao-periodicidades'

type Props = { titulo: string; descricao: string }

export function PainelKpis({ titulo, descricao }: Props) {
  const { ativos, categorias, periodicidades } = useDadosPainel()
  const metaFinal = useMetaFinal()
  const alvo = useRef<HTMLDivElement>(null)
  return (
    <div ref={alvo} className="bg-background">
      <CabecalhoPagina secao="Acompanhamento" titulo={titulo} descricao={descricao} acoes={<BotaoExportarPdf alvo={alvo} nomeArquivo={nomeArquivoPdf()} desativado={ativos.length === 0} />} />
      <ConteudoPagina sobreposto>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="lg:col-span-2"><CartaoMetaFinal metaFinal={metaFinal} caminhoPesos={paths.kpis} /></div>
          <CartaoCategorias kpis={ativos} categorias={categorias} />
          <CartaoPeriodicidades kpis={ativos} periodicidades={periodicidades} />
          <CartaoAtingimento kpis={ativos} />
        </div>
      </ConteudoPagina>
    </div>
  )
}
