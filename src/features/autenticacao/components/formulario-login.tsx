import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Botao, CampoTexto } from '@/components/design-system'
import { type DadosLogin, loginSchema } from '../schemas/login-schema'
import { CampoSenha } from './campo-senha'

type PropsFormulario = { aoEntrar: (usuario: string, senha: string) => boolean }

export function FormularioLogin({ aoEntrar }: PropsFormulario) {
  const [recusado, definirRecusado] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<DadosLogin>({ resolver: zodResolver(loginSchema) })
  const enviar = ({ usuario, senha }: DadosLogin) => definirRecusado(!aoEntrar(usuario, senha))
  return (
    <form noValidate className="w-full max-w-sm" onSubmit={handleSubmit(enviar)}>
      <h1 className="text-titulo-pagina">Acesse sua conta</h1>
      <p className="text-corpo text-muted-foreground mt-2">Entre com seu usuário e senha para acompanhar os indicadores.</p>
      <div className="mt-8 space-y-4">
        <CampoTexto rotulo="Usuário" autoComplete="username" autoCapitalize="none" spellCheck={false} erro={errors.usuario?.message} {...register('usuario')} />
        <CampoSenha erro={errors.senha?.message} {...register('senha')} />
      </div>
      {recusado && <p role="alert" className="text-corpo text-destructive mt-4">Usuário ou senha inválidos.</p>}
      <Botao type="submit" tamanho="grande" className="mt-6 w-full">Entrar</Botao>
    </form>
  )
}
