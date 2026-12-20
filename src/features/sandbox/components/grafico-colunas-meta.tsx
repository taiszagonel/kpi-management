import { useId } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CLASSE_EIXOS, limparId } from '@/components/design-system/graficos/estilo-grafico'
import { Hachura } from '@/components/design-system/graficos/hachura'
import { prefereMovimentoReduzido } from '@/components/design-system/graficos/movimento-reduzido'
import type { PropsVarianteEvolucao } from '../types/evolucao'
import { escalaEvolucao } from '../utils/escala-evolucao'
import { atingiuMeta } from '../utils/resumo-evolucao'
import { TooltipEvolucao } from './tooltip-evolucao'

const EIXO = { tick: { fill: 'var(--muted-foreground)' }, tickLine: false, axisLine: false } as const
const REALCE = { fill: 'var(--foreground)', fillOpacity: 0.05, stroke: 'none' }

/** Colunas sólidas nos períodos na meta e hachuradas nos demais, com a meta tracejada por cima. */
export function GraficoColunasMeta(props: PropsVarianteEvolucao) {
  const { pontos, meta, menorMelhor, formatarValor } = props
  const { dominio, marcas } = escalaEvolucao(pontos, meta, true)
  const idHachura = `hachura${limparId(useId())}`
  return (
    <div aria-hidden="true" className={`${CLASSE_EIXOS} h-72`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={pontos} margin={{ top: 12, right: 16, bottom: 0, left: 0 }} barCategoryGap="28%" accessibilityLayer={false}>
          <Hachura id={idHachura} cor="var(--grafico-barra)" />
          <CartesianGrid vertical={false} strokeDasharray="2 4" />
          <XAxis dataKey="rotulo" {...EIXO} tickMargin={10} minTickGap={12} interval="preserveStartEnd" />
          <YAxis {...EIXO} width={84} domain={dominio} ticks={marcas} tickFormatter={formatarValor} />
          <Tooltip cursor={REALCE} content={({ active, label }) => <TooltipEvolucao {...props} active={active} label={label} />} />
          <Bar dataKey="realizado" maxBarSize={32} radius={[6, 6, 2, 2]} isAnimationActive={!prefereMovimentoReduzido()}>
            {pontos.map(({ rotulo, realizado }) => (
              <Cell key={rotulo} fill={atingiuMeta(realizado, { meta, menorMelhor }) ? 'var(--grafico-barra)' : `url(#${idHachura})`} />
            ))}
          </Bar>
          <ReferenceLine y={meta} stroke="var(--grafico-meta)" strokeWidth={2} strokeDasharray="6 4" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
