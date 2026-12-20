import { useState } from 'react'
import { Cartao } from '@/components/design-system'
import { GraficoVazio } from '@/components/design-system/graficos/grafico-vazio'
import { TabelaEquivalente } from '@/components/design-system/graficos/tabela-equivalente'
import { useLancamentos } from '../hooks/use-lancamentos'
import type { Kpi } from '../types/kpi'
import { type ValorCompetencia, formatarCompetencia, saldosPorCompetencia } from '../utils/competencia'
import { nomeArquivoGrafico } from '../utils/nome-arquivo-grafico'
import { formatarValorExato, formatarValorKpi } from '../utils/formatar-kpi'
import { ehMenorMelhor } from '../utils/polaridade'
import { resumirSaldos } from '../utils/resumo-competencia'
import { BotaoExportarGrafico } from './botao-exportar-grafico'
import { GraficoCompetencias } from './grafico-competencias'
import { PainelCompetencia } from './painel-competencia'

const TITULO = 'Realizado por competência'

function ConteudoCompetencias({ saldos, unidade, menorMelhor }: { saldos: ValorCompetencia[]; unidade: string; menorMelhor: boolean }) {
  const [escolhida, setEscolhida] = useState<string>()
  const encontrada = saldos.findIndex(({ competencia }) => competencia === escolhida)
  const indice = encontrada === -1 ? saldos.length - 1 : encontrada
  const formatarValor = (valor: number) => formatarValorKpi(valor, unidade)
  const formatarExato = (valor: number) => formatarValorExato(valor, unidade)
  const linhas = saldos.map(({ competencia, valor }) => ({ rotulo: formatarCompetencia(competencia), valores: [formatarExato(valor)] }))
  return (
    <div className="relative flex flex-col gap-6 lg:flex-row">
      <GraficoCompetencias saldos={saldos} media={resumirSaldos(saldos).media} indice={indice}
        formatarValor={formatarValor} formatarExato={formatarExato} aoEscolher={setEscolhida} />
      <PainelCompetencia saldos={saldos} indice={indice} formatarValor={formatarValor} menorMelhor={menorMelhor} />
      <TabelaEquivalente titulo={TITULO} colunas={['Competência', 'Realizado do mês']} linhas={linhas} />
    </div>
  )
}

/** Uma coluna por competência com ajuste, com o saldo dos ajustes do mês; a mais recente já vem escolhida. */
export function RealizadoMensalKpi({ kpi }: { kpi: Kpi }) {
  const saldos = saldosPorCompetencia(useLancamentos(kpi.id))
  return (
    <Cartao titulo={TITULO} nivelTitulo={2} className="break-inside-avoid"
      acoes={<BotaoExportarGrafico titulo={TITULO} nomeArquivo={nomeArquivoGrafico(kpi.codigo, TITULO)} desativado={saldos.length === 0} />}>
      {saldos.length === 0
        ? <GraficoVazio mensagem="Nenhum ajuste registrado ainda." />
        : <ConteudoCompetencias saldos={saldos} unidade={kpi.unidade} menorMelhor={ehMenorMelhor(kpi.polaridade)} />}
    </Cartao>
  )
}
