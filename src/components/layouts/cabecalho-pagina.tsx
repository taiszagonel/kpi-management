import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PropsCabecalhoPagina = { secao: string; titulo: string; descricao: string; nivelTitulo?: 1 | 2 | 3; acoes?: ReactNode; disposicao?: 'lado-a-lado' | 'empilhada' }

// A faixa vai de ponta a ponta; o texto acompanha a coluna do conteúdo (72rem, igual ao
// `max-w-6xl` do ConteudoPagina). Precisa de um ancestral `@container`, que é o <main> do AppShell.
const RECUO = 'px-6 @6xl:px-[calc((100cqw-72rem)/2+1.5rem)]'

const classeTitulo = 'text-titulo-pagina @3xl:text-titulo-destaque tracking-tight'
const classeDescricao = 'text-titulo-secao border-primary text-sidebar-foreground/80 max-w-md border-l-2 pl-5 font-light text-balance'

function CabecalhoEmpilhado({ Titulo, titulo, descricao, acoes }: { Titulo: 'h1' | 'h2' | 'h3'; titulo: string; descricao: string; acoes?: ReactNode }) {
  return (
    <div className="mt-4 flex flex-col gap-4">
      <Titulo className={cn(classeTitulo, 'text-balance break-words')}>{titulo}</Titulo>
      <div className="flex flex-col gap-4 @3xl:flex-row @3xl:items-center @3xl:justify-between">
        <p className={classeDescricao}>{descricao}</p>
        {acoes && <div className="shrink-0 self-start @3xl:self-auto">{acoes}</div>}
      </div>
    </div>
  )
}

export function CabecalhoPagina({ secao, titulo, descricao, nivelTitulo = 1, acoes, disposicao = 'lado-a-lado' }: PropsCabecalhoPagina) {
  const Titulo = `h${nivelTitulo}` as const
  if (disposicao === 'empilhada') {
    return (
      <header className={cn('bg-sidebar text-sidebar-foreground pt-8 pb-28', RECUO)}>
        <p className="text-rotulo text-sidebar-muted-foreground">{secao}</p>
        <CabecalhoEmpilhado Titulo={Titulo} titulo={titulo} descricao={descricao} acoes={acoes} />
      </header>
    )
  }
  return (
    <header className={cn('bg-sidebar text-sidebar-foreground pt-8 pb-28', RECUO)}>
      <p className="text-rotulo text-sidebar-muted-foreground">{secao}</p>
      <div className="mt-4 flex flex-col gap-4 @3xl:flex-row @3xl:items-center @3xl:justify-between">
        <div className="flex min-w-0 flex-col gap-x-8 gap-y-4 @3xl:flex-row @3xl:items-center">
          <Titulo className="text-titulo-pagina @3xl:text-titulo-destaque tracking-tight">{titulo}</Titulo>
          <p className="text-titulo-secao border-primary text-sidebar-foreground/80 max-w-md @3xl:shrink-0 border-l-2 pl-5 font-light text-balance">
            {descricao}
          </p>
        </div>
        {acoes && <div className="shrink-0 self-start @3xl:self-auto">{acoes}</div>}
      </div>
    </header>
  )
}
