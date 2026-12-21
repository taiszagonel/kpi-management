import { Etiqueta, type ColunaTabela } from '@/components/design-system'
import type { Kpi } from '../types/kpi'
import { NOME_PERIODO } from '../utils/periodo'
import { formatarPeso, lerPeso } from '../utils/pesos'

const formatarMeta = ({ meta, periodicidade }: Kpi) => (meta === undefined ? '—' : `${meta.toLocaleString('pt-BR')} (${NOME_PERIODO[periodicidade]})`)

export const COLUNAS_KPI: ColunaTabela<Kpi>[] = [
  { id: 'codigo', cabecalho: 'Código', celula: (kpi) => kpi.codigo },
  { id: 'nome', cabecalho: 'Nome', celula: (kpi) => kpi.nome },
  { id: 'categoria', cabecalho: 'Categoria', celula: (kpi) => kpi.categoria },
  { id: 'periodicidade', cabecalho: 'Periodicidade', celula: (kpi) => kpi.periodicidade },
  { id: 'meta', cabecalho: 'Meta', celula: (kpi) => formatarMeta(kpi) },
  { id: 'peso', cabecalho: 'Peso', celula: (kpi) => formatarPeso(lerPeso(kpi)) },
  { id: 'responsavel', cabecalho: 'Responsável', celula: (kpi) => kpi.responsavel },
  { id: 'status', cabecalho: 'Status', celula: (kpi) => <Etiqueta>{kpi.status}</Etiqueta> },
]
