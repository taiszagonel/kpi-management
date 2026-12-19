// Hook PreToolUse compartilhado pelo Claude Code e pelo Codex: exibe no terminal a etapa
// do fluxo SDD, a skill ou a regra que a chamada de ferramenta evidencia.
// Somente observação: nunca bloqueia e sempre termina com código 0.
import { readFileSync, renameSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { classificarChamada } from './classificar-chamada.mjs'

const SEPARADOR = ' · '

/** Mensagens já exibidas na sessão; estado ausente ou corrompido vale como vazio. */
function lerJaExibidas(arquivoEstado) {
  try {
    const conteudo = JSON.parse(readFileSync(arquivoEstado, 'utf8'))
    return Array.isArray(conteudo) ? conteudo : []
  } catch {
    return []
  }
}

/** Grava em arquivo temporário e renomeia, para chamadas paralelas não corromperem o estado. */
function gravarEstado(arquivoEstado, mensagens) {
  const temporario = `${arquivoEstado}.${process.pid}.${Date.now()}.tmp`
  writeFileSync(temporario, JSON.stringify(mensagens))
  renameSync(temporario, arquivoEstado)
}

/**
 * Processa o JSON recebido pelo hook e retorna o texto do stdout:
 * `''` ou `{"systemMessage": "..."}`.
 * @param {string} entradaBruta stdin do hook
 * @param {string} pastaEstado pasta do estado de deduplicação por sessão
 * @returns {string}
 */
export function executarHook(entradaBruta, pastaEstado) {
  try {
    const chamada = JSON.parse(entradaBruta)
    if (chamada === null || typeof chamada !== 'object' || Array.isArray(chamada)) return ''

    const mensagens = classificarChamada(
      String(chamada.tool_name ?? ''),
      chamada.tool_input,
      typeof chamada.cwd === 'string' ? chamada.cwd : undefined,
    )
    if (mensagens.length === 0) return ''

    const sessao = typeof chamada.session_id === 'string' ? chamada.session_id.replace(/[^\w-]/g, '_') : ''
    if (!sessao) return JSON.stringify({ systemMessage: mensagens.join(SEPARADOR) })

    const arquivoEstado = join(pastaEstado, `sdd-trace-${sessao}.json`)
    const jaExibidas = lerJaExibidas(arquivoEstado)
    const novas = mensagens.filter((mensagem) => !jaExibidas.includes(mensagem))
    if (novas.length === 0) return ''

    gravarEstado(arquivoEstado, [...jaExibidas, ...novas])
    return JSON.stringify({ systemMessage: novas.join(SEPARADOR) })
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
    // stdin indisponível: nada a exibir.
  }
  process.stdout.write(executarHook(entrada, tmpdir()))
  process.exit(0)
}
