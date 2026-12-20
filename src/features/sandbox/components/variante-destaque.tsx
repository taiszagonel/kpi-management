import { Bar, BarChart, Cell, LabelList, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CLASSE_EIXOS, ESTILO_TOOLTIP, formatarNoTooltip } from '@/components/design-system/graficos/estilo-grafico'
import { prefereMovimentoReduzido } from '@/components/design-system/graficos/movimento-reduzido'
import type { PropsVariante } from '../types/saldo'
import { compararComAnterior, formatarMes } from '../utils/resumo-saldos'
import { Diferenca } from './diferenca'
import { FaixaRolavel } from './faixa-rolavel'
import { RotuloColuna } from './rotulo-coluna'

const MAXIMO_COM_ROTULOS = 12
const LARGURA_COM_ROTULO = 80
const LARGURA_SEM_ROTULO = 40
const ESPACO_ROTULO = 24

function ColunasDestaque({ saldos, formatarValor }: PropsVariante) {
  const itens = saldos.map(({ competencia, valor }) => ({ nome: formatarMes(competencia), valor }))
  const ultimo = itens.length - 1
  const rotular = itens.length <= MAXIMO_COM_ROTULOS
  const espacoAbaixo = saldos.some(({ valor }) => valor < 0) ? ESPACO_ROTULO : 0
  return (
    <FaixaRolavel key={itens.length} larguraMinima={itens.length * (rotular ? LARGURA_COM_ROTULO : LARGURA_SEM_ROTULO)}>
      <div aria-hidden="true" className={`${CLASSE_EIXOS} h-64`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={itens} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} accessibilityLayer={false}>
            <XAxis dataKey="nome" tick={{ fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} tickMargin={8} minTickGap={8} />
            <YAxis hide padding={{ top: ESPACO_ROTULO, bottom: espacoAbaixo }} />
            <ReferenceLine y={0} stroke="var(--border)" />
            <Tooltip cursor={false} contentStyle={ESTILO_TOOLTIP} formatter={formatarNoTooltip(formatarValor)} />
            <Bar dataKey="valor" name="Realizado do mês" maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={!prefereMovimentoReduzido()}>
              {itens.map(({ nome }, indice) => (
                <Cell key={nome} fill={indice === ultimo ? 'var(--grafico-meta)' : 'var(--grafico-barra)'} fillOpacity={indice === ultimo ? 1 : 0.35} />
              ))}
              {rotular && <LabelList dataKey="valor" content={<RotuloColuna formatarValor={formatarValor} />} />}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </FaixaRolavel>
  )
}

/** Variante A: o mês mais recente abre o card em número grande e em amarelo no gráfico. */
export function VarianteDestaque({ saldos, formatarValor }: PropsVariante) {
  const ultimo = saldos[saldos.length - 1]
  return (
    <>
      <p className="text-nota text-muted-foreground">{`Competência mais recente, ${formatarMes(ultimo.competencia)}`}</p>
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3">
        <p className="text-indicador">{formatarValor(ultimo.valor)}</p>
        <Diferenca comparacao={compararComAnterior(saldos, saldos.length - 1)} formatarValor={formatarValor} />
      </div>
      <ColunasDestaque saldos={saldos} formatarValor={formatarValor} />
    </>
  )
}
