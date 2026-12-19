import { Botao } from '@/components/design-system'
import { IconeTemaClaro, IconeTemaEscuro } from '@/components/icons'
import type { Tema } from '../types/tema'

type PropsSeletorTema = { tema: Tema; aoAlternar: () => void }

export function SeletorTema({ tema, aoAlternar }: PropsSeletorTema) {
  const escuro = tema === 'escuro'
  const Icone = escuro ? IconeTemaEscuro : IconeTemaClaro
  return (
    <Botao variante="secundario" tamanho="pequeno" aria-pressed={escuro} onClick={aoAlternar}>
      <Icone aria-hidden />
      Tema escuro da página
    </Botao>
  )
}
