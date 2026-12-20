import { useState } from 'react'
import { cn } from '@/lib/utils'
import { formatarValorKpi } from '@/features/kpis'
import { CENARIOS } from '../dados/cenarios'
import { ControlesSandbox } from './controles-sandbox'
import { MolduraVariante } from './moldura-variante'
import { VarianteDestaque } from './variante-destaque'
import { VarianteMedia } from './variante-media'
import { VarianteSelecao } from './variante-selecao'

const VARIANTES = [
  { nome: 'Variante A: mês em destaque', descricao: 'O mês mais recente em número grande e em amarelo, com o valor em cada coluna (até 12 meses).', Variante: VarianteDestaque },
  { nome: 'Variante B: análise do período', descricao: 'Total, média e maior valor acima do gráfico, com escala e linha da média.', Variante: VarianteMedia },
  { nome: 'Variante C: mês selecionável', descricao: 'Clique em um mês para ver o valor, a diferença e a soma até ele.', Variante: VarianteSelecao },
]

const formatarReais = (valor: number) => formatarValorKpi(valor, 'R$')

export function PaginaRealizadoCompetencia() {
  const [idCenario, setIdCenario] = useState(CENARIOS[0].id)
  const [escuro, setEscuro] = useState(false)
  const saldos = CENARIOS.find(({ id }) => id === idCenario)?.saldos ?? []
  return (
    <>
      <h1 className="text-titulo-pagina">Realizado por competência</h1>
      <p className="text-corpo text-muted-foreground">Três opções para o card do relatório do KPI, com dados fictícios.</p>
      <ControlesSandbox cenarios={CENARIOS} cenario={idCenario} escuro={escuro} aoTrocarCenario={setIdCenario} aoAlternarTema={() => setEscuro(!escuro)} />
      <div data-testid="area-sandbox" className={cn('bg-background text-foreground grid gap-10', escuro && 'dark rounded-painel p-4 sm:p-6')}>
        {VARIANTES.map((variante) => (
          <MolduraVariante key={variante.nome} {...variante} saldos={saldos} formatarValor={formatarReais} />
        ))}
      </div>
    </>
  )
}
