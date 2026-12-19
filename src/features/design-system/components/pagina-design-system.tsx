import { useTokens } from '../hooks/use-tokens'
import { NavegacaoSecoes } from './navegacao-secoes'
import { SecaoBotoes } from './secao-botoes'
import { SecaoContraste } from './secao-contraste'
import { SecaoCores } from './secao-cores'
import { SecaoLogo } from './secao-logo'
import { SecaoTipografia } from './secao-tipografia'
import { SecaoTokens } from './secao-tokens'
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
        <SecaoCores />
        <SecaoTipografia />
        <SecaoTokens valores={valores} />
        <SecaoContraste valores={valores} />
        <SecaoBotoes />
        <SecaoLogo />
      </div>
    </>
  )
}
