import { Cartao, Totalizador, Totalizadores } from '@/components/design-system'
import { Secao } from './secao'

const COMPARACAO = 'vs. período anterior'

function Indicadores() {
  return (
    <Totalizadores>
      <Totalizador rotulo="Gasto total" valor="R$ 128.400" comparacao={COMPARACAO}
        variacao={{ valor: '14,6%', direcao: 'alta', avaliacao: 'desfavoravel' }} />
      <Totalizador rotulo="Conversões" valor="9.842" comparacao={COMPARACAO}
        variacao={{ valor: '8,3%', direcao: 'alta', avaliacao: 'favoravel' }} />
      <Totalizador rotulo="Custo por aquisição" valor="R$ 13,05" comparacao={COMPARACAO}
        variacao={{ valor: '5,8%', direcao: 'queda', avaliacao: 'favoravel' }} />
      <Totalizador rotulo="Custo por clique" valor="R$ 8,205" comparacao={COMPARACAO}
        variacao={{ valor: '4,2%', direcao: 'queda', avaliacao: 'desfavoravel' }} />
      <Totalizador rotulo="Retorno sobre anúncios" valor="4,27x" comparacao={COMPARACAO}
        variacao={{ valor: '0,0%', direcao: 'alta', avaliacao: 'neutra' }} />
    </Totalizadores>
  )
}

export function SecaoTotalizadores() {
  return (
    <Secao id="totalizadores" titulo="Totalizadores">
      <p className="text-corpo text-muted-foreground mb-4">
        Faixa de indicadores sem moldura própria. A seta mostra a direção; a cor, se a variação é boa ou ruim.
      </p>
      <Cartao titulo="Dentro do cartão"><Indicadores /></Cartao>
      <div className="mt-4" data-demo="fora-do-cartao"><Indicadores /></div>
    </Secao>
  )
}
