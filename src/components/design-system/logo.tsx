import type { ComponentProps } from 'react'
import { VERSOES_LOGO, type VersaoLogo } from './logo-versoes'

type PropsLogo = Omit<ComponentProps<'svg'>, 'viewBox'> & {
  fundo?: 'claro' | 'escuro'
  versao?: VersaoLogo
}

// O desenho ocupa só esta região do arquivo, que tem 1080 × 1080.
const AREA_DO_DESENHO = '118 280 843 590'
const TAMANHO_DO_ARQUIVO = 1080

export function Logo({ fundo = 'claro', versao, ...props }: PropsLogo) {
  const arquivo = VERSOES_LOGO[versao ?? (fundo === 'escuro' ? 'branco' : 'preto')]
  return (
    <svg role="img" aria-label="FI Group" viewBox={AREA_DO_DESENHO} {...props}>
      <image href={arquivo} width={TAMANHO_DO_ARQUIVO} height={TAMANHO_DO_ARQUIVO} />
    </svg>
  )
}
