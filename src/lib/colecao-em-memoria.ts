export type ColecaoEmMemoria<T extends { id: string }> = {
  listar: () => readonly T[]
  adicionar: (item: T) => void
  /** Mescla `dados` no item de mesmo `id`; ignora `id` inexistente. */
  atualizar: (id: string, dados: Partial<Omit<T, 'id'>>) => void
  /** Remove o item de mesmo `id`; ignora `id` inexistente. */
  remover: (id: string) => void
  reiniciar: () => void
  assinar: (ouvinte: () => void) => () => void
}

/** Lista na memória do navegador, sem persistência: recarregar a página volta aos itens iniciais. */
export function criarColecaoEmMemoria<T extends { id: string }>(iniciais: readonly T[]): ColecaoEmMemoria<T> {
  let itens: readonly T[] = iniciais
  const ouvintes = new Set<() => void>()
  const definir = (novos: readonly T[]) => {
    itens = novos
    ouvintes.forEach((ouvinte) => ouvinte())
  }
  const existe = (id: string) => itens.some((item) => item.id === id)
  return {
    listar: () => itens,
    adicionar: (item) => definir([...itens, item]),
    atualizar: (id, dados) => existe(id) && definir(itens.map((item) => (item.id === id ? { ...item, ...dados } : item))),
    remover: (id) => existe(id) && definir(itens.filter((item) => item.id !== id)),
    reiniciar: () => definir(iniciais),
    assinar: (ouvinte) => {
      ouvintes.add(ouvinte)
      return () => ouvintes.delete(ouvinte)
    },
  }
}
