import { Etiqueta, type ColunaTabela } from '@/components/design-system'
import type { Kpi } from '../types/kpi'

const formatarMeta = (meta: number) => meta.toLocaleString('pt-BR')

export const COLUNAS_KPI: ColunaTabela<Kpi>[] = [
  { id: 'codigo', cabecalho: 'Código', celula: (kpi) => kpi.codigo, valorOrdenacao: (kpi) => kpi.codigo },
  { id: 'nome', cabecalho: 'Nome', celula: (kpi) => kpi.nome, valorOrdenacao: (kpi) => kpi.nome },
  { id: 'categoria', cabecalho: 'Categoria', celula: (kpi) => kpi.categoria, valorOrdenacao: (kpi) => kpi.categoria },
  { id: 'periodicidade', cabecalho: 'Periodicidade', celula: (kpi) => kpi.periodicidade },
  { id: 'meta', cabecalho: 'Meta', celula: (kpi) => formatarMeta(kpi.meta), valorOrdenacao: (kpi) => kpi.meta },
  { id: 'responsavel', cabecalho: 'Responsável', celula: (kpi) => kpi.responsavel },
  { id: 'status', cabecalho: 'Status', celula: (kpi) => <Etiqueta>{kpi.status}</Etiqueta>, valorOrdenacao: (kpi) => kpi.status },
]
