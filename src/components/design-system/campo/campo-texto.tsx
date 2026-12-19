import { type ComponentProps, type ReactNode, useId } from 'react'
import { MensagemCampo } from './mensagem-campo'
import { MolduraCampo } from './moldura-campo'

type PropsCampoTexto = Omit<ComponentProps<'input'>, 'id'> & {
  rotulo: string
  ajuda?: string
  erro?: string
  fim?: ReactNode
}

export function CampoTexto({ rotulo, ajuda, erro, fim, className, ...props }: PropsCampoTexto) {
  const id = useId()
  const idMensagem = `${id}-mensagem`
  return (
    <div className={className}>
      <MolduraCampo id={id} rotulo={rotulo} fim={fim} invalido={Boolean(erro)} desabilitado={props.disabled}>
        <input
          {...props}
          id={id}
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ?? ajuda ? idMensagem : undefined}
          className="text-corpo placeholder:text-muted-foreground w-full bg-transparent outline-none disabled:cursor-not-allowed"
        />
      </MolduraCampo>
      <MensagemCampo id={idMensagem} ajuda={ajuda} erro={erro} />
    </div>
  )
}
