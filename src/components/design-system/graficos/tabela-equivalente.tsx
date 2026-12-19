export type LinhaTabela = { rotulo: string; valores: string[] }

type PropsTabelaEquivalente = {
  titulo: string
  colunas: string[]
  linhas: LinhaTabela[]
}

export function TabelaEquivalente({ titulo, colunas, linhas }: PropsTabelaEquivalente) {
  return (
    <table className="sr-only">
      <caption>{titulo}</caption>
      <thead>
        <tr>
          {colunas.map((coluna) => <th key={coluna} scope="col">{coluna}</th>)}
        </tr>
      </thead>
      <tbody>
        {linhas.map((linha) => (
          <tr key={linha.rotulo}>
            <th scope="row">{linha.rotulo}</th>
            {linha.valores.map((valor, indice) => <td key={indice}>{valor}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
