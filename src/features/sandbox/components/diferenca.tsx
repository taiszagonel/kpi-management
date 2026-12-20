import type { compararComAnterior } from '../utils/resumo-saldos'
import { formatarMes } from '../utils/resumo-saldos'

type PropsDiferenca = {
  comparacao: ReturnType<typeof compararComAnterior>
  formatarValor: (valor: number) => string
}

/** Em cor neutra: se subir é bom ou ruim depende da polaridade do KPI. */
export function Diferenca({ comparacao, formatarValor }: PropsDiferenca) {
  if (!comparacao) return <p className="text-nota text-muted-foreground">Primeira competência com ajuste</p>
  const { diferenca, anterior } = comparacao
  const sinal = diferenca < 0 ? '−' : '+'
  return (
    <p className="text-nota text-muted-foreground">
      <strong className="text-foreground font-semibold">{`${sinal}${formatarValor(Math.abs(diferenca))}`}</strong>
      {` em relação a ${formatarMes(anterior)}`}
    </p>
  )
}
