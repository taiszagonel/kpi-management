# Execução — Ações de linha (auxiliares)

Data: 2026-12-19. Plano: [plan-03-acoes-linha.md](plan-03-acoes-linha.md).

## Entregue

- Cinco auxiliares (Unidades, Periodicidades, Categorias, Polaridades, Métodos de consolidação), via `CadastroAuxiliar`: coluna "Ações" (cabeçalho agora visível na `Tabela`) com Visualizar, Editar e Excluir (`Botao` ícone, `aria-label` "<Ação> <item>").
- Visualizar: `Gaveta` "Visualizar <nomeItem>" com lista rótulo/valor e só "Fechar". Editar: `Gaveta` "Editar <nomeItem>" com o formulário preenchido; salvar chama `colecao.atualizar`. Excluir: `DialogoConfirmacao`; confirmar chama `colecao.remover`.
- `colecao-em-memoria`: `atualizar(id, dados)` e `remover(id)` (ignoram id inexistente; só notificam se houve mudança); tipo agora exige `T extends { id: string }`.
- Compartilhados: `ui/alert-dialog.tsx` (escrito à mão: o CLI do shadcn tentou sobrescrever `button.tsx` e instalou o pacote errado `cn`, revertido), `DialogoConfirmacao` (index, `REGISTRY.md`, seção "Diálogo de confirmação" em `/design-system`), ícones `IconeVisualizar` (ScanEye), `IconeEditar`, `IconeExcluir`.
- Configuração dos cadastros ganhou `nomeItem`.

## CAs validados

CA-08 a CA-15 (testes em `cadastro-auxiliar-acoes.test.tsx`, `colecao-em-memoria.test.ts`, `dialogo-confirmacao.test.tsx`). **CA-16 (KPI): concluído** (seção abaixo).

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/lib src/components/design-system src/features/cadastros-auxiliares src/features/design-system src/app` | 30 arquivos, 99 testes passando |
| cobertura do código novo | stmts 96,96%, branches 92%, funções 94,59%, linhas 98,11% |
| `npm run lint` / `npm run build` | sem erros (aviso de chunk > 500 kB já existente) |

## Pendências

- Testes manuais no Chrome (SDD 4/5) não executados nesta entrega.
- Nenhum commit feito.

## CA-16 — Ações de linha no cadastro de KPI

**Entregue** (`src/features/kpis/`): `acoes-linha-kpi.tsx` (Visualizar/Editar/Excluir, `aria-label` "<Ação> <código>"), `detalhe-kpi.tsx` (rótulo/valor nos 4 blocos), `gaveta-kpi.tsx` (gaveta grande: Novo KPI, Visualizar/Editar <código>; visualização só com "Fechar"), `kpis-cadastro.tsx` (estado `{modo, item}`, `DialogoConfirmacao`), `FormularioKpi` com prop `kpi` opcional (preenchido; unicidade do código ignora o próprio item) e `BlocoRelacoes` sem o próprio KPI, `utils/kpi-para-formulario.ts`, `utils/referencias-kpi.ts`, `converterFormulario` em `criar-kpi.ts`. Schema inalterado.

**Decisão de borda:** ao excluir um KPI, seu código é removido de "KPIs relacionados" dos demais; por coerência, ao editar o código de um KPI referenciado, a referência dos demais passa ao novo código. A descrição do diálogo de exclusão avisa disso.

**Testes:** `kpis-cadastro-acoes.test.tsx` (ações, visualizar, excluir confirmando/cancelando, referência ao excluir) e `kpis-cadastro-edicao.test.tsx` (editar salvando/cancelando, código próprio × de outro, sem auto-relação, referência ao mudar código). Ajuste em `e2e/cadastros-kpi.spec.ts` (célula `exact: true`: a coluna "Ações" passou a casar com o nome da unidade, quebra herdada da entrega dos auxiliares).

| Comando | Resultado |
|---|---|
| `npx vitest run src/features/kpis src/app` | 50 testes passando |
| cobertura `src/features/kpis/**` | stmts 94,69%, branches 86,84%, funções 91,3%, linhas 99,03% |
| E2E `cadastros-kpi` (config temporária sem `webServer`, apagada) | 1 passando |
| `npm run lint` / `npm run build` | sem erros (aviso de chunk > 500 kB já existente) |

Pendências: testes manuais no Chrome (SDD 4/5) não executados. Nenhum commit.
