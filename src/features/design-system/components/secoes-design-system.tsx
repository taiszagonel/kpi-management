import type { ValoresTokens } from '../types/tema'
import { SecaoBotoes } from './secao-botoes'
import { SecaoCartao } from './secao-cartao'
import { SecaoContraste } from './secao-contraste'
import { SecaoCores } from './secao-cores'
import { SecaoLogo } from './secao-logo'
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
      <SecaoCartao />
      <SecaoLogo />
    </>
  )
}
