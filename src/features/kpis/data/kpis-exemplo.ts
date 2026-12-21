import type { Kpi } from '../types/kpi'

const base = { versao: '1', defasagem: undefined, relacionados: [] as string[], vigencia: '2026-01-01', status: 'Ativo' as const }

export const KPIS_EXEMPLO: Kpi[] = [
  {
    ...base, id: 'kpi-1', codigo: 'E-01', nome: 'Dúvidas respondidas', descricao: 'Quantidade de dúvidas respondidas no período.',
    categoria: 'Resultado', objetivo: 'Elevar a produtividade', unidade: 'un.', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Soma', periodicidade: 'Mensal', meta: 4, defasagem: 1, responsavel: 'Taís Zagonel', peso: 15,
  },
  {
    ...base, id: 'kpi-2', codigo: 'E-02', nome: 'Tempo médio de resolução de dúvidas', descricao: 'Dias até a resolução de cada dúvida.',
    categoria: 'Eficiência', objetivo: 'Elevar a produtividade', unidade: 'dias', polaridade: 'Quanto menos, melhor',
    consolidacao: 'Média', periodicidade: 'Mensal', meta: 5, responsavel: 'Taís Zagonel', peso: 15,
  },
  {
    ...base, id: 'kpi-3', codigo: 'Q-01', nome: 'Satisfação do cliente', descricao: 'Percentual de clientes satisfeitos na pesquisa anual.',
    categoria: 'Qualidade', objetivo: 'Entregar com excelência', unidade: '%', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Último valor', periodicidade: 'Semestral', meta: 80, responsavel: 'Taís Zagonel', peso: 15,
  },
  {
    ...base, id: 'kpi-4', codigo: 'F-01', nome: 'Reuniões estratégicas com a equipe de vendas', descricao: 'Reuniões estratégicas realizadas com a equipe de vendas.',
    categoria: 'Resultado', objetivo: 'Crescer com rentabilidade', unidade: 'un.', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Soma', periodicidade: 'Mensal', meta: 3, responsavel: 'Taís Zagonel', peso: 10,
  },
  {
    ...base, id: 'kpi-5', codigo: 'F-02', nome: 'Reuniões estratégicas com a equipe de consultoria', descricao: 'Reuniões estratégicas realizadas com a equipe de consultoria.',
    categoria: 'Resultado', objetivo: 'Crescer com rentabilidade', unidade: 'un.', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Soma', periodicidade: 'Mensal', meta: 2, responsavel: 'Taís Zagonel', peso: 10, relacionados: ['F-01'],
  },
  {
    ...base, id: 'kpi-6', codigo: 'F-03', nome: 'Apoio com contatos institucionais', descricao: 'Apoios obtidos junto a contatos institucionais.',
    categoria: 'Resultado', objetivo: 'Crescer com rentabilidade', unidade: 'un.', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Soma', periodicidade: 'Mensal', meta: 2, responsavel: 'Taís Zagonel', peso: 10,
  },
  {
    ...base, id: 'kpi-7', codigo: 'E-03', nome: 'Volume de treinamentos', descricao: 'Treinamentos realizados no período.',
    categoria: 'Resultado', objetivo: 'Elevar a produtividade', unidade: 'un.', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Soma', periodicidade: 'Trimestral', meta: 2, responsavel: 'Taís Zagonel', peso: 10,
  },
  {
    ...base, id: 'kpi-8', codigo: 'F-04', nome: 'Participação em eventos externos', descricao: 'Eventos externos dos quais a empresa participou no trimestre.',
    categoria: 'Resultado', objetivo: 'Crescer com rentabilidade', unidade: 'un.', polaridade: 'Quanto mais, melhor',
    consolidacao: 'Soma', periodicidade: 'Trimestral', meta: 1, responsavel: 'Taís Zagonel', peso: 15,
  },
]
