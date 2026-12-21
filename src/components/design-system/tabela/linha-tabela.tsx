import { useState } from 'react'
import { IconeLinhaAberta, IconeLinhaFechada } from '@/components/icons'
import type { ReactNode } from 'react'
import type { ColunaTabela } from './tipos'

type Props<T> = {
  linha: T
  colunas: ColunaTabela<T>[]
  detalhe?: (linha: T) => ReactNode
  acaoLinha?: (linha: T) => ReactNode
  alinharAcoes?: 'direita' | 'centro'
  nome: string
}

const CELULA = 'text-corpo py-3 pr-4 align-middle tabular-nums'

export function LinhaTabela<T>({ linha, colunas, detalhe, acaoLinha, alinharAcoes, nome }: Props<T>) {
  const [aberta, setAberta] = useState(false)
  const Seta = aberta ? IconeLinhaAberta : IconeLinhaFechada
  const total = colunas.length + (detalhe ? 1 : 0) + (acaoLinha ? 1 : 0)
  return (
    <>
      <tr className={aberta ? 'bg-linha-destacada' : 'border-border border-t'}>
        {detalhe && (
          <td className="w-8 pl-2">
            <button type="button" aria-expanded={aberta} aria-label={`${aberta ? 'Recolher' : 'Expandir'} ${nome}`}
              onClick={() => setAberta(!aberta)} className="foco-anel rounded-etiqueta text-foreground p-1">
              <Seta aria-hidden className="size-4" />
            </button>
          </td>
        )}
        {colunas.map((coluna) => <td key={coluna.id} className={`${CELULA} ${coluna.className ?? ''}`}>{coluna.celula(linha)}</td>)}
        {acaoLinha && <td className={`${CELULA} ${alinharAcoes === 'centro' ? 'text-center' : 'text-right'} print:hidden`}>{acaoLinha(linha)}</td>}
      </tr>
      {aberta && detalhe && (
        <tr className="bg-linha-destacada"><td colSpan={total} className="px-2 pb-4">{detalhe(linha)}</td></tr>
      )}
    </>
  )
}
