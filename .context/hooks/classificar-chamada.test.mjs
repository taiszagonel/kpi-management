// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { classificarChamada } from './classificar-chamada.mjs'

describe('classificarChamada', () => {
  it('reconhece a ferramenta Skill do Claude', () => {
    expect(classificarChamada('Skill', { skill: 'superpowers:writing-plans' }))
      .toEqual(['▶ Skill: superpowers:writing-plans'])
  })

  it('reconhece skill do projeto lida por Read com caminho do Windows', () => {
    expect(classificarChamada('Read', { file_path: 'C:\\dev\\projeto\\.context\\skills\\react-development\\SKILL.md' }))
      .toEqual(['▶ Skill do projeto: react-development'])
  })

  it('reconhece referência de skill do projeto', () => {
    expect(classificarChamada('Read', { file_path: '.context/skills/javascript-typescript/references/tipagem-e-modulos.md' }))
      .toEqual(['▶ Skill do projeto: javascript-typescript'])
  })

  it('reconhece skill e regra lidas no mesmo comando de shell', () => {
    expect(classificarChamada('Bash', { command: 'cat .context/skills/react-test-first/SKILL.md .context/rules/routing.md' }))
      .toEqual(['▶ Skill do projeto: react-test-first', '▶ Regra: routing'])
  })

  it('reconhece skill nativa do Codex fora do projeto', () => {
    expect(classificarChamada('Bash', { command: 'Get-Content "C:\\Users\\u\\.codex\\skills\\minha-skill\\SKILL.md"' }))
      .toEqual(['▶ Skill: minha-skill'])
  })

  it('reconhece a leitura de uma referência visual', () => {
    expect(classificarChamada('Read', { file_path: 'C:\\dev\\projeto\\.context\\design-refs\\referencia.webp' }))
      .toEqual(['▶ Referência visual: referencia.webp'])
  })

  it('leitura da spec indica etapa 1', () => {
    expect(classificarChamada('Read', { file_path: '.context/functional-requirements/autenticacao/login/login.md' }))
      .toEqual(['▶ SDD 1/5 Especificação: autenticacao/login/login.md'])
  })

  it('escrita de plan.md indica etapa 2 e leitura não', () => {
    const caminho = '.context/plans/2026-11-05-login/plan.md'
    expect(classificarChamada('Write', { file_path: caminho })).toEqual(['▶ SDD 2/5 Plano: 2026-11-05-login'])
    expect(classificarChamada('Read', { file_path: caminho })).toEqual([])
  })

  it('patch do Codex em src/ e execution.md indica etapas 3 e 5', () => {
    const patch = '*** Begin Patch\n*** Update File: src/app/router.tsx\n*** Update File: .context/plans/2026-11-05-login/execution.md\n*** End Patch'
    expect(classificarChamada('apply_patch', { patch }))
      .toEqual(['▶ SDD 3/5 Implementação', '▶ SDD 5/5 Execução: 2026-11-05-login'])
  })

  it('escrita de cenário ou test-report indica etapa 4', () => {
    expect(classificarChamada('Write', { file_path: '.context/test-scenarios/autenticacao/login/cenario-testes.md' }))
      .toEqual(['▶ SDD 4/5 Testes manuais: autenticacao/login'])
    expect(classificarChamada('Edit', { file_path: '.context/plans/2026-11-05-login/test-report.md' }))
      .toEqual(['▶ SDD 4/5 Testes manuais: 2026-11-05-login'])
  })

  it('não repete a mesma mensagem dentro da chamada', () => {
    const patch = '*** Update File: src/a.ts\n*** Update File: src/b.ts'
    expect(classificarChamada('apply_patch', { patch })).toEqual(['▶ SDD 3/5 Implementação'])
  })

  it('na escrita considera só o caminho, não o conteúdo', () => {
    const content = 'Arquivos: src/features/login/a.tsx, .context/skills/react-development/SKILL.md, .context/rules/routing.md, .context/plans/x/execution.md'
    expect(classificarChamada('Write', { file_path: '.context/plans/2026-11-05-login/plan.md', content }))
      .toEqual(['▶ SDD 2/5 Plano: 2026-11-05-login'])
    expect(classificarChamada('Edit', { file_path: 'AGENTS.md', old_string: '.context/functional-requirements/README.md', new_string: '.context/rules/icons.md' }))
      .toEqual([])
  })

  it('no patch considera só os cabeçalhos de arquivo', () => {
    const patch = '*** Begin Patch\n*** Add File: .context/plans/x/plan.md\n+Ver src/app/router.tsx e .context/rules/routing.md\n*** End Patch'
    expect(classificarChamada('apply_patch', { command: patch })).toEqual(['▶ SDD 2/5 Plano: x'])
  })

  it('escrita em src/ só conta dentro da raiz do projeto', () => {
    const raiz = 'C:\\dev\\projeto'
    expect(classificarChamada('Edit', { file_path: 'C:\\dev\\projeto\\src\\app\\router.tsx' }, raiz))
      .toEqual(['▶ SDD 3/5 Implementação'])
    expect(classificarChamada('Write', { file_path: 'C:\\dev\\outro-projeto\\src\\a.ts' }, raiz)).toEqual([])
    expect(classificarChamada('Write', { file_path: 'C:\\Users\\u\\AppData\\Local\\Temp\\x\\src\\a.ts' }, raiz)).toEqual([])
    expect(classificarChamada('Write', { file_path: '.context/skills/x/references/src/a.md' }, raiz))
      .toEqual(['▶ Skill do projeto: x'])
  })

  it('ignora chamadas sem caminhos relevantes', () => {
    expect(classificarChamada('Bash', { command: 'npm run lint' })).toEqual([])
    expect(classificarChamada('Read', null)).toEqual([])
    expect(classificarChamada('Read', { file_path: 'node_modules/pkg/src/index.ts' })).toEqual([])
  })
})
