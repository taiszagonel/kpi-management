import type { ReactNode } from 'react'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { GavetaCabecalho } from './gaveta-cabecalho'
import { useDevolverFoco } from './use-devolver-foco'

type TamanhoGaveta = 'media' | 'grande'

type PropsGaveta = {
  aberta: boolean
  aoMudarAberta: (aberta: boolean) => void
  titulo: string
  descricao?: string
  icone?: ReactNode
  tamanho?: TamanhoGaveta
  rodape?: ReactNode
  children: ReactNode
}

const LARGURAS: Record<TamanhoGaveta, string> = { media: 'sm:w-[28rem]', grande: 'sm:w-[40rem]' }
const ESTILO_PAINEL =
  'inset-0 sm:inset-y-3 sm:right-3 sm:left-auto sm:max-w-[calc(100%-1.5rem)] sm:rounded-painel sm:border sm:shadow-elevada'

// Sem descrição, o Radix avisa no console; undefined explícito declara que ela não existe.
const semDescricao = (descricao?: string) => (descricao ? {} : { 'aria-describedby': undefined })

export function Gaveta({ aberta, aoMudarAberta, titulo, descricao, icone, tamanho = 'media', rodape, children }: PropsGaveta) {
  const foco = useDevolverFoco()
  return (
    <Sheet open={aberta} onOpenChange={aoMudarAberta}>
      <SheetContent {...semDescricao(descricao)} {...foco} className={cn(ESTILO_PAINEL, LARGURAS[tamanho])}>
        <GavetaCabecalho titulo={titulo} descricao={descricao} icone={icone} />
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
        {rodape && <footer className="flex justify-end gap-2 border-t p-4">{rodape}</footer>}
      </SheetContent>
    </Sheet>
  )
}
