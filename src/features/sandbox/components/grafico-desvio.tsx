import { Bar, BarChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CLASSE_EIXOS } from '@/components/design-system/graficos/estilo-grafico'
import { prefereMovimentoReduzido } from '@/components/design-system/graficos/movimento-reduzido'
import type { PropsVarianteEvolucao } from '../types/evolucao'
import { escalaDesvio } from '../utils/escala-evolucao'
import { atingimento, formatarVariacao } from '../utils/resumo-evolucao'
import { PirulitoDesvio } from './pirulito-desvio'
import { TooltipEvolucao } from './tooltip-evolucao'

const EIXO = { tick: { fill: 'var(--muted-foreground)' }, tickLine: false, axisLine: false } as const
const REALCE = { fill: 'var(--foreground)', fillOpacity: 0.04, stroke: 'none' }

/** Quanto cada período ficou acima ou abaixo da meta, em %, já considerando a polaridade. */
export function GraficoDesvio(props: PropsVarianteEvolucao) {
  const { pontos, meta, menorMelhor } = props
  const dados = pontos.map(({ rotulo, realizado }) => ({ rotulo, desvio: atingimento(realizado, { meta, menorMelhor }) - 100 }))
  const { dominio, marcas } = escalaDesvio(dados.map(({ desvio }) => desvio))
  return (
    <div aria-hidden="true" className={`${CLASSE_EIXOS} h-72`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={dados} margin={{ top: 12, right: 16, bottom: 0, left: 0 }} accessibilityLayer={false}>
          <CartesianGrid vertical={false} strokeDasharray="2 4" />
          <XAxis dataKey="rotulo" {...EIXO} tickMargin={10} minTickGap={12} interval="preserveStartEnd" />
          <YAxis {...EIXO} width={56} domain={dominio} ticks={marcas} tickFormatter={formatarVariacao} />
          <ReferenceLine y={0} stroke="var(--grafico-meta)" strokeWidth={2}
            label={{ value: 'Meta', position: 'insideTopRight', fill: 'var(--foreground)', fontSize: 12 }} />
          <Tooltip cursor={REALCE} content={({ active, label }) => <TooltipEvolucao {...props} active={active} label={label} />} />
          <Bar dataKey="desvio" isAnimationActive={!prefereMovimentoReduzido()}
            shape={({ x, y, width, height, index }) => <PirulitoDesvio x={x} y={y} width={width} height={height} desvio={dados[index].desvio} />} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
