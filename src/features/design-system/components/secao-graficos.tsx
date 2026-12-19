import { Cartao } from '@/components/design-system'
import { GraficoArea, GraficoBarras, type ItemBarra, type SerieGrafico } from '@/components/design-system/graficos'
import { Secao } from './secao'

const CATEGORIAS = ['1 dez', '8 dez', '15 dez', '22 dez', '31 dez']
const SERIES: SerieGrafico[] = [
  { id: 'pago', nome: 'Pago', valores: [1200, 1500, 900, 1700, 1400] },
  { id: 'organico', nome: 'Orgânico', valores: [600, 800, 700, 1000, 650] },
]
const CANAIS: ItemBarra[] = [
  { id: 'meta', nome: 'Meta', valor: 230 },
  { id: 'google', nome: 'Google', valor: 280 },
  { id: 'tiktok', nome: 'TikTok', valor: 430, destaque: true, rotuloDestaque: '+24,3%' },
  { id: 'linkedin', nome: 'LinkedIn', valor: 330 },
  { id: 'email', nome: 'E-mail', valor: 140 },
]
const MOEDA = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const NUMERO = new Intl.NumberFormat('pt-BR')

export function SecaoGraficos() {
  return (
    <Secao id="graficos" titulo="Gráficos">
      <p className="text-corpo text-muted-foreground mb-4">
        Sem moldura própria: o Cartão dá a moldura. Cada gráfico tem uma tabela equivalente para leitor de tela.
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        <Cartao titulo="Tendência de tráfego">
          <div data-demo="grafico-area">
            <GraficoArea titulo="Tendência de tráfego" categorias={CATEGORIAS} series={SERIES}
              formatarValor={(valor) => `${NUMERO.format(valor)} visitas`} mensagemVazia="Sem dados no período." />
          </div>
        </Cartao>
        <Cartao titulo="Gasto por canal">
          <div data-demo="grafico-barras">
            <GraficoBarras titulo="Gasto por canal" medida="Gasto" itens={CANAIS}
              formatarValor={(valor) => MOEDA.format(valor)} mensagemVazia="Sem canais no período." />
          </div>
        </Cartao>
      </div>
    </Secao>
  )
}
