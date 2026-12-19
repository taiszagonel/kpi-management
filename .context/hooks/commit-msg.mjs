// Hook `commit-msg` do git (ativado por `.githooks/commit-msg`): valida a mensagem
// escrita pelo dev no padrão Conventional Commits e recusa o commit quando ela é inválida.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { descreverFalha } from './commit-check.mjs'
import { validarMensagemCommit } from './mensagem-commit.mjs'

const LINHA_DE_CORTE = /^# -+ >8 -+$/m

/**
 * Valida o conteúdo do arquivo de mensagem do git, sem comentários e sem o diff do `--verbose`.
 * @param {string} conteudo
 * @returns {{ codigo: 0 | 1, saida: string }}
 */
export function verificarArquivoCommit(conteudo) {
  const corte = conteudo.search(LINHA_DE_CORTE)
  const mensagem = (corte === -1 ? conteudo : conteudo.slice(0, corte))
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((linha) => !linha.startsWith('#'))
    .join('\n')
  const resultado = validarMensagemCommit(mensagem)
  return resultado.valida ? { codigo: 0, saida: '' } : { codigo: 1, saida: descreverFalha(resultado) }
}

const executadoDiretamente = process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href

if (executadoDiretamente) {
  let conteudo
  try {
    conteudo = readFileSync(process.argv[2], 'utf8')
  } catch {
    // Arquivo ilegível: não impede o commit por falha do próprio hook.
    process.exit(0)
  }
  const { codigo, saida } = verificarArquivoCommit(conteudo)
  if (saida) process.stderr.write(`${saida}\n`)
  process.exit(codigo)
}
