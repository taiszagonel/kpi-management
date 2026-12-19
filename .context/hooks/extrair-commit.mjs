// Extrai a mensagem de um `git commit` a partir do comando de shell do agente
// (Bash ou PowerShell). Função pura: retorna null quando a mensagem não está no comando
// ou depende de expansão do shell (`$VAR`, `$(…)`), que só o shell resolve.

// `git commit` em posição de comando: início de linha ou depois de `;`, `&`, `|`, `(` ou `{`.
const GIT_COMMIT = /(?:^|[;&|({])[ \t]*git(?:\s+-[cC]\s+\S+)*\s+commit\b/m
const HEREDOC = /<<-?\s*(['"]?)(\w+)\1[^\n]*\n([\s\S]*?)\n[ \t]*\2[ \t]*(?=\n|$|\))/
const HERE_STRING = /@(['"])\n([\s\S]*?)\n\1@/
const OPCAO_MENSAGEM = /(?:^|\s)(?:-[a-zA-Z]*m|--message)(?:=|\s+)(?:"((?:[^"\\]|\\.)*)"|'([^']*)'|([^\s"']+))/g
const EXPANSAO_NAO_ESCAPADA = /(?<!\\)\$/
const SEPARADORES = new Set([';', '&', '|', '\n'])

const desescapar = (texto) => texto.replace(/\\(["\\$`])/g, '$1')

/** Posição onde termina o comando atual: primeiro `;`, `&`, `|` ou quebra de linha fora de aspas. */
function fimDoComando(texto) {
  let aspas = ''
  for (let i = 0; i < texto.length; i += 1) {
    const caractere = texto[i]
    if (aspas === '"' && caractere === '\\') i += 1
    else if (aspas && caractere === aspas) aspas = ''
    else if (!aspas && (caractere === '"' || caractere === "'")) aspas = caractere
    else if (!aspas && SEPARADORES.has(caractere)) return i
  }
  return texto.length
}

/** Valor literal de uma opção -m, ou null quando ele depende de expansão do shell. */
function valorLiteral([, duplas, simples, nua]) {
  if (simples !== undefined) return simples
  const bruto = duplas ?? nua
  return EXPANSAO_NAO_ESCAPADA.test(bruto) ? null : desescapar(bruto)
}

/**
 * @param {unknown} comando texto do comando de shell
 * @returns {string | null} a mensagem do commit ou null
 */
export function extrairMensagemDoComando(comando) {
  if (typeof comando !== 'string') return null
  const texto = comando.replace(/\r\n/g, '\n')
  const inicio = GIT_COMMIT.exec(texto)
  if (!inicio) return null
  const resto = texto.slice(inicio.index + inicio[0].length)
  const fim = fimDoComando(resto)

  const heredoc = HEREDOC.exec(resto)
  if (heredoc && heredoc.index < fim) return heredoc[3]
  const hereString = HERE_STRING.exec(resto)
  if (hereString && hereString.index < fim) return hereString[2]

  const valores = [...resto.slice(0, fim).matchAll(OPCAO_MENSAGEM)].map(valorLiteral)
  if (valores.length === 0 || valores.includes(null)) return null
  return valores.join('\n\n')
}
