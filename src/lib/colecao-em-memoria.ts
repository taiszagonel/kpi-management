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

const PREFIXO_CHAVE = 'fi-kpi:'

/** Lista gravada na chave; `null` quando não há nada ou o conteúdo não é uma lista. */
function lerGravado<T>(chave: string): readonly T[] | null {
  try {
    const gravado: unknown = JSON.parse(localStorage.getItem(PREFIXO_CHAVE + chave) ?? 'null')
    return Array.isArray(gravado) ? gravado : null
  } catch {
    return null
  }
}

/**
 * Lista na memória do navegador. Sem `chave`, recarregar a página volta aos itens iniciais;
 * com `chave`, a lista é gravada no `localStorage` a cada mudança e retomada na próxima visita.
 */
export function criarColecaoEmMemoria<T extends { id: string }>(iniciais: readonly T[], chave?: string): ColecaoEmMemoria<T> {
  let itens: readonly T[] = (chave && lerGravado<T>(chave)) || iniciais
  const ouvintes = new Set<() => void>()
  const definir = (novos: readonly T[]) => {
    itens = novos
    if (chave) localStorage.setItem(PREFIXO_CHAVE + chave, JSON.stringify(novos))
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
