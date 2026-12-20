import { type ComponentProps, useState } from 'react'
import { Botao, CampoTexto } from '@/components/design-system'
import { IconeMostrarSenha, IconeOcultarSenha } from '@/components/icons'

type PropsCampoSenha = Omit<ComponentProps<'input'>, 'type'> & { erro?: string }

export function CampoSenha(props: PropsCampoSenha) {
  const [visivel, setVisivel] = useState(false)
  const Icone = visivel ? IconeOcultarSenha : IconeMostrarSenha
  return (
    <CampoTexto
      rotulo="Senha"
      type={visivel ? 'text' : 'password'}
      autoComplete="current-password"
      {...props}
      fim={
        <Botao
          variante="fantasma"
          tamanho="icone"
          aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
          onClick={() => setVisivel(!visivel)}
        >
          <Icone />
        </Botao>
      }
    />
  )
}
