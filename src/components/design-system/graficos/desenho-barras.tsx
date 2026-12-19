import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CLASSE_EIXOS, ESTILO_TOOLTIP, formatarNoTooltip } from './estilo-grafico'
import { Hachura } from './hachura'
import { prefereMovimentoReduzido } from './movimento-reduzido'
import { RotuloDestaque } from './rotulo-destaque'
import { LARGURA_TICK, TickCategoria } from './tick-categoria'
import type { Formatador, ItemBarra } from './tipos'

type PropsDesenhoBarras = {
  prefixo: string
  medida: string
  itens: ItemBarra[]
  formatarValor: Formatador
}

const ALTURA_LINHA = 48
const ALTURA_EIXO = 48
const COR = 'var(--grafico-2)'

export function DesenhoBarras({ prefixo, medida, itens, formatarValor }: PropsDesenhoBarras) {
  return (
    <div aria-hidden="true" className={CLASSE_EIXOS} style={{ height: itens.length * ALTURA_LINHA + ALTURA_EIXO }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={itens} layout="vertical" margin={{ top: 24, right: 16 }} accessibilityLayer={false}>
          <Hachura id={`${prefixo}hachura`} cor={COR} />
          <CartesianGrid horizontal={false} />
          <XAxis type="number" tickLine={false} axisLine={false} tickFormatter={formatarValor} />
          <YAxis type="category" dataKey="nome" width={LARGURA_TICK + 8} tickLine={false} axisLine={false}
            tick={<TickCategoria itens={itens} />} />
          <Tooltip cursor={false} contentStyle={ESTILO_TOOLTIP} formatter={formatarNoTooltip(formatarValor)} />
          <Bar dataKey="valor" name={medida} barSize={12} radius={6} isAnimationActive={!prefereMovimentoReduzido()}>
            {itens.map((item) => (
              <Cell key={item.id} fill={item.destaque ? `url(#${prefixo}hachura)` : COR}
                fillOpacity={item.destaque ? 1 : 0.3} />
            ))}
            <LabelList dataKey="valor" content={<RotuloDestaque itens={itens} />} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
