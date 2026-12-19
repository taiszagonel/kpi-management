import { PARES_CONTRASTE, type ParContraste } from '../dados/pares-contraste'
import type { ValoresTokens } from '../types/tema'
import { formatarRazao, razaoContraste } from '../utils/contraste'
import { Secao } from './secao'

function LinhaContraste({ par, valores }: { par: ParContraste; valores: ValoresTokens }) {
  const { texto, fundo, minimo } = par
  const razao = razaoContraste(valores[texto] || '#000000', valores[fundo] || '#ffffff')
  const aprovado = razao >= minimo
  return (
    <li data-par={`${texto}/${fundo}`} data-aprovado={aprovado} className="text-nota flex flex-wrap gap-x-3">
      <span className="min-w-0 flex-1 break-words">{texto} sobre {fundo}</span>
      <span>{formatarRazao(razao)}</span>
      <span className={aprovado ? 'text-sucesso' : 'text-destructive'}>
        {aprovado ? 'Passa' : 'Falha'} (mín. {minimo}:1)
      </span>
    </li>
  )
}

export function SecaoContraste({ valores }: { valores: ValoresTokens }) {
  return (
    <Secao id="contraste" titulo="Contraste">
      <p className="text-corpo text-muted-foreground mb-4">
        Mínimo AA: 4,5:1 para texto e 3:1 para foco, bordas de controles e gráficos.
      </p>
      <ul className="grid gap-2">
        {PARES_CONTRASTE.map((par) => (
          <LinhaContraste key={`${par.texto}/${par.fundo}`} par={par} valores={valores} />
        ))}
      </ul>
    </Secao>
  )
}
