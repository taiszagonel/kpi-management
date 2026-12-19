import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PropsConteudoPagina = { sobreposto?: boolean; children: ReactNode }

// Com `sobreposto`, o conteúdo sobe sobre a faixa do CabecalhoPagina (que reserva o espaço com o padding inferior).
export function ConteudoPagina({ sobreposto = false, children }: PropsConteudoPagina) {
  return <div className={cn('mx-auto max-w-6xl px-6', sobreposto ? 'relative -mt-16 pb-8' : 'py-8')}>{children}</div>
}
