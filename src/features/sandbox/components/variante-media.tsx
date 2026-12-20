import { Bar, BarChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CLASSE_EIXOS, ESTILO_TOOLTIP, formatarNoTooltip } from '@/components/design-system/graficos/estilo-grafico'
import { prefereMovimentoReduzido } from '@/components/design-system/graficos/movimento-reduzido'
import type { PropsVariante } from '../types/saldo'
import { formatarMes, resumirSaldos } from '../utils/resumo-saldos'

const REALCE = { fill: 'var(--foreground)', fillOpacity: 0.05 }

function ColunasComMedia({ saldos, formatarValor, media }: PropsVariante & { media: number }) {
  const itens = saldos.map(({ competencia, valor }) => ({ nome: formatarMes(competencia), valor }))
  return (
    <div aria-hidden="true" className={`${CLASSE_EIXOS} h-72`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={itens} margin={{ top: 8, right: 48, bottom: 0, left: 0 }} accessibilityLayer={false}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="nome" tick={{ fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} tickMargin={8} minTickGap={8} />
          <YAxis width={80} tick={{ fill: 'var(--muted-foreground)' }} tickLine={false} axisLine={false} tickFormatter={formatarValor} />
          <Tooltip cursor={REALCE} contentStyle={ESTILO_TOOLTIP} formatter={formatarNoTooltip(formatarValor)} />
          <Bar dataKey="valor" name="Realizado do mês" fill="var(--grafico-barra)" maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={!prefereMovimentoReduzido()} />
          <ReferenceLine y={0} stroke="var(--muted-foreground)" />
          <ReferenceLine y={media} stroke="var(--grafico-meta)" strokeWidth={1.5} strokeDasharray="6 4"
            label={{ value: 'Média', position: 'right', fill: 'var(--foreground)' }} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

/** Variante B: leitura analítica, com escala, linha da média e os totais do período. */
export function VarianteMedia({ saldos, formatarValor }: PropsVariante) {
  const { total, media, melhor } = resumirSaldos(saldos)
  const numeros = [
    { rotulo: 'Total do período', valor: formatarValor(total) },
    { rotulo: 'Média por competência', valor: formatarValor(media) },
    { rotulo: `Maior valor, ${formatarMes(melhor.competencia)}`, valor: formatarValor(melhor.valor) },
  ]
  return (
    <>
      <dl className="mb-6 grid gap-4 sm:grid-cols-3">
        {numeros.map(({ rotulo, valor }) => (
          <div key={rotulo}>
            <dt className="text-nota text-muted-foreground">{rotulo}</dt>
            <dd className="text-titulo-secao">{valor}</dd>
          </div>
        ))}
      </dl>
      <ColunasComMedia saldos={saldos} formatarValor={formatarValor} media={media} />
    </>
  )
}
