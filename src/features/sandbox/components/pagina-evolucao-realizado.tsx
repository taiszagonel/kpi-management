import { useState } from 'react'
import { formatarValorKpi } from '@/features/kpis'
import { cn } from '@/lib/utils'
import { CENARIOS_EVOLUCAO } from '../dados/cenarios-evolucao'
import { ControlesSandbox } from './controles-sandbox'
import { MolduraEvolucao } from './moldura-evolucao'
import { VarianteColunas } from './variante-colunas'
import { VarianteDesvio } from './variante-desvio'
import { VarianteTendencia } from './variante-tendencia'

const VARIANTES = [
  { nome: 'Alternativa A: tendência com zona da meta', descricao: 'Linha suave sobre a faixa em que a meta é atingida, com o período mais recente em destaque.', Variante: VarianteTendencia },
  { nome: 'Alternativa B: colunas contra a meta', descricao: 'Uma coluna por período, sólida na meta e hachurada fora dela, com a contagem de acertos.', Variante: VarianteColunas },
  { nome: 'Alternativa C: desvio da meta', descricao: 'Quanto cada período ficou acima ou abaixo da meta, em %, com a meta como linha zero.', Variante: VarianteDesvio },
]

export function PaginaEvolucaoRealizado() {
  const [idCenario, setIdCenario] = useState(CENARIOS_EVOLUCAO[0].id)
  const [escuro, setEscuro] = useState(false)
  const cenario = CENARIOS_EVOLUCAO.find(({ id }) => id === idCenario) ?? CENARIOS_EVOLUCAO[0]
  const formatarValor = (valor: number) => formatarValorKpi(valor, cenario.unidade)
  return (
    <>
      <h1 className="text-titulo-pagina">Evolução do realizado</h1>
      <p className="text-corpo text-muted-foreground">Três alternativas para o gráfico do relatório do KPI, com dados fictícios.</p>
      <ControlesSandbox cenarios={CENARIOS_EVOLUCAO} cenario={idCenario} escuro={escuro} aoTrocarCenario={setIdCenario} aoAlternarTema={() => setEscuro(!escuro)} />
      <div className={cn('bg-background text-foreground grid gap-10', escuro && 'dark rounded-painel p-4 sm:p-6')}>
        {VARIANTES.map((variante) => (
          <MolduraEvolucao key={variante.nome} {...variante} pontos={cenario.pontos} meta={cenario.meta}
            menorMelhor={cenario.menorMelhor} formatarValor={formatarValor} />
        ))}
      </div>
    </>
  )
}
