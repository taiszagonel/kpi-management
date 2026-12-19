import logoAzul from '@/assets/logos/logo-azul.svg'
import logoBranco from '@/assets/logos/logo-branco.svg'
import logoColorido from '@/assets/logos/logo-colorido.svg'
import logoNegativoAzul from '@/assets/logos/logo-negativo-azul.svg'
import logoPreto from '@/assets/logos/logo-preto.svg'

export const VERSOES_LOGO = {
  preto: logoPreto,
  branco: logoBranco,
  colorido: logoColorido,
  azul: logoAzul,
  'negativo-azul': logoNegativoAzul,
}

export type VersaoLogo = keyof typeof VERSOES_LOGO
