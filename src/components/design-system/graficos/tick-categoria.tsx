import type { ItemBarra } from './tipos'

type PropsTick = {
  itens: ItemBarra[]
  x?: number
  y?: number
  payload?: { index: number }
}

export const LARGURA_TICK = 80
const ALTURA = 32

export function TickCategoria({ itens, x = 0, y = 0, payload }: PropsTick) {
  const item = itens[payload?.index ?? 0]
  return (
    <foreignObject x={x - LARGURA_TICK - 8} y={y - ALTURA / 2} width={LARGURA_TICK} height={ALTURA}>
      <div className="flex h-8 justify-end">
        <div title={item.nome}
          className="bg-card border-border text-muted-foreground rounded-controle flex h-8 min-w-8 max-w-full items-center justify-center overflow-hidden border px-1">
          {item.icone ?? <span className="text-legenda truncate">{item.nome}</span>}
        </div>
      </div>
    </foreignObject>
  )
}
