import type { ValoresTokens } from '../types/tema'
import { SecaoBotoes } from './secao-botoes'
import { SecaoCabecalhoPagina } from './secao-cabecalho-pagina'
import { SecaoCampos } from './secao-campos'
import { SecaoBarraLateral } from './secao-barra-lateral'
import { SecaoCartao } from './secao-cartao'
import { SecaoContraste } from './secao-contraste'
import { SecaoCores } from './secao-cores'
import { SecaoDialogoConfirmacao } from './secao-dialogo-confirmacao'
import { SecaoGaveta } from './secao-gaveta'
import { SecaoGraficos } from './secao-graficos'
import { SecaoLogo } from './secao-logo'
import { SecaoTabela } from './secao-tabela'
import { SecaoTotalizadores } from './secao-totalizadores'
import { SecaoTipografia } from './secao-tipografia'
import { SecaoTokens } from './secao-tokens'

export function SecoesDesignSystem({ valores }: { valores: ValoresTokens }) {
  return (
    <>
      <SecaoCores />
      <SecaoTipografia />
      <SecaoTokens valores={valores} />
      <SecaoContraste valores={valores} />
      <SecaoBotoes />
      <SecaoCampos />
      <SecaoCartao />
      <SecaoTotalizadores />
      <SecaoGraficos />
      <SecaoTabela />
      <SecaoBarraLateral />
      <SecaoCabecalhoPagina />
      <SecaoGaveta />
      <SecaoDialogoConfirmacao />
      <SecaoLogo />
    </>
  )
}
