import type { ComponentType, SVGProps } from 'react'
import { IconeCategorias, IconeExpandir, IconePessoas, IconeUnidades } from '@/components/icons'
import type { Kpi, KpiApurado } from '../types/kpi'
import { formatarValorExato } from './formatar-kpi'
import { formatarPeso, lerPeso } from './pesos'

export type GrupoFicha = { titulo: string; Icone: ComponentType<SVGProps<SVGSVGElement>>; itens: [string, string][] }

const formatarData = (data: string) => data.split('-').reverse().join('/')
const formatarDefasagem = (meses?: number) => (meses === undefined ? '—' : `${meses} ${meses === 1 ? 'mês' : 'meses'}`)

export const grupoIdentificacao = (kpi: Kpi): GrupoFicha => ({
  titulo: 'Identificação', Icone: IconeCategorias,
  itens: [['Código', kpi.codigo], ['Nome', kpi.nome], ['Descrição', kpi.descricao], ['Categoria', kpi.categoria], ['Objetivo estratégico', kpi.objetivo]],
})

export const grupoMedicao = (kpi: KpiApurado): GrupoFicha => ({
  titulo: 'Medição', Icone: IconeUnidades,
  itens: [
    ['Unidade de medida', kpi.unidade], ['Polaridade', kpi.polaridade], ['Método de consolidação', kpi.consolidacao],
    ['Periodicidade', kpi.periodicidade], ['Meta por período', kpi.meta === undefined ? '—' : formatarValorExato(kpi.meta, kpi.unidade)],
    [`Realizado em ${kpi.periodo}`, kpi.realizado === null ? '—' : formatarValorExato(kpi.realizado, kpi.unidade)], ['Defasagem esperada', formatarDefasagem(kpi.defasagem)],
  ],
})

export const grupoGestao = (kpi: Kpi): GrupoFicha => ({
  titulo: 'Gestão', Icone: IconePessoas,
  itens: [['Responsável pela apuração', kpi.responsavel], ['Início da vigência', formatarData(kpi.vigencia)], ['Peso', formatarPeso(lerPeso(kpi))], ['Status', kpi.status], ['Versão', kpi.versao]],
})

export const grupoRelacoes = (kpi: Kpi): GrupoFicha => ({
  titulo: 'Relações', Icone: IconeExpandir, itens: [['KPIs relacionados', kpi.relacionados.join(', ') || '—']],
})
