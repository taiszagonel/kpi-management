import { useState } from 'react'
import { Botao, CampoTexto } from '@/components/design-system'
import { IconeMostrarSenha, IconeOcultarSenha } from '@/components/icons'

export function CampoSenha() {
  const [visivel, setVisivel] = useState(false)
  const Icone = visivel ? IconeOcultarSenha : IconeMostrarSenha
  return (
    <CampoTexto
      rotulo="Senha"
      name="senha"
      type={visivel ? 'text' : 'password'}
      autoComplete="current-password"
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
