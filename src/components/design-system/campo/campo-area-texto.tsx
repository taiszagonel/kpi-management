import { type ComponentProps, useId } from 'react'
import { MensagemCampo } from './mensagem-campo'
import { MolduraCampo } from './moldura-campo'

type PropsCampoAreaTexto = Omit<ComponentProps<'textarea'>, 'id'> & {
  rotulo: string
  ajuda?: string
  erro?: string
}

export function CampoAreaTexto({ rotulo, ajuda, erro, className, rows = 3, ...props }: PropsCampoAreaTexto) {
  const id = useId()
  const idMensagem = `${id}-mensagem`
  return (
    <div className={className}>
      <MolduraCampo id={id} rotulo={rotulo} invalido={Boolean(erro)} desabilitado={props.disabled}>
        <textarea
          {...props}
          id={id}
          rows={rows}
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ?? ajuda ? idMensagem : undefined}
          className="text-corpo placeholder:text-muted-foreground w-full resize-y bg-transparent outline-none disabled:cursor-not-allowed"
        />
      </MolduraCampo>
      <MensagemCampo id={idMensagem} ajuda={ajuda} erro={erro} />
    </div>
  )
}
