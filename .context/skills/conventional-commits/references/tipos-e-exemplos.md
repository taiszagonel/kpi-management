# Tipos, escopos e exemplos

Consulte esta referência ao escolher tipo e escopo ou ao corrigir uma mensagem inválida.

## Escolha do tipo

| Situação | Tipo |
|---|---|
| Tela, campo, filtro, rota ou comportamento novo visível ao usuário | `feat` |
| Comportamento que não seguia a spec ou quebrava | `fix` |
| Mesmo comportamento, código reorganizado (extrair hook, renomear, dividir arquivo) | `refactor` |
| Só testes novos ou corrigidos, sem mudar o código testado | `test` |
| Só formatação (Prettier, espaços, ordem de imports), sem mudar lógica | `style` |
| Spec, plano, `execution.md`, `test-report.md`, cenários, README, regras e skills de `.context/` | `docs` |
| `vite.config.ts`, `tsconfig`, scripts de build, versão do Node ou do Vite | `build` |
| Atualização de rotina de dependências, `.gitignore`, limpeza de arquivos | `chore` |
| Workflows do GitHub Actions ou outro pipeline | `ci` |
| Deploy, infraestrutura, backup e recuperação | `ops` |
| Desfazer um commit anterior | `revert` |

Testes escritos junto com a funcionalidade (fluxo de testes primeiro) entram no mesmo commit, com o tipo da funcionalidade.

## Escopos usados no projeto

Use o nome da pasta em `src/features/<feature>` (`autenticacao`, `pedidos`, `relatorios`) ou da área transversal (`sidebar`, `design-system`, `hooks`, `rotas`). Omita o escopo quando a mudança atravessar várias áreas sem uma predominante.

## Correções comuns

| Mensagem inválida | Problema | Corrigida |
|---|---|---|
| `Ajusta cor do botão principal` | Sem tipo | `style(design-system): ajusta a cor do botão principal` (ou `fix`, se a cor estava errada) |
| `Feat: adiciona filtros` | Tipo em maiúscula | `feat: adiciona filtros` |
| `feat:adiciona filtros` | Falta espaço após `:` | `feat: adiciona filtros` |
| `feat(Painel Vendas): adiciona filtros` | Escopo fora de kebab-case | `feat(painel-vendas): adiciona filtros` |
| `fix(sidebar): Corrige o rodapé.` | Maiúscula inicial e ponto final | `fix(sidebar): corrige o rodapé` |
| `feature(auth): adiciona login` | Tipo inexistente | `feat(auth): adiciona login` |
| `update: atualiza README` | Tipo inexistente | `docs: atualiza o README` |
| `feat(dashboard): implementa a tela de Dashboard com gráficos, filtros, exportação e cards` | Cabeçalho acima de 72 caracteres | `feat(dashboard): implementa a tela de Dashboard`, com os detalhes no corpo |

## Exemplos completos

Com corpo e quebra de compatibilidade:

```
feat(rotas)!: exige perfil para acessar o painel de vendas

Usuários sem o perfil de vendas passam a ser redirecionados para a tela inicial.

BREAKING CHANGE: a rota /painel-vendas deixa de aceitar usuários sem perfil.
```

Reversão:

```
revert: feat(auth): adiciona login com OAuth2

Reverte o commit 4f4cf4c.
```

Documentação de uma entrega SDD:

```
docs(painel-vendas): registra plano, cenário e relatório de testes
```
