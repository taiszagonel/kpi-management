import { Cartao, Tabela, type ColunaTabela } from '@/components/design-system'
import { useLancamentos } from '../hooks/use-lancamentos'
import type { Kpi } from '../types/kpi'
import type { Lancamento } from '../types/lancamento'
import { formatarCompetencia } from '../utils/competencia'
import { formatarDataHora, formatarValorExato } from '../utils/formatar-kpi'

function criarColunas(unidade: string): ColunaTabela<Lancamento>[] {
  const valor = (numero: number) => formatarValorExato(numero, unidade)
  return [
    { id: 'data', cabecalho: 'Data e hora', celula: (item) => formatarDataHora(item.data) },
    { id: 'competencia', cabecalho: 'Competência', celula: (item) => formatarCompetencia(item.competencia) },
    { id: 'anterior', cabecalho: 'Valor anterior', celula: (item) => valor(item.anterior) },
    { id: 'variacao', cabecalho: 'Variação', celula: (item) => `${item.variacao > 0 ? '+' : ''}${valor(item.variacao)}` },
    { id: 'novo', cabecalho: 'Novo valor', celula: (item) => valor(item.novo) },
    { id: 'observacao', cabecalho: 'Observação', celula: (item) => item.observacao || '—' },
  ]
}

export function HistoricoKpi({ kpi }: { kpi: Kpi }) {
  const lancamentos = [...useLancamentos(kpi.id)].reverse()
  return (
    <Cartao titulo="Histórico de ajustes" nivelTitulo={2} className="break-inside-avoid">
      <Tabela<Lancamento> legenda="Histórico de ajustes" colunas={criarColunas(kpi.unidade)} linhas={lancamentos}
        chaveLinha={(item) => item.id} mensagemVazia="Nenhum ajuste registrado ainda." />
    </Cartao>
  )
}
