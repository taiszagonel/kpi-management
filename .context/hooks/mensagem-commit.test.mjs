import { describe, expect, it } from 'vitest'
import { validarMensagemCommit } from './mensagem-commit.mjs'

describe('validarMensagemCommit', () => {
  it.each([
    'feat(auth): adiciona login com OAuth2',
    'fix(cart): corrige a contagem de itens na remoção',
    'refactor(user): extrai a validação para um serviço',
    'chore: atualiza as dependências do npm',
    'docs: atualiza a seção de setup do README',
    'test(order): adiciona testes unitários do desconto',
    'ci: adiciona etapa de cobertura no GitHub Actions',
    'style: corrige a indentação dos controllers',
    'build: atualiza o Vite para a versão 8',
    'ops: adiciona health checks no Kubernetes',
    'revert: feat(auth): adiciona login com OAuth2',
    'feat(painel-vendas)!: exige perfil para acessar o painel',
  ])('CC-01/02/05: aceita %j', (mensagem) => {
    expect(validarMensagemCommit(mensagem)).toEqual({ valida: true, erros: [], sugestao: null })
  })

  it('CC-04: aceita corpo e rodapé separados por linha em branco', () => {
    const mensagem = 'feat: adiciona filtros\n\nExplica o porquê.\n\nBREAKING CHANGE: remove o filtro antigo'
    expect(validarMensagemCommit(mensagem).valida).toBe(true)
  })

  it('CC-04: rejeita corpo colado no cabeçalho', () => {
    const resultado = validarMensagemCommit('feat: adiciona filtros\nExplica o porquê.')
    expect(resultado.valida).toBe(false)
    expect(resultado.erros).toContain('Separe o cabeçalho do corpo com uma linha em branco.')
  })

  it.each(['Merge branch \'dev\' into main', 'fixup! feat: adiciona filtros', 'squash! fix: corrige x'])(
    'CC-05: aceita mensagem gerada pelo git %j',
    (mensagem) => {
      expect(validarMensagemCommit(mensagem).valida).toBe(true)
    },
  )

  it('rejeita mensagem vazia', () => {
    expect(validarMensagemCommit('  \n ')).toMatchObject({ valida: false, sugestao: null })
  })

  it('CC-01/06: rejeita mensagem sem tipo e não inventa sugestão', () => {
    const resultado = validarMensagemCommit('Ajusta cor do botão principal')
    expect(resultado.valida).toBe(false)
    expect(resultado.erros[0]).toMatch(/<tipo>\(<escopo>\): <descrição>/)
    expect(resultado.sugestao).toBeNull()
  })

  it('CC-01: rejeita tipo fora da lista', () => {
    const resultado = validarMensagemCommit('update: atualiza o README')
    expect(resultado.erros[0]).toMatch(/Tipo "update" inválido/)
    expect(resultado.sugestao).toBeNull()
  })

  it.each([
    ['Feat: adiciona filtros', 'feat: adiciona filtros'],
    ['feat:adiciona filtros', 'feat: adiciona filtros'],
    ['feature(auth): adiciona login', 'feat(auth): adiciona login'],
    ['feat(Painel Vendas): adiciona filtros', 'feat(painel-vendas): adiciona filtros'],
    ['fix(sidebar): Corrige o rodapé.', 'fix(sidebar): corrige o rodapé'],
    ['feat (auth) ! : adiciona login', 'feat(auth)!: adiciona login'],
  ])('CC-02/03/06: corrige %j para %j', (mensagem, sugestao) => {
    const resultado = validarMensagemCommit(mensagem)
    expect(resultado.valida).toBe(false)
    expect(resultado.erros.length).toBeGreaterThan(0)
    expect(resultado.sugestao).toBe(sugestao)
  })

  it('CC-06: a sugestão preserva corpo e rodapé', () => {
    const resultado = validarMensagemCommit('Fix: corrige x.\n\nCorpo.\n\nCo-Authored-By: Fulano')
    expect(resultado.sugestao).toBe('fix: corrige x\n\nCorpo.\n\nCo-Authored-By: Fulano')
  })

  it('CC-03: rejeita descrição vazia', () => {
    const resultado = validarMensagemCommit('feat(auth): ')
    expect(resultado.valida).toBe(false)
    expect(resultado.erros).toContain('Escreva a descrição depois de ": ".')
    expect(resultado.sugestao).toBeNull()
  })

  it('CC-03: rejeita cabeçalho acima de 72 caracteres sem sugerir corte', () => {
    const resultado = validarMensagemCommit(`feat(dashboard): ${'a'.repeat(61)}`)
    expect(resultado.erros).toContain('O cabeçalho tem 78 caracteres; o máximo é 72.')
    expect(resultado.sugestao).toBeNull()
  })
})
