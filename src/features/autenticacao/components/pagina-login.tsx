import { FormularioLogin } from './formulario-login'
import { MarcaAnimada } from './marca-animada'

export function PaginaLogin() {
  return (
    <div className="grid min-h-dvh grid-rows-[20rem_1fr] lg:grid-cols-2 lg:grid-rows-1">
      <section aria-label="Marca" className="bg-sidebar flex items-center justify-center overflow-hidden">
        <MarcaAnimada />
      </section>
      <main className="flex items-center justify-center px-6 py-12">
        <FormularioLogin />
      </main>
    </div>
  )
}
