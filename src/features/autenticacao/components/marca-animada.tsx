import './animacoes-marca.css'
import { MolduraMarca, TextoMarca } from './moldura-marca'
import { TRACADO_F, TRACADO_I, TRACADO_PONTO } from './tracados-marca'

// Contorno que se desenha e depois se preenche.
function Letra({ tracado }: { tracado: string }) {
  return (
    <>
      <path d={tracado} className="login-preenchimento fill-sidebar-foreground" />
      <path
        d={tracado}
        pathLength={1}
        strokeDasharray={1}
        strokeWidth={2}
        className="login-contorno stroke-sidebar-foreground fill-none"
      />
    </>
  )
}

export function MarcaAnimada() {
  return (
    <MolduraMarca>
      <Letra tracado={TRACADO_F} />
      <Letra tracado={TRACADO_I} />
      <path d={TRACADO_PONTO} data-testid="pingo" className="login-pingo fill-primary" />
      <TextoMarca className="login-texto" />
    </MolduraMarca>
  )
}
