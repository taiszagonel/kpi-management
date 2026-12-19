import { describe, expect, it } from 'vitest'
import { extrairMensagemDoComando } from './extrair-commit.mjs'

describe('extrairMensagemDoComando (CC-08)', () => {
  it.each([
    ['git commit -m "feat: adiciona x"', 'feat: adiciona x'],
    ["git commit -m 'fix: corrige y'", 'fix: corrige y'],
    ['git commit -am "fix: corrige y"', 'fix: corrige y'],
    ['git commit --message="docs: atualiza z"', 'docs: atualiza z'],
    ['git add . && git commit -m "feat: adiciona x" && git push', 'feat: adiciona x'],
    ['git -C /c/dev/app commit -m "feat: adiciona x"', 'feat: adiciona x'],
    ['git commit -m "feat: adiciona \\"x\\""', 'feat: adiciona "x"'],
  ])('lê -m em %j', (comando, mensagem) => {
    expect(extrairMensagemDoComando(comando)).toBe(mensagem)
  })

  it.each([
    ['git commit -m "feat: x" && git tag -a v1 -m "versão 1"', 'feat: x'],
    ['git commit -m "feat: x"; echo "-m y"', 'feat: x'],
    ['git commit -m "feat: x" | tee log\n git notes add -m "nota"', 'feat: x'],
    ['git commit -m "feat: custa \\$5"', 'feat: custa $5'],
  ])('considera só o próprio git commit em %j', (comando, mensagem) => {
    expect(extrairMensagemDoComando(comando)).toBe(mensagem)
  })

  it.each([
    ['if ($?) { git commit -m "feat: x" }', 'feat: x'],
    ['(cd app && git commit -m "feat: x")', 'feat: x'],
    ['echo ok\ngit commit -m "feat: x"', 'feat: x'],
  ])('reconhece git commit em posição de comando em %j', (comando, mensagem) => {
    expect(extrairMensagemDoComando(comando)).toBe(mensagem)
  })

  it.each([
    'echo "use git commit -m x"',
    "cat > doc.md <<'EOF'\nO hook bloqueia `git commit -m …` fora do padrão.\nEOF",
    'grep -rn "git commit -m" docs',
  ])('ignora menção a git commit em texto %j', (comando) => {
    expect(extrairMensagemDoComando(comando)).toBeNull()
  })

  it.each(['git commit -m "$MSG"', 'git commit -m $MSG', 'git commit -m "feat: $(date)"'])(
    'não valida mensagem com expansão de shell %j',
    (comando) => {
      expect(extrairMensagemDoComando(comando)).toBeNull()
    },
  )

  it('junta vários -m como parágrafos', () => {
    expect(extrairMensagemDoComando('git commit -m "feat: x" -m "Corpo."')).toBe('feat: x\n\nCorpo.')
  })

  it('lê o heredoc do Bash', () => {
    const comando = 'git commit -m "$(cat <<\'EOF\'\nfeat: adiciona x\n\nCorpo.\n\nCo-Authored-By: Claude\nEOF\n)"'
    expect(extrairMensagemDoComando(comando)).toBe('feat: adiciona x\n\nCorpo.\n\nCo-Authored-By: Claude')
  })

  it.each(["@'", '@"'])('lê a here-string %s do PowerShell', (abertura) => {
    const fechamento = `${abertura[1]}@`
    const comando = `git commit -m ${abertura}\r\nfix: corrige y\r\n\r\nCorpo.\r\n${fechamento}`
    expect(extrairMensagemDoComando(comando)).toBe('fix: corrige y\n\nCorpo.')
  })

  it.each([
    'git status',
    'git commit',
    'git commit --amend --no-edit',
    'git commit -F .git/MSG',
    'npm run lint',
    '',
  ])('não lê mensagem em %j', (comando) => {
    expect(extrairMensagemDoComando(comando)).toBeNull()
  })

  it('ignora entrada que não é texto', () => {
    expect(extrairMensagemDoComando(undefined)).toBeNull()
  })
})
