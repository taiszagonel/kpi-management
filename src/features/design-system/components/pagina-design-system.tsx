import { useTokens } from '../hooks/use-tokens'
import { NavegacaoSecoes } from './navegacao-secoes'
import { SecoesDesignSystem } from './secoes-design-system'
import { SeletorTema } from './seletor-tema'

export function PaginaDesignSystem() {
  const { tema, valores, definirArea, alternarTema } = useTokens()
  return (
    <>
      <h1 className="text-titulo-pagina">Design system</h1>
      <div className="mt-4 mb-6 flex flex-wrap items-center justify-between gap-3">
        <NavegacaoSecoes />
        <SeletorTema tema={tema} aoAlternar={alternarTema} />
      </div>
      <div
        ref={definirArea}
        data-testid="area-tema"
        className={`${tema === 'escuro' ? 'dark ' : ''}bg-background text-foreground rounded-painel grid gap-8 border p-4 sm:p-6`}
      >
        <SecoesDesignSystem valores={valores} />
      </div>
    </>
  )
}
