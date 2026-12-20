import { useNavigate, useSearchParams } from 'react-router'
import { entrar } from '../utils/sessao'
import { destinoSeguro } from '../utils/destino'
import { FormularioLogin } from './formulario-login'
import { MarcaAnimada } from './marca-animada'

export function PaginaLogin() {
  const navegar = useNavigate()
  const [parametros] = useSearchParams()
  const aoEntrar = (usuario: string, senha: string) => {
    const autenticado = entrar(usuario, senha)
    if (autenticado) navegar(destinoSeguro(parametros.get('destino')), { replace: true })
    return autenticado
  }
  return (
    <div className="grid min-h-dvh grid-rows-[20rem_1fr] lg:grid-cols-2 lg:grid-rows-1">
      <section aria-label="Marca" className="bg-sidebar flex items-center justify-center overflow-hidden">
        <MarcaAnimada />
      </section>
      <main className="flex items-center justify-center px-6 py-12">
        <FormularioLogin aoEntrar={aoEntrar} />
      </main>
    </div>
  )
}
