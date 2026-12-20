import { cn } from '@/lib/utils'
import type { ValorCompetencia } from '../utils/competencia'
import { type Escala, formatarMesAbreviado, posicaoNoEixo } from '../utils/resumo-competencia'

type PropsColuna = {
  saldo: ValorCompetencia
  escala: Escala
  ativa: boolean
  valorExato: string
  ocultarMesNaImpressao: boolean
  aoEscolher: () => void
}

/** Tom suave e opaco da cor das barras, para a grade não aparecer através da coluna. */
const COR_SUAVE = 'bg-[color-mix(in_oklab,var(--grafico-barra)_60%,var(--card))]'

function posicionar(valor: number, escala: Escala) {
  const base = posicaoNoEixo(Math.min(valor, 0), escala)
  return { bottom: `${base}%`, height: `${posicaoNoEixo(Math.max(valor, 0), escala) - base}%` }
}

/** A área de clique é a faixa inteira do mês, maior que a coluna desenhada. */
export function ColunaCompetencia({ saldo, escala, ativa, valorExato, ocultarMesNaImpressao, aoEscolher }: PropsColuna) {
  const mes = formatarMesAbreviado(saldo.competencia)
  return (
    <button type="button" aria-pressed={ativa} aria-label={`${mes}, ${valorExato}`} title={valorExato} onClick={aoEscolher}
      className={cn('foco-anel group flex max-w-24 min-w-0 flex-1 flex-col items-center gap-2 px-1 pt-3 pb-2 transition-colors duration-(--duracao-curta) focus-visible:ring-inset',
        ativa ? 'bg-foreground/8' : 'hover:bg-foreground/4')}>
      <span className="relative block h-72 w-full">
        <span style={posicionar(saldo.valor, escala)}
          className={cn('absolute left-1/2 w-full max-w-6 -translate-x-1/2 transition-[height,bottom] duration-(--duracao-longa) ease-padrao',
            saldo.valor < 0 ? 'rounded-b-etiqueta' : 'rounded-t-etiqueta',
            ativa ? 'bg-grafico-meta' : cn(COR_SUAVE, 'group-hover:bg-grafico-barra'))} />
      </span>
      <span className={cn('text-legenda whitespace-nowrap', ativa ? 'text-foreground font-semibold' : 'text-muted-foreground',
        ocultarMesNaImpressao && 'print:invisible')}>{mes}</span>
    </button>
  )
}
