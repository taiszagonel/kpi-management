// Hook PreToolUse compartilhado pelo Claude Code e pelo Codex: valida a mensagem de
// `git commit` no padrão Conventional Commits e bloqueia a chamada quando ela é inválida.
// Sempre termina com código 0; o bloqueio é feito pelo JSON de saída.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { extrairMensagemDoComando } from './extrair-commit.mjs'
import { validarMensagemCommit } from './mensagem-commit.mjs'

const SKILL = '.context/skills/conventional-commits/SKILL.md'

/**
 * Texto explicativo de uma validação com falha, comum ao hook do agente e ao do git.
 * @param {{ erros: string[], sugestao: string | null }} resultado
 */
export function descreverFalha({ erros, sugestao }) {
  const linhas = ['Mensagem de commit fora do padrão Conventional Commits:', ...erros.map((erro) => `- ${erro}`)]
  if (sugestao === null) {
    linhas.push(`Sem correção automática: escolha o tipo pela intenção da mudança (${SKILL}).`)
  } else {
    linhas.push('Sugestão:', sugestao)
  }
  return linhas.join('\n')
}

const SHELL = /(?:^|[\\/])(?:bash|sh|zsh|pwsh|powershell)(?:\.exe)?$/i

/** Texto do comando: string (Claude) ou argv (Codex), como `['bash', '-lc', '<script>']`. */
const comandoDaChamada = (entrada) => {
  const comando = entrada?.command
  if (!Array.isArray(comando)) return comando
  if (SHELL.test(String(comando[0]))) return comando.at(-1)
  return comando.map((parte) => (/\s/.test(parte) ? JSON.stringify(parte) : parte)).join(' ')
}

/**
 * Processa o JSON recebido pelo hook e retorna o texto do stdout.
 * @param {string} entradaBruta stdin do hook
 * @returns {string}
 */
export function executarCommitCheck(entradaBruta) {
  try {
    const chamada = JSON.parse(entradaBruta)
    if (chamada === null || typeof chamada !== 'object') return ''
    const mensagem = extrairMensagemDoComando(comandoDaChamada(chamada.tool_input))
    if (mensagem === null) return ''

    const resultado = validarMensagemCommit(mensagem)
    if (resultado.valida) {
      return JSON.stringify({ systemMessage: `✔ Commit no padrão Conventional Commits: ${mensagem.split('\n')[0]}` })
    }
    return JSON.stringify({
      systemMessage: `✖ Commit bloqueado: ${resultado.erros[0]}`,
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason: `${descreverFalha(resultado)}\nCorrija a mensagem e repita o commit.`,
      },
    })
  } catch {
    return ''
  }
}

const executadoDiretamente = process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href

if (executadoDiretamente) {
  let entrada = ''
  try {
    entrada = readFileSync(0, 'utf8')
  } catch {
    // stdin indisponível: nada a validar.
  }
  process.stdout.write(executarCommitCheck(entrada))
  process.exit(0)
}
