import { Children, type ReactNode } from 'react'

const CLASSE_ITEM =
  'border-border min-w-0 border-t py-4 first:border-t-0 first:pt-0 last:pb-0 ' +
  'lg:border-t-0 lg:border-l lg:px-6 lg:py-0 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0'

export function Totalizadores({ children }: { children: ReactNode }) {
  return (
    <ul className="grid grid-cols-1 lg:grid-flow-col lg:auto-cols-fr">
      {Children.toArray(children).map((filho, indice) => (
        <li key={indice} className={CLASSE_ITEM}>{filho}</li>
      ))}
    </ul>
  )
}
