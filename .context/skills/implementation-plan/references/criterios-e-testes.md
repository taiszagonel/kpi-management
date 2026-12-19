# Critérios de aceite e testes

## Critério de aceite

- ID `CA-NN` (por plano, a partir de 01). Com vários planos, prefixe o número do plano: `CA-02.03`.
- Um critério verifica **um comportamento observável**, no formato Dado / Quando / Então, curto. Inclua sucesso, erro e bordas que a spec descreve (vazio, limite, validação, falha do servidor).
- Cita a origem: `RF-*` ou decisão aprovada (`DEC-*` ou o item do `decisoes-aprovadas.md`). Textos de mensagens, rótulos e toasts são copiados literalmente da spec.
- Critério que depende de `PEND-*` ou de pendência de componente aberta fica com nível **Bloqueado (<pendência>)**. Se o comportamento já for conhecido e só faltar a decisão técnica, indique o teste previsto; se o próprio comportamento depende da decisão, deixe o teste como "—". Em nenhum caso o teste é escrito antes da decisão.
- `RF-*` que não é comportamento do frontend (cálculo do servidor, efeito em outra tela) não vira critério: aparece em "Fora do escopo" ou "Homologação com o backend", com o motivo.

## Testes

Cada critério tem um ou mais testes, cada um com **arquivo**, **nome do caso** (em português, descrevendo o comportamento) e **nível**:

| Nível | Quando usar | Ferramenta |
|---|---|---|
| Unitário | Função pura, schema Zod, formatação, conversão de filtros | Vitest |
| Componente/integração | Comportamento da tela com o usuário, com HTTP mockado | Vitest + Testing Library + MSW |
| E2E | Só fluxos críticos que atravessam rotas e não são demonstrados nos níveis anteriores | Playwright |

Escolha o nível mais barato que demonstre o critério. Um mesmo teste pode cobrir mais de um critério quando eles fazem parte do mesmo comportamento observável; não crie um teste por coluna da tabela se um caso verifica a linha inteira.

**Não planeje** testes de: estrutura interna (estado, hooks privados, nomes de classe), bibliotecas de terceiros, componentes de `@/components/design-system` (já testados), comportamento do servidor (fica como homologação), nem duplicatas do mesmo comportamento em níveis diferentes.

## Tabela de rastreabilidade

```markdown
| CA | RF | Critério (Dado / Quando / Então) | Teste (arquivo › caso) | Nível |
|---|---|---|---|---|
| CA-01 | RF-CATI-104 | Dado que o servidor tem categorias, quando a tela abre, então a listagem mostra todas, ativas e inativas, sem filtros | `src/features/categorias-item/components/categorias-item-listagem.test.tsx` › "carrega todas as categorias ao abrir" | Integração (MSW) |
| CA-02 | RF-<SIGLA>-200, RF-<SIGLA>-506 | Dado o formulário de cadastro, quando salvo com Descrição vazia, então vejo "O campo Descrição é obrigatório" e nada é enviado | `src/features/<dominio>/schemas/<tela>-schema.test.ts` › "exige a descrição" e `…/<tela>-formulario.test.tsx` › "não envia sem descrição" | Unitário + Integração |
| CA-03 | RF-CATI-130 (PEND-CATI-03) | Busca parcial pela descrição | — | Bloqueado |
```

Ao final da tabela, liste os `RF-*` do plano sem critério e o motivo (fora do escopo, servidor, bloqueado).
