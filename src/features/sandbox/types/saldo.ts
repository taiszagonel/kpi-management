export type Saldo = { competencia: string; valor: number }

export type PropsVariante = { saldos: Saldo[]; formatarValor: (valor: number) => string }
