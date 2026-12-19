import type { Kpi } from '../types/kpi'

const base = { versao: '1', defasagem: undefined, relacionados: [] as string[], vigencia: '2026-01-01' }

export const KPIS_EXEMPLO: Kpi[] = [
  {
    ...base, id: 'kpi-1', codigo: 'F-01', nome: 'Receita líquida', descricao: 'Receita após deduções e impostos.',
    categoria: 'Resultado', objetivo: 'Crescer com rentabilidade', unidade: 'R$', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Soma', periodicidade: 'Mensal', meta: 1200000, responsavel: 'Ana Souza', status: 'Ativo',
  },
  {
    ...base, id: 'kpi-2', codigo: 'F-02', nome: 'Margem bruta', descricao: 'Percentual da receita que sobra após o custo direto.',
    categoria: 'Resultado', objetivo: 'Crescer com rentabilidade', unidade: '%', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Média', periodicidade: 'Trimestral', meta: 42.5, responsavel: 'Ana Souza', status: 'Ativo', relacionados: ['F-01'],
  },
  {
    ...base, id: 'kpi-3', codigo: 'E-01', nome: 'Chamados resolvidos', descricao: 'Quantidade de chamados encerrados no período.',
    categoria: 'Eficiência', objetivo: 'Elevar a produtividade', unidade: 'un.', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Soma', periodicidade: 'Mensal', meta: 850, defasagem: 1, responsavel: 'Bruno Alves', status: 'Stand-by',
  },
  {
    ...base, id: 'kpi-4', codigo: 'Q-01', nome: 'Taxa de retrabalho', descricao: 'Percentual de entregas refeitas por falha.',
    categoria: 'Qualidade', objetivo: 'Entregar com excelência', unidade: '%', polaridade: 'Quanto menos, melhor',
    consolidacao: 'Último valor', periodicidade: 'Anual', meta: 3, responsavel: 'Carla Dias', status: 'Inativo',
  },
]
