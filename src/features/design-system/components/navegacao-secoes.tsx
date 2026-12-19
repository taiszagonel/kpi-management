import { SECOES } from '../dados/secoes'

export function NavegacaoSecoes() {
  return (
    <nav aria-label="Seções da página">
      <ul className="text-rotulo flex flex-wrap gap-x-4 gap-y-1">
        {SECOES.map(({ id, titulo }) => (
          <li key={id}>
            <a href={`#${id}`} className="foco-anel underline">{titulo}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
