import { IconeAlvo, IconeCarteira, IconeEscudo, IconeFolha, IconeIdeia, IconePessoas, IconeRaio, IconeTendencia } from '@/components/icons'
import type { Kpi } from '@/features/kpis'
import type { GrupoKpis } from '../types/dashboard'

const ICONES = [IconeTendencia, IconeRaio, IconeEscudo, IconePessoas, IconeAlvo, IconeCarteira, IconeIdeia, IconeFolha]
const TOTAL_CORES = 8

/** Cor, tinta do ícone sobre ela e ícone, pela posição no cadastro; acima de 8 a cor repete com outro ícone, sem repetir o par. */
export function parCategoria(indice: number) {
  const volta = Math.floor(indice / TOTAL_CORES)
  return {
    cor: `var(--categoria-${(indice % TOTAL_CORES) + 1})`,
    tinta: `var(--categoria-${(indice % TOTAL_CORES) + 1}-foreground)`,
    icone: ICONES[(indice + volta) % ICONES.length],
  }
}

/** Conta os KPIs por valor do campo, na ordem do cadastro (valores fora dele ficam no fim) e sem grupos vazios. */
export function agruparPor(kpis: readonly Kpi[], campo: 'categoria' | 'periodicidade', ordem: readonly string[]): GrupoKpis[] {
  const nomes = [...ordem, ...new Set(kpis.map((kpi) => kpi[campo]).filter((nome) => !ordem.includes(nome)))]
  return nomes
    .map((nome, indice) => {
      const quantidade = kpis.filter((kpi) => kpi[campo] === nome).length
      return { nome, indice, quantidade, percentual: (quantidade / kpis.length) * 100 }
    })
    .filter((grupo) => grupo.quantidade > 0)
}
