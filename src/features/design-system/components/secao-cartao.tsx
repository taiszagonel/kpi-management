import { Botao, Cartao } from '@/components/design-system'
import { IconeExpandir, IconeInsight } from '@/components/icons'
import { Secao } from './secao'

const ACOES = (
  <>
    <Botao variante="fantasma" tamanho="icone" aria-label="Ver insight"><IconeInsight aria-hidden /></Botao>
    <Botao variante="fantasma" tamanho="icone" aria-label="Expandir"><IconeExpandir aria-hidden /></Botao>
  </>
)

export function SecaoCartao() {
  return (
    <Secao id="cartao" titulo="Cartão">
      <p className="text-corpo text-muted-foreground mb-4">
        Moldura de totalizadores, gráficos e tabelas. Título e ações são opcionais; o título nomeia a região.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <Cartao titulo="Receita do mês" acoes={ACOES}>
          <p className="text-corpo text-muted-foreground">R$ 128.400,00 até hoje.</p>
        </Cartao>
        <Cartao titulo="Somente título">
          <p className="text-corpo text-muted-foreground">Sem ações no cabeçalho.</p>
        </Cartao>
        <Cartao className="md:col-span-2">
          <p className="text-corpo text-muted-foreground">Sem título nem ações: só o conteúdo.</p>
        </Cartao>
      </div>
    </Secao>
  )
}
