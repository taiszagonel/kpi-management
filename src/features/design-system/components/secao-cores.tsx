import { CORES_MARCA, GRADIENTES } from '../dados/marca'
import { Secao } from './secao'

function CoresMarca() {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {CORES_MARCA.map(({ nome, codigo, variavel, grupo }) => (
        <li key={nome} className="text-nota">
          <div
            data-cor={codigo}
            style={{ backgroundColor: `var(${variavel})` }}
            className="rounded-cartao mb-1 h-12 border"
          />
          <p className="text-rotulo">{nome}</p>
          <p className="text-muted-foreground">{codigo} · {grupo}</p>
        </li>
      ))}
    </ul>
  )
}

function Gradientes() {
  return (
    <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {GRADIENTES.map(({ nome, classe, codigos }) => (
        <li key={nome} className="text-nota">
          <div className={`${classe} rounded-cartao mb-1 h-12 border`} />
          <p className="text-rotulo">{nome}</p>
          <p className="text-muted-foreground">{codigos.join(' → ')}</p>
        </li>
      ))}
    </ul>
  )
}

export function SecaoCores() {
  return (
    <Secao id="cores" titulo="Cores e gradientes">
      <p className="text-corpo text-muted-foreground mb-4">
        Amarelo e cinza-escuro têm prioridade. O azul deixa de ser cor preferida e sai aos poucos.
      </p>
      <CoresMarca />
      <Gradientes />
    </Secao>
  )
}
