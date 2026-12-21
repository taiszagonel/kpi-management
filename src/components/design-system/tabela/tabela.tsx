import type { ReactNode } from 'react'
import { LinhaTabela } from './linha-tabela'
import type { ColunaTabela } from './tipos'

type PropsTabela<T> = {
  legenda: string
  colunas: ColunaTabela<T>[]
  linhas: T[]
  chaveLinha: (linha: T) => string
  nomeLinha?: (linha: T) => string
  detalhe?: (linha: T) => ReactNode
  acaoLinha?: (linha: T) => ReactNode
  alinharAcoes?: 'direita' | 'centro'
  mensagemVazia: string
}

const CABECALHO = 'text-rotulo text-muted-foreground py-3 pr-4 font-bold'

export function Tabela<T>({ legenda, colunas, linhas, chaveLinha, nomeLinha, detalhe, acaoLinha, alinharAcoes, mensagemVazia }: PropsTabela<T>) {
  if (linhas.length === 0) return <p className="text-corpo text-muted-foreground py-8 text-center">{mensagemVazia}</p>
  return (
    <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label={legenda}>
      <table className="w-full min-w-[40rem] border-collapse text-left">
        <caption className="sr-only">{legenda}</caption>
        <thead>
          <tr>
            {detalhe && <th scope="col"><span className="sr-only">Expandir</span></th>}
            {colunas.map((coluna) => <th key={coluna.id} scope="col" className={`${CABECALHO} ${coluna.className ?? ''}`}>{coluna.cabecalho}</th>)}
            {acaoLinha && <th scope="col" className={`${CABECALHO} ${alinharAcoes === 'centro' ? 'text-center' : 'text-right'} print:hidden`}>Ações</th>}
          </tr>
        </thead>
        <tbody>
          {linhas.map((linha) => (
            <LinhaTabela key={chaveLinha(linha)} linha={linha} colunas={colunas} detalhe={detalhe} acaoLinha={acaoLinha} alinharAcoes={alinharAcoes}
              nome={nomeLinha ? nomeLinha(linha) : 'linha'} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
