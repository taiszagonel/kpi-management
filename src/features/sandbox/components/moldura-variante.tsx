import { type ComponentType, useId } from 'react'
import { Cartao } from '@/components/design-system'
import { GraficoVazio } from '@/components/design-system/graficos/grafico-vazio'
import { TabelaEquivalente } from '@/components/design-system/graficos/tabela-equivalente'
import type { PropsVariante } from '../types/saldo'
import { formatarMes } from '../utils/resumo-saldos'

const TITULO_CARD = 'Realizado por competência'

type PropsMoldura = PropsVariante & { nome: string; descricao: string; Variante: ComponentType<PropsVariante> }

export function MolduraVariante({ nome, descricao, Variante, saldos, formatarValor }: PropsMoldura) {
  const idTitulo = useId()
  const linhas = saldos.map(({ competencia, valor }) => ({ rotulo: formatarMes(competencia), valores: [formatarValor(valor)] }))
  return (
    <section aria-labelledby={idTitulo} className="relative min-w-0">
      <h2 id={idTitulo} className="text-titulo-secao">{nome}</h2>
      <p className="text-corpo text-muted-foreground mb-3">{descricao}</p>
      <Cartao titulo={TITULO_CARD}>
        {saldos.length === 0 ? <GraficoVazio mensagem="Nenhum ajuste registrado ainda." /> : (
          <>
            <Variante saldos={saldos} formatarValor={formatarValor} />
            <TabelaEquivalente titulo={TITULO_CARD} colunas={['Competência', 'Realizado do mês']} linhas={linhas} />
          </>
        )}
      </Cartao>
    </section>
  )
}
