import { type ReactNode, useMemo, useState } from 'react'
import { CabecalhoOrdenavel } from './cabecalho-ordenavel'
import { LinhaTabela } from './linha-tabela'
import { ordenarLinhas } from './ordenar-linhas'
import type { ColunaTabela, Ordenacao } from './tipos'

type PropsTabela<T> = {
  legenda: string
  colunas: ColunaTabela<T>[]
  linhas: T[]
  chaveLinha: (linha: T) => string
  nomeLinha?: (linha: T) => string
  detalhe?: (linha: T) => ReactNode
  acaoLinha?: (linha: T) => ReactNode
  mensagemVazia: string
}

function alternar(atual: Ordenacao | null, colunaId: string): Ordenacao {
  const crescente = atual?.colunaId === colunaId && atual.direcao === 'crescente'
  return { colunaId, direcao: crescente ? 'decrescente' : 'crescente' }
}

export function Tabela<T>({ legenda, colunas, linhas, chaveLinha, nomeLinha, detalhe, acaoLinha, mensagemVazia }: PropsTabela<T>) {
  const [ordenacao, setOrdenacao] = useState<Ordenacao | null>(null)
  const valor = colunas.find((coluna) => coluna.id === ordenacao?.colunaId)?.valorOrdenacao
  const visiveis = useMemo(
    () => (ordenacao && valor ? ordenarLinhas(linhas, valor, ordenacao.direcao) : linhas),
    [linhas, ordenacao, valor],
  )
  if (linhas.length === 0) return <p className="text-corpo text-muted-foreground py-8 text-center">{mensagemVazia}</p>
  return (
    <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label={legenda}>
      <table className="w-full min-w-[40rem] border-collapse text-left">
        <caption className="sr-only">{legenda}</caption>
        <thead>
          <tr>
            {detalhe && <th scope="col"><span className="sr-only">Expandir</span></th>}
            {colunas.map((coluna) => <Cabecalho key={coluna.id} coluna={coluna} ordenacao={ordenacao} aoOrdenar={(id) => setOrdenacao(alternar(ordenacao, id))} />)}
            {acaoLinha && <th scope="col" className="text-rotulo text-muted-foreground py-3 pr-4 text-right font-normal">Ações</th>}
          </tr>
        </thead>
        <tbody>
          {visiveis.map((linha) => (
            <LinhaTabela key={chaveLinha(linha)} linha={linha} colunas={colunas} detalhe={detalhe} acaoLinha={acaoLinha}
              nome={nomeLinha ? nomeLinha(linha) : 'linha'} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

type PropsCabecalho<T> = { coluna: ColunaTabela<T>; ordenacao: Ordenacao | null; aoOrdenar: (id: string) => void }

function Cabecalho<T>({ coluna, ordenacao, aoOrdenar }: PropsCabecalho<T>) {
  const classe = 'py-3 pr-4 font-normal'
  if (!coluna.valorOrdenacao) return <th scope="col" className={`${classe} text-rotulo text-muted-foreground`}>{coluna.cabecalho}</th>
  const direcao = ordenacao?.colunaId === coluna.id ? ordenacao.direcao : undefined
  return <CabecalhoOrdenavel cabecalho={coluna.cabecalho} direcao={direcao} aoOrdenar={() => aoOrdenar(coluna.id)} className={classe} />
}
