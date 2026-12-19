import type { ReactNode } from 'react'
import { IconeFechar } from '@/components/icons'
import { SheetClose, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { Botao } from './botao'

type PropsCabecalho = { titulo: string; descricao?: string; icone?: ReactNode }

export function GavetaCabecalho({ titulo, descricao, icone }: PropsCabecalho) {
  return (
    <header className="flex items-start gap-3 border-b p-5">
      {icone && (
        <span className="bg-accent text-accent-foreground rounded-cartao grid size-10 shrink-0 place-items-center [&_svg]:size-5">
          {icone}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <SheetTitle className="text-titulo-secao break-words">{titulo}</SheetTitle>
        {descricao && <SheetDescription className="text-nota text-muted-foreground mt-1">{descricao}</SheetDescription>}
      </div>
      <SheetClose asChild>
        <Botao variante="fantasma" tamanho="icone" aria-label="Fechar">
          <IconeFechar aria-hidden />
        </Botao>
      </SheetClose>
    </header>
  )
}
