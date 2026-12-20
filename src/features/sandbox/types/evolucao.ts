export type PontoEvolucao = { rotulo: string; realizado: number }

export type CenarioEvolucao = {
  id: string
  nome: string
  unidade: string
  meta: number
  menorMelhor: boolean
  pontos: PontoEvolucao[]
}

export type PropsVarianteEvolucao = {
  pontos: PontoEvolucao[]
  meta: number
  menorMelhor: boolean
  formatarValor: (valor: number) => string
}
