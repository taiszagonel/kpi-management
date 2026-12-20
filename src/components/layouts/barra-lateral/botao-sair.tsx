import { Dica } from '@/components/design-system'
import { IconeSair } from '@/components/icons'
import { cn } from '@/lib/utils'
import { ESTILO_ITEM } from './item-navegacao'

type PropsBotaoSair = { recolhida: boolean; aoSair: () => void }

export function BotaoSair({ recolhida, aoSair }: PropsBotaoSair) {
  const botao = (
    <button type="button" onClick={aoSair} className={cn(ESTILO_ITEM, recolhida && 'mx-auto w-controle-medio justify-center px-0')}>
      <IconeSair aria-hidden className="size-4 shrink-0" />
      <span className={recolhida ? 'sr-only' : 'flex-1 truncate text-left'}>Sair</span>
    </button>
  )
  return recolhida ? <Dica rotulo="Sair" lado="right">{botao}</Dica> : botao
}
