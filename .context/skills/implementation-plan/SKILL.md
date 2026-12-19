---
name: implementation-plan
description: Etapa 2 (Plano) do SDD. Gera um ou mais planos de implementação a partir do documento de requisitos funcionais de uma tela (`.context/functional-requirements/`), dividindo telas complexas por entrega funcional (ex.: listagem e filtros; cadastro; edição e inativação), com critérios de aceite para cada `RF-*` e testes rastreáveis para cada critério. Use SEMPRE que pedirem para "criar o plano de implementação da tela X", "planejar a tela X", "quebrar a spec em tarefas/entregas", "gerar plano a partir dos requisitos" ou equivalente, mesmo que informem só a sigla (ex.: USU, CCEN), a rota ou o caminho da spec. Não use para documentar requisitos (documentar-requisitos-tela), gerar ou executar cenários de testes manuais (screen-test-scenarios) nem para implementar código.
---

# Plano de implementação a partir dos requisitos funcionais

Esta skill gera os planos da etapa 2 do fluxo SDD (ver `AGENTS.md`). **Ela não implementa código**: lê a spec e o projeto, divide o trabalho em entregas e escreve planos que outro agente ou dev executará com as skills de implementação.

## Regras inegociáveis

1. **Não invente comportamento.** Todo critério de aceite cita a origem: `RF-*` ou decisão de `decisoes-aprovadas.md`. `PEND-*`, itens **Inferido** e conflitos não viram critério por suposição: pergunte ao usuário e registre a resposta em `decisoes-aprovadas.md`, ao lado da spec. Sem documento de requisitos, **pare** e peça esclarecimento.
2. **Todo `RF-*` do escopo tem ao menos um critério de aceite, e todo critério tem ao menos um teste** (arquivo, nome do caso e nível). Nenhum teste existe sem um critério que o justifique.
3. **Todo plano gerado contém a seção "Diretrizes obrigatórias"**, copiada literalmente de [references/diretrizes-obrigatorias.md](references/diretrizes-obrigatorias.md): uso obrigatório das skills de `.context/skills/`, nenhum teste desnecessário, execução só dos testes relacionados e reutilização dos componentes e do padrão visual existentes.
4. **Reutilize antes de planejar algo novo.** Todo componente de UI citado no plano existe em `src/components/REGISTRY.md` ou em `@/components/design-system`. Se faltar um componente (ex.: paginação, seletor de data), registre-o como pendência e pergunte ao usuário. Não planeje um componente compartilhado novo sem pedido prévio.

## Fluxo de trabalho

1. **Localizar a spec.** Pelo [índice](../../functional-requirements/README.md), encontre a tela por sigla, nome, rota ou caminho. Leia a spec inteira, os documentos relacionados que ela cita e que o escopo afeta, o contrato HTTP (`endpoints-*.md` ou o Anexo A da spec) e o `decisoes-aprovadas.md`, quando existirem.
2. **Diagnosticar o projeto.** Leia `AGENTS.md`, `.context/rules/`, `src/components/REGISTRY.md`, `src/components/design-system/index.ts`, `src/config/` (`paths.ts`, `endpoints.ts`, `chaves-consulta.ts`), `src/lib/api-client.ts`, `src/testing/` (MSW) e as features em `src/features/`. Anote o que será reutilizado (com caminho) e o que falta.
3. **Inventariar requisitos.** Liste todos os `RF-*` da spec e agrupe-os por funcionalidade (acesso, listagem, filtros, exportação, formulário, ações, estados). Liste `PEND-*`, inferências e conflitos com os `RF-*` afetados.
4. **Decidir a divisão.** Aplique os critérios de [references/divisao-em-planos.md](references/divisao-em-planos.md) para gerar um plano único ou vários planos por entrega. Cada plano é entregável e testável sozinho; registre ordem e dependências.
5. **Perguntar antes de concluir.** Apresente ao usuário as pendências que bloqueiam critérios, com uma pergunta objetiva por item e, quando útil, uma recomendação. Registre as respostas em `decisoes-aprovadas.md`. Pendências que o usuário adiar ficam abertas no plano, com os critérios afetados marcados como bloqueados.
6. **Escrever os planos** a partir de [`.context/templates/plan.md`](../../templates/plan.md), com critérios e testes conforme [references/criterios-e-testes.md](references/criterios-e-testes.md).
7. **Autoverificar** (seção abaixo) e apresentar o resumo ao usuário.

## Saída

| Situação | Arquivos |
|---|---|
| Plano único | `.context/plans/AAAA-MM-DD-<tela>/plan.md` |
| Vários planos | `.context/plans/AAAA-MM-DD-<tela>/README.md` (índice) e `plan-01-<entrega>.md`, `plan-02-<entrega>.md`… |

`<tela>` é o nome da pasta da spec (a mesma de `<modulo>/<tela>`); se o mesmo nome existir em outro módulo, prefixe o contexto (ex.: `consulta-<tela>`); `<entrega>` é curto e em kebab-case (ex.: `listagem-filtros`, `cadastro-edicao`). O índice segue [references/indice-planos.md](references/indice-planos.md): todo `RF-*` da spec aparece em exatamente um plano ou é declarado fora do escopo, com o motivo. Os `execution.md` e `test-report.md` da entrega ficam na mesma pasta; com vários planos, use `execution-01-<entrega>.md` etc.

## Autoverificação antes de entregar

- [ ] Todo `RF-*` do escopo tem critério de aceite; todo critério tem ao menos um teste com arquivo, caso e nível.
- [ ] Nenhum teste sem critério associado; nenhum teste de detalhe de implementação ou de componente compartilhado já coberto.
- [ ] Todo componente de UI citado existe no registro ou está como pendência perguntada ao usuário.
- [ ] Nenhum `PEND-*` ou item **Inferido** resolvido por suposição; os bloqueados estão marcados.
- [ ] Seção "Diretrizes obrigatórias" presente e literal em cada plano.
- [ ] Com vários planos: índice com ordem, dependências e cobertura completa de `RF-*`.
- [ ] Item novo no menu: ícone ainda não usado no menu, citado no plano, conforme `.context/rules/routing.md`.
- [ ] Caminhos de arquivos seguem `.context/rules/folder-structure.md` e `routing.md`.

Ao terminar, mostre ao usuário: os arquivos gerados, quantos planos e por que essa divisão, a cobertura de `RF-*` (incluídos, fora do escopo) e as pendências ainda abertas.
