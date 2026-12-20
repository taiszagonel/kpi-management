import { cn } from '@/lib/utils'
import type { Saldo } from '../types/saldo'
import { formatarMes } from '../utils/resumo-saldos'

export type Escala = { minimo: number; maximo: number }

type PropsColuna = { saldo: Saldo; escala: Escala; ativa: boolean; valorFormatado: string; aoEscolher: () => void }

function posicionar(valor: number, { minimo, maximo }: Escala) {
  const amplitude = maximo - minimo || 1
  return { bottom: `${((Math.min(valor, 0) - minimo) / amplitude) * 100}%`, height: `${(Math.abs(valor) / amplitude) * 100}%` }
}

/** A área de clique é a faixa inteira do mês, maior que a coluna desenhada. */
export function ColunaSelecionavel({ saldo, escala, ativa, valorFormatado, aoEscolher }: PropsColuna) {
  const mes = formatarMes(saldo.competencia)
  return (
    <button type="button" aria-pressed={ativa} aria-label={`${mes}, ${valorFormatado}`} title={valorFormatado} onClick={aoEscolher}
      className={cn('foco-anel group flex max-w-24 min-w-0 flex-1 flex-col items-center gap-2 px-1 pt-3 pb-2 transition-colors duration-(--duracao-curta) focus-visible:ring-inset',
        ativa ? 'bg-foreground/8' : 'hover:bg-foreground/4')}>
      <span className="relative block h-52 w-full">
        <span style={{ bottom: posicionar(0, escala).bottom }} className="absolute -inset-x-1 border-b" />
        <span style={posicionar(saldo.valor, escala)}
          className={cn('absolute left-1/2 w-full max-w-6 -translate-x-1/2 transition-[height,bottom,opacity] duration-(--duracao-longa) ease-padrao',
            saldo.valor < 0 ? 'rounded-b-etiqueta' : 'rounded-t-etiqueta',
            ativa ? 'bg-grafico-meta' : 'bg-grafico-barra opacity-60 group-hover:opacity-100')} />
      </span>
      <span className={cn('text-legenda whitespace-nowrap', ativa ? 'text-foreground font-semibold' : 'text-muted-foreground')}>{mes}</span>
    </button>
  )
}
