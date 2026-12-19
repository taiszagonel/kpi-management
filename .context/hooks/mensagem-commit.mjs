// Valida uma mensagem de commit no padrão Conventional Commits do projeto e sugere
// uma versão corrigida quando a correção é mecânica. Função pura.

export const TIPOS = ['feat', 'fix', 'refactor', 'chore', 'docs', 'test', 'ci', 'style', 'build', 'ops', 'revert']
export const LIMITE_CABECALHO = 72

const SINONIMOS = { feature: 'feat', bugfix: 'fix', doc: 'docs', tests: 'test' }
const GERADA_PELO_GIT = /^(?:Merge |fixup! |squash! |amend! )/
const FLEXIVEL = /^\s*([A-Za-z]+)\s*(?:\(([^)]*)\))?\s*(!)?\s*:\s*(.*)$/
const MAIUSCULA_INICIAL = /^\p{Lu}(?!\p{Lu})/u
const FORMATO = '<tipo>(<escopo>): <descrição>'

const kebab = (texto) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function ajustarDescricao(bruta) {
  const semPonto = bruta.trim().replace(/\.+$/, '')
  return MAIUSCULA_INICIAL.test(semPonto) ? semPonto[0].toLowerCase() + semPonto.slice(1) : semPonto
}

function errosDoTipo(bruto) {
  const minusculo = bruto.toLowerCase()
  if (bruto === minusculo && TIPOS.includes(bruto)) return []
  if (TIPOS.includes(minusculo)) return [`Escreva o tipo em minúsculas: "${minusculo}".`]
  const sinonimo = SINONIMOS[minusculo]
  if (sinonimo) return [`Tipo "${bruto}" inválido; use "${sinonimo}".`]
  return [`Tipo "${bruto}" inválido. Use um de: ${TIPOS.join(', ')}.`]
}

/** Analisa o cabeçalho e devolve os erros e o cabeçalho corrigido (ou null). */
function analisarCabecalho(cabecalho) {
  const partes = FLEXIVEL.exec(cabecalho)
  if (!partes) return { erros: [`Use o formato "${FORMATO}". Tipos: ${TIPOS.join(', ')}.`], corrigido: null }

  const [, tipoBruto, escopoBruto, quebra = '', descricaoBruta] = partes
  const erros = errosDoTipo(tipoBruto)
  const tipo = SINONIMOS[tipoBruto.toLowerCase()] ?? tipoBruto.toLowerCase()
  const escopo = escopoBruto === undefined ? '' : kebab(escopoBruto)
  if (escopoBruto !== undefined && escopoBruto !== escopo) {
    erros.push(escopo ? `Escopo "${escopoBruto}" fora do padrão; use "${escopo}".` : 'Remova os parênteses vazios ou informe o escopo.')
  }

  const prefixo = `${tipo}${escopo ? `(${escopo})` : ''}${quebra}: `
  if (erros.length === 0 && !cabecalho.startsWith(prefixo)) {
    erros.push(`Use o formato "${FORMATO}", sem espaço antes de ":" e com um espaço depois.`)
  }

  const descricao = ajustarDescricao(descricaoBruta)
  if (!descricao) erros.push('Escreva a descrição depois de ": ".')
  if (/\.\s*$/.test(descricaoBruta)) erros.push('Remova o ponto final da descrição.')
  if (MAIUSCULA_INICIAL.test(descricaoBruta.trim())) erros.push('Comece a descrição com letra minúscula.')
  if (cabecalho.length > LIMITE_CABECALHO) {
    erros.push(`O cabeçalho tem ${cabecalho.length} caracteres; o máximo é ${LIMITE_CABECALHO}.`)
  }

  const corrigido = `${prefixo}${descricao}`
  const corrigivel = TIPOS.includes(tipo) && descricao && corrigido.length <= LIMITE_CABECALHO
  return { erros, corrigido: corrigivel ? corrigido : null }
}

/**
 * Valida a mensagem completa (cabeçalho, corpo e rodapé).
 * @param {string} mensagem
 * @returns {{ valida: boolean, erros: string[], sugestao: string | null }}
 */
export function validarMensagemCommit(mensagem) {
  const linhas = String(mensagem ?? '').replace(/\r\n/g, '\n').replace(/\s+$/, '').split('\n')
  const [cabecalho, ...resto] = linhas
  if (!cabecalho.trim()) return { valida: false, erros: ['A mensagem de commit está vazia.'], sugestao: null }
  if (GERADA_PELO_GIT.test(cabecalho)) return { valida: true, erros: [], sugestao: null }

  const { erros, corrigido } = analisarCabecalho(cabecalho)
  const corpoColado = resto.length > 0 && resto[0].trim() !== ''
  if (corpoColado) erros.push('Separe o cabeçalho do corpo com uma linha em branco.')
  if (erros.length === 0) return { valida: true, erros: [], sugestao: null }

  const sugestao = corrigido === null ? null : [corrigido, ...(corpoColado ? [''] : []), ...resto].join('\n')
  return { valida: false, erros, sugestao }
}
