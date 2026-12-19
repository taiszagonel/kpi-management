import logoAzul from '@/assets/logos/logo-azul.svg'
import logoBranco from '@/assets/logos/logo-branco.svg'
import logoColorido from '@/assets/logos/logo-colorido.svg'
import logoFiBranco from '@/assets/logos/logo-fi-branco.svg'
import logoFiPreto from '@/assets/logos/logo-fi-preto.svg'
import logoNegativoAzul from '@/assets/logos/logo-negativo-azul.svg'
import logoPreto from '@/assets/logos/logo-preto.svg'

export const VERSOES_LOGO = {
  preto: logoPreto,
  branco: logoBranco,
  colorido: logoColorido,
  azul: logoAzul,
  'negativo-azul': logoNegativoAzul,
}

export const VERSOES_LOGO_REDUZIDO = { preto: logoFiPreto, branco: logoFiBranco }

export type VersaoLogo = keyof typeof VERSOES_LOGO
