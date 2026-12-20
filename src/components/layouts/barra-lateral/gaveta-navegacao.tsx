import { useState } from 'react'
import { Botao } from '@/components/design-system'
import { IconeMenu } from '@/components/icons'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { BarraLateral } from './barra-lateral'
import type { ItemNavegacao } from './tipos'

const ESTILO_GAVETA =
  'bg-sidebar top-0 left-0 h-dvh w-72 max-w-[85vw] translate-x-0 translate-y-0 gap-0 rounded-none border-0 p-0 sm:max-w-[85vw] data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100'

export function GavetaNavegacao({ itens, aoSair }: { itens: ItemNavegacao[]; aoSair?: () => void }) {
  const [aberta, definirAberta] = useState(false)
  return (
    <Dialog open={aberta} onOpenChange={definirAberta}>
      <DialogTrigger asChild>
        <Botao variante="fantasma" tamanho="icone" aria-label="Abrir menu">
          <IconeMenu aria-hidden />
        </Botao>
      </DialogTrigger>
      <DialogContent showCloseButton={false} aria-describedby={undefined} className={ESTILO_GAVETA}>
        <DialogTitle className="sr-only">Menu de navegação</DialogTitle>
        <BarraLateral itens={itens} recolhida={false} aoNavegar={() => definirAberta(false)} aoSair={aoSair} />
      </DialogContent>
    </Dialog>
  )
}
