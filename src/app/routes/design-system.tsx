import type { ReactNode } from 'react'
import { Botao } from '@/components/design-system'
import { TituloPagina } from '@/components/layouts/titulo-pagina'

const CORES = [
  'bg-background', 'bg-foreground', 'bg-card', 'bg-popover', 'bg-muted', 'bg-muted-foreground', 'bg-border', 'bg-input',
  'bg-primary', 'bg-primary-foreground', 'bg-secondary', 'bg-accent', 'bg-ring', 'bg-destructive',
  'bg-sucesso', 'bg-alerta', 'bg-informacao', 'bg-neutro',
  'bg-grafico-1', 'bg-grafico-2', 'bg-grafico-3', 'bg-grafico-4', 'bg-grafico-5',
]
const ESTILOS_TEXTO = [
  'text-titulo-pagina', 'text-titulo-secao', 'text-titulo-cartao', 'text-corpo', 'text-rotulo', 'text-nota', 'text-legenda',
]

function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-titulo-secao mb-4">{titulo}</h2>
      {children}
    </section>
  )
}

function Cores() {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {CORES.map((classe) => (
        <li key={classe} className="text-nota">
          <div className={`${classe} rounded-cartao mb-1 h-12 border`} />
          {classe.replace('bg-', '')}
        </li>
      ))}
    </ul>
  )
}

export function DesignSystemRoute() {
  return (
    <>
      <TituloPagina pagina="Design system" />
      <h1 className="text-titulo-pagina">Design system</h1>
      <Secao titulo="Cores">
        <Cores />
      </Secao>
      <Secao titulo="Tipografia">
        {ESTILOS_TEXTO.map((classe) => <p key={classe} className={classe}>{classe}</p>)}
      </Secao>
      <Secao titulo="Botões">
        <div className="flex flex-wrap items-center gap-3">
          <Botao>Primário</Botao>
          <Botao variante="secundario">Secundário</Botao>
          <Botao variante="destrutivo">Destrutivo</Botao>
          <Botao disabled>Desabilitado</Botao>
        </div>
      </Secao>
    </>
  )
}
