import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { CampoTexto } from '@/components/design-system'
import { type ItemAuxiliarFormulario, criarItemAuxiliarSchema } from '../schemas/item-auxiliar-schema'

export const ID_FORMULARIO_AUXILIAR = 'formulario-cadastro-auxiliar'

type Props = { rotuloCampo: string; textoInicial?: string; aoSalvar: (texto: string) => void }

export function FormularioCadastroAuxiliar({ rotuloCampo, textoInicial = '', aoSalvar }: Props) {
  const schema = useMemo(() => criarItemAuxiliarSchema(rotuloCampo), [rotuloCampo])
  const { register, handleSubmit, formState } = useForm<ItemAuxiliarFormulario>({
    resolver: zodResolver(schema),
    defaultValues: { texto: textoInicial },
  })
  return (
    <form id={ID_FORMULARIO_AUXILIAR} noValidate onSubmit={handleSubmit(({ texto }) => aoSalvar(texto))}>
      <CampoTexto rotulo={rotuloCampo} erro={formState.errors.texto?.message} {...register('texto')} />
    </form>
  )
}
