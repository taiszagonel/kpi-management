import { ROTULO_GRUPO, TOKENS } from '../dados/tokens'
import type { ValoresTokens } from '../types/tema'
import { Secao } from './secao'

export function SecaoTokens({ valores }: { valores: ValoresTokens }) {
  return (
    <Secao id="tokens" titulo="Tokens">
      <p className="text-corpo text-muted-foreground mb-4">
        Valores computados no tema da área. Os derivados não constam no guia; os funcionais ficam fora da marca.
      </p>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {TOKENS.map(({ nome, grupo }) => (
          <li key={nome} data-token={nome} className="text-nota min-w-0">
            <div style={{ backgroundColor: `var(--${nome})` }} className="rounded-cartao mb-1 h-12 border" />
            <p className="text-rotulo break-words">{nome}</p>
            <p data-valor>{valores[nome]}</p>
            <p className="text-muted-foreground">{ROTULO_GRUPO[grupo]}</p>
          </li>
        ))}
      </ul>
    </Secao>
  )
}
