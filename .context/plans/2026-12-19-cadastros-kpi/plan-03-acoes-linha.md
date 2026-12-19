# Plano de implementação — Ações de linha (visualizar, editar, excluir)

Data: 2026-12-19. Situação: aprovado.

Gerado com a skill [implementation-plan](../../skills/implementation-plan/SKILL.md). Índice em [README.md](README.md).

## 1. Escopo e fontes

**Depende de:** [plano 01](plan-01-cadastros-auxiliares.md) (auxiliares) e [plano 02](plan-02-cadastro-kpi.md) (KPI). Fonte: pedido do usuário (sem `RF-*`): em cada cadastro, uma coluna "Ações" com **Visualizar** (abre a `Gaveta` somente leitura), **Editar** (abre a `Gaveta` com o formulário preenchido; salvar atualiza o item) e **Excluir** (abre um alert dialog de confirmação; confirmar remove, cancelar mantém).

**Entregas:** (A) cinco auxiliares via base genérica `CadastroAuxiliar` — **neste plano**; (B) cadastro de KPI — **concluída** (CA-16), reutilizando o contrato abaixo.

## 2. Diretrizes obrigatórias

As mesmas do [plano 01](plan-01-cadastros-auxiliares.md#2-diretrizes-obrigatórias): skills do projeto, só os testes do plano, rodar só testes relacionados, componentes existentes. **Exceção aprovada pelo usuário:** criar o componente compartilhado `DialogoConfirmacao` (sobre o `AlertDialog` do shadcn), para reuso no KPI.

## 3. Arquitetura e reutilização

| Camada | Entregas |
|---|---|
| `src/lib/colecao-em-memoria.ts` | `atualizar(id, dados)` e `remover(id)` (aditivos; itens com `id`) |
| `src/components/ui/alert-dialog.tsx` | AlertDialog do shadcn |
| `src/components/design-system/dialogo-confirmacao.tsx` | `DialogoConfirmacao` (`aberto`, `aoMudarAberto`, `titulo`, `descricao`, `rotuloConfirmar`, `aoConfirmar`); botão destrutivo; registrado em `REGISTRY.md` e em `/design-system` |
| `src/components/icons/` | `IconeVisualizar`, `IconeEditar`, `IconeExcluir` |
| `cadastros-auxiliares` | coluna "Ações", gavetas de visualização e edição, confirmação de exclusão |

**Contrato para o KPI (entrega B):** `acaoLinha` da `Tabela` com três `Botao` `tamanho="icone"` e `aria-label` "Visualizar|Editar|Excluir <nome>"; visualização = `Gaveta` só com leitura e botão Fechar; edição = `Gaveta` "Editar …" com formulário preenchido e `colecao.atualizar`; exclusão = `DialogoConfirmacao` + `colecao.remover`.

## 4. Critérios de aceite e testes

| CA | Origem | Critério | Teste | Nível |
|---|---|---|---|---|
| CA-08 | Pedido | A tabela tem coluna "Ações" com Visualizar, Editar e Excluir por linha (rótulos com o nome do item) | `cadastro-auxiliar.test.tsx` › "CA-08: …" | Integração |
| CA-09 | Pedido | Visualizar abre a gaveta somente leitura com o valor do item, sem Salvar | `cadastro-auxiliar.test.tsx` › "CA-09: …" | Integração |
| CA-10 | Pedido | Editar abre a gaveta preenchida; salvar atualiza a linha | `cadastro-auxiliar.test.tsx` › "CA-10: …" | Integração |
| CA-11 | Pedido | Editar e cancelar mantém o item original | `cadastro-auxiliar.test.tsx` › "CA-11: …" | Integração |
| CA-12 | Pedido | Excluir abre confirmação; confirmar remove a linha | `cadastro-auxiliar.test.tsx` › "CA-12: …" | Integração |
| CA-13 | Pedido | Excluir e cancelar mantém a linha | `cadastro-auxiliar.test.tsx` › "CA-13: …" | Integração |
| CA-14 | Pedido | A coleção atualiza e remove por `id`, notifica quem assina e mantém a lista anterior intacta | `colecao-em-memoria.test.ts` › "CA-14: …" | Unidade |
| CA-15 | Pedido | `DialogoConfirmacao` confirma e fecha ou cancela (Esc) sem confirmar | `dialogo-confirmacao.test.tsx` › "CA-15: …" | Integração |
| CA-16 | Pedido | As mesmas ações no cadastro de KPI: visualizar (4 blocos, só Fechar), editar (salvar/cancelar; código único ignorando o próprio; sem auto-relação), excluir (confirmar/cancelar) e referências em "KPIs relacionados" ajustadas ao excluir ou mudar o código | `kpis-cadastro-acoes.test.tsx`, `kpis-cadastro-edicao.test.tsx` | Integração |

## 5. Definição de conclusão

Testes relacionados passando, cobertura ≥ 80% do código novo, `npm run lint` e `npm run build` sem erros; `execution-03-acoes-linha.md` preenchido.
