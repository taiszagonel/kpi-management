---
name: conventional-commits
description: Sugerir e validar mensagens de commit no padrão Conventional Commits antes de cada commit. Use sempre que for criar, corrigir (amend) ou revisar um commit, ou quando o usuário pedir uma mensagem de commit, mesmo que ele não cite o padrão.
---

# Conventional Commits

Use esta skill **antes de cada commit**, feito por você ou pedido pelo usuário. Ela cobre duas tarefas: **sugerir** a mensagem a partir das mudanças e **validar** uma mensagem já escrita. A validação também é feita pelos hooks do projeto (veja "Verificação automática"), mas a sugestão correta é responsabilidade sua: o hook só barra o que está errado.

## Formato

```
<tipo>(<escopo>)!: <descrição>
                                  ← linha em branco
<corpo opcional: o porquê da mudança>
                                  ← linha em branco
<rodapé opcional: BREAKING CHANGE: …, Refs: …, Co-Authored-By: …>
```

| Tipo | Quando usar | Exemplo |
|---|---|---|
| `feat` | Nova funcionalidade para o usuário | `feat(auth): adiciona login com OAuth2` |
| `fix` | Correção de bug | `fix(cart): corrige a contagem de itens na remoção` |
| `refactor` | Refatoração sem nova funcionalidade nem correção | `refactor(user): extrai a validação para um serviço` |
| `chore` | Manutenção: `.gitignore`, limpezas, atualização de rotina de dependências | `chore: atualiza as dependências do npm` |
| `docs` | Somente documentação | `docs: atualiza a seção de setup do README` |
| `test` | Adição ou correção de testes | `test(order): adiciona testes unitários do desconto` |
| `ci` | Pipelines de CI/CD | `ci: adiciona etapa de cobertura no GitHub Actions` |
| `style` | Formatação, sem mudança de lógica | `style: corrige a indentação dos controllers` |
| `build` | Sistema de build, versão da plataforma, troca de dependência estrutural | `build: atualiza o Vite para a versão 8` |
| `ops` | Infraestrutura, deploy, backup, recuperação | `ops: adiciona health checks no Kubernetes` |
| `revert` | Reverte um commit anterior | `revert: feat(auth): adiciona login com OAuth2` |

Nenhum outro tipo é aceito. Exemplos de cada caso, escolha de tipo e escopos usados no projeto: [references/tipos-e-exemplos.md](references/tipos-e-exemplos.md).

## Regras de validação

1. O tipo é um da tabela, em minúsculas, seguido de `: ` (dois-pontos e um espaço).
2. O escopo é opcional, entre parênteses, em minúsculas e kebab-case. Prefira o nome da feature (`src/features/<feature>`) ou da área (`sidebar`, `design-system`, `hooks`).
3. `!` antes de `:` indica quebra de compatibilidade; detalhe-a no rodapé com `BREAKING CHANGE: <descrição>`.
4. A descrição é obrigatória, em português, no presente do indicativo (`adiciona`, `corrige`, `remove`), começa com letra minúscula e não termina com ponto.
5. O cabeçalho inteiro tem no máximo **72 caracteres**.
6. Corpo e rodapé são separados do cabeçalho por uma linha em branco. O corpo explica o porquê, não repete o diff.
7. `revert:` traz o cabeçalho do commit revertido e, no corpo, `Reverte o commit <hash>.`
8. Mensagens geradas pelo git (`Merge …`, `fixup! …`, `squash! …`) são aceitas sem validação.

## Fluxo antes de cada commit

1. Leia `git status` e `git diff --staged` (ou `git diff`, se nada estiver no stage). Confirme com o usuário o que entra no commit quando houver arquivos não relacionados.
2. **Um commit, uma intenção.** Se o diff mistura intenções (feature e documentação de outra entrega, correção e refatoração), proponha commits separados, um por tipo.
3. Escolha o tipo pela intenção da mudança, não pelo tipo de arquivo: o teste escrito junto com a feature entra no `feat`; só testes vira `test`. Na dúvida entre dois tipos, siga a ordem `feat` > `fix` > `refactor` > os demais.
4. Escolha o escopo pela feature ou área mais afetada; omita-o quando a mudança for transversal.
5. Escreva a descrição e confira as regras de validação, uma a uma. Apresente a sugestão ao usuário no formato:

   ```
   Mensagem sugerida:
   feat(painel-vendas): adiciona filtros da tela de painel de vendas

   Validação: ✔ tipo · ✔ escopo · ✔ descrição · ✔ 58/72 caracteres
   ```

6. Ao revisar uma mensagem escrita pelo usuário, liste cada regra violada e mostre a versão corrigida. Não troque o sentido da descrição; se o tipo estiver errado, explique por quê.
7. Faça o commit só quando o usuário pedir. Preserve as linhas de atribuição (`Co-Authored-By: …`) exigidas pelo agente, no rodapé.

## Verificação automática

- **Agentes:** o hook `PreToolUse` [commit-check](../../hooks/README.md#validação-de-commits) lê o `git commit -m …` do Claude Code e do Codex. Mensagem inválida bloqueia a chamada e devolve os erros e uma sugestão; corrija a mensagem e tente de novo. Commits sem `-m` (editor, `-F`) não são lidos por ele.
- **Devs:** o hook `commit-msg` do git, em `.githooks/`, aplica as mesmas regras. Ative uma vez por clone com `git config core.hooksPath .githooks`.

Ao terminar, informe a mensagem usada e, se houve bloqueio, o que foi corrigido.
