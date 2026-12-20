import { useState } from 'react'
import type { PropsVariante } from '../types/saldo'
import { compararComAnterior, formatarMes, resumirSaldos } from '../utils/resumo-saldos'
import { ColunaSelecionavel } from './coluna-selecionavel'
import { Diferenca } from './diferenca'
import { FaixaRolavel } from './faixa-rolavel'

const LARGURA_MES = 44

function DetalheMes({ saldos, formatarValor, indice }: PropsVariante & { indice: number }) {
  const { competencia, valor } = saldos[indice]
  const acumulado = resumirSaldos(saldos.slice(0, indice + 1)).total
  return (
    <div aria-live="polite" className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 lg:w-64 lg:shrink-0 lg:flex-col lg:items-start lg:justify-center lg:border-l lg:pl-6">
      <div>
        <p className="text-rotulo">{formatarMes(competencia)}</p>
        <p className="text-indicador">{formatarValor(valor)}</p>
        <Diferenca comparacao={compararComAnterior(saldos, indice)} formatarValor={formatarValor} />
      </div>
      <div>
        <p className="text-nota text-muted-foreground">Soma até este mês</p>
        <p className="text-titulo-cartao">{formatarValor(acumulado)}</p>
      </div>
    </div>
  )
}

/** Variante C: cada mês é um botão, e o painel ao lado detalha o escolhido. */
export function VarianteSelecao({ saldos, formatarValor }: PropsVariante) {
  const [escolhida, setEscolhida] = useState<string>()
  const encontrada = saldos.findIndex(({ competencia }) => competencia === escolhida)
  const indice = encontrada === -1 ? saldos.length - 1 : encontrada
  const valores = saldos.map(({ valor }) => valor)
  const escala = { minimo: Math.min(0, ...valores), maximo: Math.max(0, ...valores) }
  return (
    <div className="flex flex-col-reverse gap-6 lg:flex-row">
      <div className="min-w-0 flex-1">
        <FaixaRolavel key={saldos.length} larguraMinima={saldos.length * LARGURA_MES}>
          <div role="group" aria-label="Escolha a competência" className="flex justify-center">
            {saldos.map((saldo, posicao) => (
              <ColunaSelecionavel key={saldo.competencia} saldo={saldo} escala={escala} ativa={posicao === indice}
                valorFormatado={formatarValor(saldo.valor)} aoEscolher={() => setEscolhida(saldo.competencia)} />
            ))}
          </div>
        </FaixaRolavel>
      </div>
      <DetalheMes saldos={saldos} formatarValor={formatarValor} indice={indice} />
    </div>
  )
}
