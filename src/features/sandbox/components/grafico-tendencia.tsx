import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CLASSE_EIXOS } from '@/components/design-system/graficos/estilo-grafico'
import { prefereMovimentoReduzido } from '@/components/design-system/graficos/movimento-reduzido'
import type { PropsVarianteEvolucao } from '../types/evolucao'
import { escalaEvolucao } from '../utils/escala-evolucao'
import { RotuloUltimoPonto } from './rotulo-ultimo-ponto'
import { TooltipEvolucao } from './tooltip-evolucao'

const EIXO = { tick: { fill: 'var(--muted-foreground)' }, tickLine: false, axisLine: false } as const
const CURSOR = { stroke: 'var(--muted-foreground)', strokeDasharray: '3 3' }
const PONTO_ATIVO = { r: 6, fill: 'var(--grafico-1)', stroke: 'var(--card)', strokeWidth: 2 }

/** Linha suave do realizado sobre a faixa "na meta", com a meta tracejada. */
export function GraficoTendencia(props: PropsVarianteEvolucao) {
  const { pontos, meta, menorMelhor, formatarValor } = props
  const { dominio, marcas } = escalaEvolucao(pontos, meta)
  const [base, topo] = dominio
  const ultimo = pontos[pontos.length - 1]
  return (
    <div aria-hidden="true" className={`${CLASSE_EIXOS} h-72`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={pontos} margin={{ top: 44, right: 16, bottom: 0, left: 0 }} accessibilityLayer={false}>
          <CartesianGrid vertical={false} strokeDasharray="2 4" />
          <ReferenceArea y1={menorMelhor ? base : meta} y2={menorMelhor ? meta : topo} fill="var(--sucesso)" fillOpacity={0.07} ifOverflow="hidden"
            label={{ value: 'Zona da meta', position: menorMelhor ? 'insideBottomLeft' : 'insideTopLeft', fill: 'var(--sucesso)', fontSize: 12 }} />
          <XAxis dataKey="rotulo" {...EIXO} tickMargin={10} minTickGap={16} interval="preserveStartEnd" padding={{ left: 12, right: 12 }} />
          <YAxis {...EIXO} width={84} domain={dominio} ticks={marcas} tickFormatter={formatarValor} />
          <ReferenceLine y={meta} stroke="var(--grafico-meta)" strokeWidth={1.5} strokeDasharray="6 4"
            label={{ value: `Meta ${formatarValor(meta)}`, position: 'insideBottomRight', fill: 'var(--foreground)', fontSize: 12 }} />
          <Tooltip cursor={CURSOR} content={({ active, label }) => <TooltipEvolucao {...props} active={active} label={label} />} />
          <Line dataKey="realizado" type="monotone" stroke="var(--grafico-1)" strokeWidth={2.5} dot={false} activeDot={PONTO_ATIVO}
            label={<RotuloUltimoPonto total={pontos.length} texto={formatarValor(ultimo.realizado)} />} isAnimationActive={!prefereMovimentoReduzido()} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
