import { Botao, CampoTexto } from '@/components/design-system'
import { CampoSenha } from './campo-senha'

// Só visual: o envio ainda não autentica nem navega.
export function FormularioLogin() {
  return (
    <form className="w-full max-w-sm" onSubmit={(evento) => evento.preventDefault()}>
      <h1 className="text-titulo-pagina">Acesse sua conta</h1>
      <p className="text-corpo text-muted-foreground mt-2">Entre com seu usuário e senha para acompanhar os indicadores.</p>
      <div className="mt-8 space-y-4">
        <CampoTexto rotulo="Usuário" name="usuario" autoComplete="username" autoCapitalize="none" spellCheck={false} />
        <CampoSenha />
      </div>
      <Botao type="submit" tamanho="grande" className="mt-6 w-full">Entrar</Botao>
    </form>
  )
}
