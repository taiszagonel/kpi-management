import { type ComponentProps, type ReactNode, useId } from 'react'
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
  const mensagem = erro ?? ajuda
  return (
    <div className={className}>
      <MolduraCampo id={id} rotulo={rotulo} fim={fim} invalido={Boolean(erro)} desabilitado={props.disabled}>
        <input
          {...props}
          id={id}
          aria-invalid={erro ? true : undefined}
          aria-describedby={mensagem ? idMensagem : undefined}
          className="text-corpo placeholder:text-muted-foreground w-full bg-transparent outline-none disabled:cursor-not-allowed"
        />
      </MolduraCampo>
      {mensagem && (
        <p id={idMensagem} role={erro ? 'alert' : undefined} className={`text-nota mt-1 px-1 ${erro ? 'text-destructive' : 'text-muted-foreground'}`}>
          {mensagem}
        </p>
      )}
    </div>
  )
}
