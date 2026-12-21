import { Tabela, type ColunaTabela } from '@/components/design-system'
import { formatarPeso, type ItemMetaFinal } from '@/features/kpis'

const DUAS_CASAS = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })
const percentual = (valor: number) => `${DUAS_CASAS.format(valor)}%`
const contribuicao = ({ atingimento, peso }: ItemMetaFinal) => percentual((atingimento * peso) / 100)

const COLUNAS: ColunaTabela<ItemMetaFinal>[] = [
  { id: 'codigo', cabecalho: 'Código', celula: ({ kpi }) => kpi.codigo },
  { id: 'nome', cabecalho: 'KPI', celula: ({ kpi }) => kpi.nome },
  { id: 'peso', cabecalho: 'Peso', celula: ({ peso }) => formatarPeso(peso) },
  { id: 'atingimento', cabecalho: 'Atingimento no ano', celula: ({ atingimento }) => percentual(atingimento) },
  { id: 'contribuicao', cabecalho: 'Contribuição', celula: contribuicao },
]

export function TabelaMetaFinal({ itens }: { itens: ItemMetaFinal[] }) {
  return (
    <Tabela legenda="KPIs da meta final" colunas={COLUNAS} linhas={itens} chaveLinha={({ kpi }) => kpi.id}
      nomeLinha={({ kpi }) => kpi.nome} mensagemVazia="Nenhum KPI compõe a meta final." />
  )
}
