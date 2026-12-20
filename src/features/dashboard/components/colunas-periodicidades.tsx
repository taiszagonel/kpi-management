import type { GrupoKpis } from '../types/dashboard'

const ALTURA_MAXIMA_REM = 10

/** Colunas proporcionais ao maior grupo; o nome vem primeiro no código para a leitura em voz alta e aparece embaixo. */
export function ColunasPeriodicidades({ grupos }: { grupos: GrupoKpis[] }) {
  const maior = Math.max(...grupos.map(({ quantidade }) => quantidade))
  return (
    <ul className="grid" style={{ gridTemplateColumns: `repeat(${grupos.length}, minmax(0, 1fr))` }}>
      {grupos.map(({ nome, quantidade }) => (
        <li key={nome} className="flex flex-col-reverse">
          <span className="text-muted-foreground pt-2 text-center">{nome}</span>
          <div className="flex h-52 flex-col items-center justify-end border-b">
            <span className="text-titulo-secao mb-1">{quantidade}</span>
            <div aria-hidden="true" className="bg-grafico-barra w-10 rounded-t-sm" style={{ height: `${(quantidade / maior) * ALTURA_MAXIMA_REM}rem` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}
