// @vitest-environment node
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { executarCommitCheck } from './commit-check.mjs'

const SCRIPT = fileURLToPath(new URL('./commit-check.mjs', import.meta.url))
const chamada = (comando, ferramenta = 'Bash') => JSON.stringify({ tool_name: ferramenta, tool_input: { command: comando } })

describe('executarCommitCheck (CC-08)', () => {
  it('bloqueia commit fora do padrão com erros e sugestão', () => {
    const saida = JSON.parse(executarCommitCheck(chamada('git commit -m "Feat: adiciona x."')))
    expect(saida.hookSpecificOutput).toMatchObject({ hookEventName: 'PreToolUse', permissionDecision: 'deny' })
    expect(saida.hookSpecificOutput.permissionDecisionReason).toContain('Escreva o tipo em minúsculas: "feat".')
    expect(saida.hookSpecificOutput.permissionDecisionReason).toContain('Sugestão:\nfeat: adiciona x')
    expect(saida.systemMessage).toMatch(/^✖ Commit bloqueado/)
  })

  it('sem sugestão possível, aponta a skill', () => {
    const saida = JSON.parse(executarCommitCheck(chamada('git commit -m "Ajusta cor"', 'PowerShell')))
    expect(saida.hookSpecificOutput.permissionDecisionReason).toContain('.context/skills/conventional-commits/SKILL.md')
  })

  it('libera commit válido e informa o cabeçalho', () => {
    const saida = JSON.parse(executarCommitCheck(chamada('git commit -m "feat: adiciona x" -m "Corpo."')))
    expect(saida).toEqual({ systemMessage: '✔ Commit no padrão Conventional Commits: feat: adiciona x' })
  })

  it('aceita o comando como lista de argumentos (Codex)', () => {
    const entrada = JSON.stringify({ tool_name: 'shell', tool_input: { command: ['bash', '-lc', 'git commit -m "x"'] } })
    expect(JSON.parse(executarCommitCheck(entrada)).hookSpecificOutput.permissionDecision).toBe('deny')
  })

  it('aceita o comando como argv direto do git', () => {
    const entrada = JSON.stringify({ tool_name: 'shell', tool_input: { command: ['git', 'commit', '-m', 'Feat: x'] } })
    expect(JSON.parse(executarCommitCheck(entrada)).hookSpecificOutput.permissionDecisionReason).toContain('feat: x')
  })

  it.each([
    '',
    'não é json',
    'null',
    '[]',
    chamada('git status'),
    chamada('git commit'),
    JSON.stringify({ tool_name: 'Read', tool_input: { file_path: 'a.md' } }),
  ])('não interfere em %j', (entrada) => {
    expect(executarCommitCheck(entrada)).toBe('')
  })

  it('processo termina com código 0 mesmo ao bloquear', () => {
    const resultado = spawnSync(process.execPath, [SCRIPT], { input: chamada('git commit -m "x"'), encoding: 'utf8' })
    expect(resultado.status).toBe(0)
    expect(JSON.parse(resultado.stdout).hookSpecificOutput.permissionDecision).toBe('deny')
  })
})
