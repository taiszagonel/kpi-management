import { type ComponentType, useId } from 'react'
import { Cartao } from '@/components/design-system'
import { GraficoVazio } from '@/components/design-system/graficos/grafico-vazio'
import { TabelaEquivalente } from '@/components/design-system/graficos/tabela-equivalente'
import type { PropsVarianteEvolucao } from '../types/evolucao'

const TITULO_CARD = 'Evolução do realizado'

type PropsMoldura = PropsVarianteEvolucao & { nome: string; descricao: string; Variante: ComponentType<PropsVarianteEvolucao> }

export function MolduraEvolucao({ nome, descricao, Variante, ...dados }: PropsMoldura) {
  const idTitulo = useId()
  const linhas = dados.pontos.map(({ rotulo, realizado }) => ({ rotulo, valores: [dados.formatarValor(realizado), dados.formatarValor(dados.meta)] }))
  return (
    <section aria-labelledby={idTitulo} className="relative min-w-0">
      <h2 id={idTitulo} className="text-titulo-secao">{nome}</h2>
      <p className="text-corpo text-muted-foreground mb-3">{descricao}</p>
      <Cartao titulo={TITULO_CARD}>
        {dados.pontos.length === 0 ? <GraficoVazio mensagem="Nenhum ajuste registrado ainda." /> : (
          <>
            <Variante {...dados} />
            <TabelaEquivalente titulo={TITULO_CARD} colunas={['Período', 'Realizado', 'Meta']} linhas={linhas} />
          </>
        )}
      </Cartao>
    </section>
  )
}
