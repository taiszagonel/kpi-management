import type { OpcaoSelecaoDados } from './opcao-selecao'

type PropsListaOpcoes = {
  opcoes: OpcaoSelecaoDados[]
  valor: string[]
  aoAlternar: (valor: string) => void
}

export function ListaOpcoesMultipla({ opcoes, valor, aoAlternar }: PropsListaOpcoes) {
  if (opcoes.length === 0) return <p className="text-corpo text-muted-foreground p-2">Nenhuma opção disponível.</p>
  return (
    <ul className="max-h-60 overflow-y-auto">
      {opcoes.map((opcao) => (
        <li key={opcao.valor}>
          <label className="text-corpo hover:bg-accent rounded-controle flex cursor-pointer items-center gap-2 px-2 py-1.5">
            <input type="checkbox" checked={valor.includes(opcao.valor)} disabled={opcao.desabilitada} onChange={() => aoAlternar(opcao.valor)} />
            {opcao.rotulo}
          </label>
        </li>
      ))}
    </ul>
  )
}
