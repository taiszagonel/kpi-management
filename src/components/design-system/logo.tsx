import type { ComponentProps } from 'react'
import { VERSOES_LOGO, VERSOES_LOGO_REDUZIDO, type VersaoLogo } from './logo-versoes'

type PropsLogo = Omit<ComponentProps<'svg'>, 'viewBox'> & {
  fundo?: 'claro' | 'escuro'
  versao?: VersaoLogo
  reduzido?: boolean
}

type Desenho = { area: string; largura: number; altura: number }

// O desenho completo ocupa só esta região do arquivo, que tem 1080 × 1080.
const COMPLETO: Desenho = { area: '118 280 843 590', largura: 1080, altura: 1080 }
// O arquivo reduzido (só "fi") já vem recortado.
const REDUZIDO: Desenho = { area: '0 0 400 592', largura: 400, altura: 592 }

export function Logo({ fundo = 'claro', versao, reduzido = false, ...props }: PropsLogo) {
  const cor = fundo === 'escuro' ? 'branco' : 'preto'
  const arquivo = reduzido ? VERSOES_LOGO_REDUZIDO[cor] : VERSOES_LOGO[versao ?? cor]
  const { area, largura, altura } = reduzido ? REDUZIDO : COMPLETO
  return (
    <svg role="img" aria-label="FI Group" viewBox={area} {...props}>
      <image href={arquivo} width={largura} height={altura} />
    </svg>
  )
}
