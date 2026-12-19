import { Botao, Cartao, Etiqueta, MiniBarras, Tabela, type ColunaTabela } from '@/components/design-system'
import { IconeAnuncio, IconeEmail, IconeExpandir, IconeInsight } from '@/components/icons'
import { Secao } from './secao'

type Campanha = {
  id: string
  nome: string
  canal: string
  gasto: number
  conversoes: number
  roas: number
  favoravel: boolean
  insight: string
}

const SERIE = [4, 6, 5, 8, 7, 9, 6, 10, 8, 11, 9, 12]
const CAMPANHAS: Campanha[] = [
  { id: 'retargeting', nome: 'Retargeting T1', canal: 'Google Ads', gasto: 12460, conversoes: 1280, roas: 5.1, favoravel: true, insight: 'Boa retenção do público de remarketing.' },
  { id: 'verao', nome: 'Lançamento de verão', canal: 'Meta Ads', gasto: 8960, conversoes: 420, roas: 2.9, favoravel: false, insight: 'Queda causada por mais concorrência e CPM maior.' },
  { id: 'creators', nome: 'Criadores de conteúdo', canal: 'TikTok', gasto: 6540, conversoes: 285, roas: 3.4, favoravel: true, insight: 'Vídeos curtos reduziram o custo por clique.' },
  { id: 'newsletter', nome: 'Newsletter promocional', canal: 'E-mail', gasto: 1120, conversoes: 742, roas: 7.8, favoravel: true, insight: 'Maior retorno entre os canais pagos e próprios.' },
]
const MOEDA = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const icone = (canal: string) => (canal === 'E-mail' ? <IconeEmail /> : <IconeAnuncio />)

const COLUNAS: ColunaTabela<Campanha>[] = [
  { id: 'nome', cabecalho: 'Campanha', celula: (c) => c.nome, valorOrdenacao: (c) => c.nome },
  { id: 'canal', cabecalho: 'Canal', celula: (c) => <Etiqueta icone={icone(c.canal)}>{c.canal}</Etiqueta>, valorOrdenacao: (c) => c.canal },
  { id: 'gasto', cabecalho: 'Gasto', celula: (c) => MOEDA.format(c.gasto), valorOrdenacao: (c) => c.gasto },
  { id: 'conversoes', cabecalho: 'Conv.', celula: (c) => c.conversoes.toLocaleString('pt-BR'), valorOrdenacao: (c) => c.conversoes },
  { id: 'roas', cabecalho: 'ROAS', celula: (c) => `${c.roas.toLocaleString('pt-BR')}x`, valorOrdenacao: (c) => c.roas },
  {
    id: 'desempenho',
    cabecalho: 'Desempenho',
    celula: (c) => <MiniBarras valores={SERIE} avaliacao={c.favoravel ? 'favoravel' : 'desfavoravel'} descricao={`Desempenho de ${c.nome}`} />,
  },
]

const detalhe = (c: Campanha) => (
  <p className="text-corpo bg-card shadow-cartao rounded-controle px-4 py-3">
    <strong className="text-informacao font-semibold">Insight:</strong> {c.insight}
  </p>
)
const acaoLinha = (c: Campanha) => (
  <Botao tamanho="icone" variante="fantasma" aria-label={`Ver insight de ${c.nome}`}><IconeInsight /></Botao>
)

export function SecaoTabela() {
  return (
    <Secao id="tabela" titulo="Tabela">
      <p className="text-corpo text-muted-foreground mb-4">
        Ordenável por coluna e com linha expansível. Sem moldura própria: o Cartão dá a moldura, e só a tabela rola em telas estreitas.
      </p>
      <Cartao titulo="Campanhas" acoes={<Botao tamanho="icone" variante="fantasma" aria-label="Abrir campanhas"><IconeExpandir /></Botao>}>
        <div data-demo="tabela">
          <Tabela legenda="Campanhas" colunas={COLUNAS} linhas={CAMPANHAS} chaveLinha={(c) => c.id} nomeLinha={(c) => c.nome}
            detalhe={detalhe} acaoLinha={acaoLinha} mensagemVazia="Nenhuma campanha no período." />
        </div>
      </Cartao>
    </Secao>
  )
}
