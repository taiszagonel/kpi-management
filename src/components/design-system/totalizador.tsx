import { EtiquetaVariacao, type Variacao } from './etiqueta-variacao'

type PropsTotalizador = {
  rotulo: string
  valor: string
  variacao?: Variacao
  comparacao?: string
}

export function Totalizador({ rotulo, valor, variacao, comparacao }: PropsTotalizador) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className="text-corpo text-muted-foreground break-words">{rotulo}</span>
      <span className="text-indicador break-words tabular-nums">{valor}</span>
      {(variacao || comparacao) && (
        <span className="flex flex-wrap items-center gap-2">
          {variacao && <EtiquetaVariacao {...variacao} />}
          {comparacao && <span className="text-nota text-muted-foreground">{comparacao}</span>}
        </span>
      )}
    </div>
  )
}
