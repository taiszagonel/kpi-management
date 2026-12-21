import { Dica, Tabela, type ColunaTabela } from '@/components/design-system'
import { IconeVisualizar } from '@/components/icons'
import { caminhoKpi } from '@/config/paths'
import { formatarPeso, LinkBotao, type ItemMetaFinal } from '@/features/kpis'

const DUAS_CASAS = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })
const percentual = (valor: number) => `${DUAS_CASAS.format(valor)}%`
const corAtingimento = (valor: number) => (valor >= 100 ? 'text-sucesso' : valor > 50 ? 'text-alerta' : 'text-destructive')
const contribuicao = ({ atingimento, peso }: ItemMetaFinal) => percentual((atingimento * peso) / 100)

const CENTRO = 'text-center'
const COLUNAS: ColunaTabela<ItemMetaFinal>[] = [
  { id: 'codigo', cabecalho: 'Código', celula: ({ kpi }) => kpi.codigo },
  { id: 'nome', cabecalho: 'KPI', celula: ({ kpi }) => kpi.nome },
  { id: 'peso', cabecalho: 'Peso', celula: ({ peso }) => formatarPeso(peso), className: CENTRO },
  { id: 'atingimento', cabecalho: 'Atingimento no ano', celula: ({ atingimento }) => <span className={`font-medium ${corAtingimento(atingimento)}`}>{percentual(atingimento)}</span>, className: CENTRO },
  { id: 'contribuicao', cabecalho: 'Contribuição', celula: contribuicao, className: CENTRO },
]

export function TabelaMetaFinal({ itens }: { itens: ItemMetaFinal[] }) {
  return (
    <Tabela legenda="KPIs da meta final" colunas={COLUNAS} linhas={itens} chaveLinha={({ kpi }) => kpi.id}
      nomeLinha={({ kpi }) => kpi.nome} alinharAcoes="centro"
      acaoLinha={({ kpi }) => (
        <Dica rotulo="Visualizar">
          <LinkBotao para={caminhoKpi(kpi.id)} variante="icone" aria-label={`Visualizar ${kpi.codigo}`}>
            <IconeVisualizar aria-hidden />
          </LinkBotao>
        </Dica>
      )}
      mensagemVazia="Nenhum KPI compõe a meta final." />
  )
}
