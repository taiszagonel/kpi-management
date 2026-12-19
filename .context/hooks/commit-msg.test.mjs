// @vitest-environment node
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { verificarArquivoCommit } from './commit-msg.mjs'

const SCRIPT = fileURLToPath(new URL('./commit-msg.mjs', import.meta.url))

describe('verificarArquivoCommit (CC-09)', () => {
  it('aceita mensagem válida, ignorando comentários do git', () => {
    const conteudo = 'feat: adiciona x\n\nCorpo.\n# Please enter the commit message\n# On branch dev\n'
    expect(verificarArquivoCommit(conteudo)).toEqual({ codigo: 0, saida: '' })
  })

  it('ignora o diff abaixo da linha de corte do --verbose', () => {
    const conteudo = 'fix: corrige y\n# ------------------------ >8 ------------------------\nFeat: Diff.\n'
    expect(verificarArquivoCommit(conteudo).codigo).toBe(0)
  })

  it('recusa mensagem inválida com erros e sugestão', () => {
    const { codigo, saida } = verificarArquivoCommit('fix(sidebar): Corrige o rodapé.\n')
    expect(codigo).toBe(1)
    expect(saida).toContain('Comece a descrição com letra minúscula.')
    expect(saida).toContain('Sugestão:\nfix(sidebar): corrige o rodapé')
  })
})

describe('commit-msg.mjs como hook do git', () => {
  let pasta

  beforeEach(() => {
    pasta = mkdtempSync(join(tmpdir(), 'commit-msg-teste-'))
  })

  afterEach(() => {
    rmSync(pasta, { recursive: true, force: true })
  })

  const rodar = (conteudo) => {
    const arquivo = join(pasta, 'COMMIT_EDITMSG')
    writeFileSync(arquivo, conteudo)
    return spawnSync(process.execPath, [SCRIPT, arquivo], { encoding: 'utf8' })
  }

  it('termina com 0 para mensagem válida', () => {
    expect(rodar('docs: atualiza o README\n').status).toBe(0)
  })

  it('termina com 1 e escreve no stderr para mensagem inválida', () => {
    const resultado = rodar('atualiza o README\n')
    expect(resultado.status).toBe(1)
    expect(resultado.stderr).toContain('Conventional Commits')
  })

  it('não bloqueia o commit quando o arquivo não pode ser lido', () => {
    const resultado = spawnSync(process.execPath, [SCRIPT, join(pasta, 'inexistente')], { encoding: 'utf8' })
    expect(resultado.status).toBe(0)
  })
})
