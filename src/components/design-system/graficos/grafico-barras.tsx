import { useId } from 'react'
import { DesenhoBarras } from './desenho-barras'
import { limparId } from './estilo-grafico'
import { GraficoVazio } from './grafico-vazio'
import { TabelaEquivalente } from './tabela-equivalente'
import type { Formatador, ItemBarra } from './tipos'

type PropsGraficoBarras = {
  titulo: string
  medida: string
  itens: ItemBarra[]
  formatarValor: Formatador
  mensagemVazia: string
}

function textoDoValor(item: ItemBarra, formatarValor: Formatador) {
  const valor = formatarValor(item.valor)
  return item.rotuloDestaque ? `${valor} (${item.rotuloDestaque})` : valor
}

export function GraficoBarras({ titulo, medida, itens, formatarValor, mensagemVazia }: PropsGraficoBarras) {
  const prefixo = limparId(useId())
  if (itens.length === 0) return <GraficoVazio mensagem={mensagemVazia} />
  const linhas = itens.map((item) => ({ rotulo: item.nome, valores: [textoDoValor(item, formatarValor)] }))
  return (
    <figure aria-label={titulo}>
      <DesenhoBarras prefixo={prefixo} medida={medida} itens={itens} formatarValor={formatarValor} />
      <TabelaEquivalente titulo={titulo} colunas={['Categoria', medida]} linhas={linhas} />
    </figure>
  )
}
