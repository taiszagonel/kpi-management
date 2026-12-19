// @vitest-environment node
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { executarHook } from './sdd-trace.mjs'

const SCRIPT = fileURLToPath(new URL('./sdd-trace.mjs', import.meta.url))

const chamada = (sessao) =>
  JSON.stringify({ session_id: sessao, tool_name: 'Read', tool_input: { file_path: '.context/rules/icons.md' } })

describe('executarHook', () => {
  let pasta

  beforeEach(() => {
    pasta = mkdtempSync(join(tmpdir(), 'sdd-trace-teste-'))
  })

  afterEach(() => {
    rmSync(pasta, { recursive: true, force: true })
  })

  it('emite systemMessage com as mensagens da chamada', () => {
    expect(JSON.parse(executarHook(chamada('s1'), pasta))).toEqual({ systemMessage: '▶ Regra: icons' })
  })

  it('não repete a mesma mensagem na mesma sessão', () => {
    executarHook(chamada('s1'), pasta)
    expect(executarHook(chamada('s1'), pasta)).toBe('')
  })

  it('repete em outra sessão', () => {
    executarHook(chamada('s1'), pasta)
    expect(executarHook(chamada('s2'), pasta)).not.toBe('')
  })

  it('junta várias mensagens com " · "', () => {
    const entrada = JSON.stringify({
      session_id: 's1',
      tool_name: 'Bash',
      tool_input: { command: 'cat .context/rules/icons.md .context/rules/routing.md' },
    })
    expect(JSON.parse(executarHook(entrada, pasta)).systemMessage).toBe('▶ Regra: icons · ▶ Regra: routing')
  })

  it('emite só as mensagens ainda não exibidas na sessão', () => {
    executarHook(chamada('s1'), pasta)
    const entrada = JSON.stringify({
      session_id: 's1',
      tool_name: 'Bash',
      tool_input: { command: 'cat .context/rules/icons.md .context/rules/routing.md' },
    })
    expect(JSON.parse(executarHook(entrada, pasta)).systemMessage).toBe('▶ Regra: routing')
  })

  it('arquivo de estado corrompido não silencia o hook', () => {
    writeFileSync(join(pasta, 'sdd-trace-s1.json'), '["▶ Regra: ic')
    expect(JSON.parse(executarHook(chamada('s1'), pasta))).toEqual({ systemMessage: '▶ Regra: icons' })
    expect(executarHook(chamada('s1'), pasta)).toBe('')
  })

  it('usa o cwd da chamada como raiz para escrita em src/', () => {
    const entrada = JSON.stringify({
      session_id: 's1',
      cwd: 'C:\\dev\\projeto',
      tool_name: 'Write',
      tool_input: { file_path: 'C:\\dev\\projeto\\src\\a.ts', content: '.context/rules/icons.md' },
    })
    expect(JSON.parse(executarHook(entrada, pasta))).toEqual({ systemMessage: '▶ SDD 3/5 Implementação' })
  })

  it('sem session_id emite sem deduplicar', () => {
    const entrada = JSON.stringify({ tool_name: 'Read', tool_input: { file_path: '.context/rules/icons.md' } })
    executarHook(entrada, pasta)
    expect(executarHook(entrada, pasta)).not.toBe('')
  })

  it('session_id com caracteres de caminho não escapa da pasta de estado', () => {
    const entrada = JSON.stringify({ session_id: '../../fora', tool_name: 'Read', tool_input: { file_path: '.context/rules/icons.md' } })
    executarHook(entrada, pasta)
    expect(executarHook(entrada, pasta)).toBe('')
  })

  it.each(['', '{invalido', 'null', '[]'])('entrada %j não quebra e não emite', (bruta) => {
    expect(executarHook(bruta, pasta)).toBe('')
  })

  it('processo emite a mensagem e termina com código 0', () => {
    const r = spawnSync(process.execPath, [SCRIPT], { input: chamada(`proc-${Date.now()}`) })
    expect(r.status).toBe(0)
    expect(JSON.parse(r.stdout.toString())).toEqual({ systemMessage: '▶ Regra: icons' })
  })

  it('processo termina com código 0 e sem saída para entrada inválida', () => {
    const r = spawnSync(process.execPath, [SCRIPT], { input: '{invalido' })
    expect(r.status).toBe(0)
    expect(r.stdout.toString()).toBe('')
  })
})
