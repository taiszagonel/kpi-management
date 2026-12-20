import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { GrupoKpis } from '../types/dashboard'
import { parCategoria } from '../utils/agrupar-kpis'
import { caminhosMeiaLua } from '../utils/arco'
import { SeloCategoria } from './selo-categoria'

type Props = { grupos: GrupoKpis[]; total: number }

function Arcos({ grupos, ativa, aoAtivar }: { grupos: GrupoKpis[]; ativa: string | null; aoAtivar: (nome: string | null) => void }) {
  const caminhos = caminhosMeiaLua(grupos.map(({ quantidade }) => quantidade))
  return (
    <svg aria-hidden="true" viewBox="-101 -101 202 103" className="w-full" onMouseLeave={() => aoAtivar(null)}>
      {grupos.map(({ nome, indice }, posicao) => (
        <path key={nome} d={caminhos[posicao]} style={{ fill: parCategoria(indice).cor }} onMouseEnter={() => aoAtivar(nome)}
          className={cn('stroke-card stroke-2 transition-opacity', ativa && ativa !== nome && 'opacity-30')} />
      ))}
    </svg>
  )
}

export function MeiaLuaCategorias({ grupos, total }: Props) {
  const [ativa, definirAtiva] = useState<string | null>(null)
  const grupoAtivo = grupos.find(({ nome }) => nome === ativa)
  return (
    <div className="space-y-6">
      <div className="relative mx-auto w-full max-w-72">
        <Arcos grupos={grupos} ativa={ativa} aoAtivar={definirAtiva} />
        <p aria-hidden="true" className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <span className="text-indicador">{grupoAtivo ? `${Math.round(grupoAtivo.percentual)}%` : total}</span>
          <span className="text-legenda text-muted-foreground">{grupoAtivo?.nome ?? 'KPIs ativos'}</span>
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-3 @md:grid-cols-3" onMouseLeave={() => definirAtiva(null)}>
        {grupos.map(({ nome, indice, quantidade, percentual }) => {
          const { cor, tinta, icone } = parCategoria(indice)
          return (
            <li key={nome} onMouseEnter={() => definirAtiva(nome)} className="flex items-center gap-3">
              <SeloCategoria cor={cor} tinta={tinta} Icone={icone} />
              <span className="min-w-0">
                <span className="block truncate">{nome}</span>
                <span className="text-legenda text-muted-foreground block">{quantidade} · {Math.round(percentual)}%</span>
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
