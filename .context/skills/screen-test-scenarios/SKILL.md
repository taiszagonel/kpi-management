---
name: screen-test-scenarios
description: Etapa de testes manuais automatizados do SDD. Tem dois modos — (1) gerar, em português, o cenário de testes de uma tela a partir do documento de requisitos funcionais (RF-*, PEND-*, endpoints, decisões aprovadas) e do código implementado, cobrindo todas as ações que um usuário real pode realizar (acesso e permissões, listagem, filtros, CRUD, formulários, usabilidade, acessibilidade, responsividade, rede e console); (2) executar esse cenário no Chrome (mcp__claude-in-chrome__*), com login feito pelo usuário, e escrever um relatório direto ao ponto (resumo, erros, testes não executados e motivo, sugestões). Execução somente em DEV ou QA, nunca em PRD. Use SEMPRE que pedirem para "gerar cenário de testes", "criar roteiro de testes", "casos de teste da tela X", "plano de QA da tela", "testar a tela X no navegador", "executar o cenário de testes", "rodar os testes manuais", "validar a tela no ambiente de QA/DEV" ou equivalente, mesmo que informem só o nome da tela, a rota ou a sigla (ex.: USU). Não use para testes unitários (Vitest), E2E automatizados (Playwright) nem para documentar requisitos (use documentar-requisitos-tela).
---

# Testes manuais automatizados de uma tela

Esta skill cobre a etapa 4 do fluxo SDD (ver `AGENTS.md`): um agente monta o roteiro de testes de uma tela e o executa no Chrome real do usuário, como um usuário real faria, e registra o resultado. São dois modos:

| Modo | Quando | Entrada | Saída |
|---|---|---|---|
| **Gerar** | Não existe cenário da tela, ou a spec/o código mudou desde o último | Spec + código | `.context/test-scenarios/<modulo>/<tela>/cenario-testes.md` |
| **Executar** | Existe cenário atualizado e a tela está disponível em DEV ou QA | Cenário | `.context/plans/AAAA-MM-DD-<tela>/test-report.md` |

Pedido de "testar a tela" sem cenário existente: gere primeiro, mostre o resumo ao usuário e então execute. Se o cenário existir, compare o commit do cabeçalho com `git log` dos arquivos da tela e da spec; se houver mudança depois dele, regenere antes de executar.

## Regra 1 — inegociável: somente DEV ou QA, nunca PRD

O agente age no navegador real, com a sessão corporativa real. Em PRD, um caso de "criar", "editar" ou "excluir" altera dados de produção e pode mexer em acessos de pessoas reais na conta corporativa. Por isso a regra aparece em **três lugares**, sem exceção:

1. Aqui, como primeira regra da skill.
2. No topo de **cada cenário gerado**, com o bloco 🚫 canônico de [references/bloco-ambiente.md](references/bloco-ambiente.md).
3. Em **cada caso de teste**, como passo 0: "Confirmar ambiente DEV/QA (ver bloco 🚫 de ambiente). Se for PRD ou indefinido, ABORTAR."

A lista de hosts permitidos e proibidos fica em [references/bloco-ambiente.md](references/bloco-ambiente.md). A cada uso, compare-a com a configuração de ambientes do projeto (por exemplo `src/config/ambientes.ts`): se o código tiver um host que o bloco não tem, ou vice-versa, avise o usuário e não acrescente host permitido por conta própria. `localhost` não garante DEV: um servidor local pode apontar para a API de PRD, por isso o bloco exige conferir também o destino das requisições.

## Modo Gerar

### Entradas

1. **Especificação.** Localize a tela no índice `.context/functional-requirements/README.md` e leia o documento da tela (`<modulo>/<tela>/<tela>.md`), o `endpoints-*.md`, o `decisoes-aprovadas.md` (quando existirem) e os documentos relacionados que a tela cita (ex.: Perfil para permissões).
   - **Sem documento de requisitos: pare** e peça esclarecimento. O código mostra o que a tela faz, não o que ela deveria fazer.
2. **Código implementado.** Em `src/features/<domínio>/` e na rota em `src/app/` (`src/config/paths.ts`, rotas do router), leia: componentes, hooks, schemas Zod (validações, mensagens, máscaras, limites), clientes HTTP, `src/config/endpoints.ts`, `src/config/chaves-consulta.ts`, guards e permissões, estados de carregamento/vazio/erro, toasts, modais de confirmação, paginação, ordenação e filtros.
   - **Tela ainda não implementada: pare** e informe. Só gere um rascunho baseado apenas na spec se o usuário pedir explicitamente; nesse caso, marque o cabeçalho como "Rascunho — baseado só na spec; revalidar após a implementação" e todos os casos como `⚠ VERIFICAR`.
3. **Cruzamento spec × código.** Monte a matriz `RF-*` → `Implementado` / `Divergente` / `Não implementado`. Divergências e `PEND-*` **não** viram comportamento esperado inventado: entram como casos `⚠ VERIFICAR` (o executor registra o que observou, sem julgar Passou/Falhou) e vão para a seção "⚠ Divergências e pendências", cada uma com uma pergunta ao usuário. Um cenário que "decide" um PEND transforma suposição em critério de aceite.

### Cobertura

O cenário deve cobrir **todas as ações que um usuário real pode realizar na tela**. Percorra todo o [references/checklist-cobertura.md](references/checklist-cobertura.md): cada categoria vira um grupo de casos ou recebe uma justificativa curta de "Não se aplica" (ex.: "Não há exclusão nesta tela — RF-USU-008"). Além do checklist, crie ao menos um caso para cada `RF-*` testável de regra, cálculo ou estado.

### Saída

Arquivo `.context/test-scenarios/<modulo>/<tela>/cenario-testes.md` (mesmos `<modulo>/<tela>` da pasta da spec), a partir de `.context/templates/test-scenario.md`. Estrutura, nesta ordem:

1. Cabeçalho: tela, sigla, rota(s), data, commit (`git rev-parse --short HEAD`), documentos usados (links relativos).
2. Bloco 🚫 de ambiente.
3. Pré-requisitos: perfis e usuários de teste, massa de dados. O login é feito pelo usuário humano (ver Modo Executar).
4. Matriz de rastreabilidade `RF-*` → situação no código → IDs dos casos.
5. Casos agrupados pelas categorias do checklist, no formato de [references/exemplo-caso.md](references/exemplo-caso.md):
   - **ID** `CT-<SIGLA>-<NNN>` (numeração em blocos por categoria, ex.: 001–019 acesso, 020–039 listagem...)
   - **Título**, **RF relacionados**, **Prioridade** (Alta/Média/Baixa), **Tipo** (funcional, validação, permissão, usabilidade, acessibilidade, responsividade, integração)
   - **⚠ Ambiente:** "Somente DEV/QA — abortar se PRD"
   - **Pré-condições**
   - **Passos** numerados a partir do passo 0 (ambiente), acionáveis pelo agente do Chrome: elemento identificado por rótulo visível ou papel acessível (nunca por classe CSS ou seletor gerado), valor exato a digitar e ferramenta sugerida (`find`, `form_input`, `computer`, `read_page`, `read_network_requests`, `read_console_messages`, `resize_window`, `javascript_tool`). Em casos que gravam dados, repita a verificação de ambiente imediatamente antes do clique que grava.
   - **Resultado esperado** objetivo e verificável: texto exato da mensagem ou toast, linha que deve aparecer, requisição (método, URL relativa, payload relevante) e status.
   - **Evidência a coletar**, **Limpeza**, **Status** (`[ ] Não executado` · Passou · Falhou · Bloqueado · Abortado · Verificar) e **Observações**.
6. "⚠ Divergências e pendências": `PEND-*` e diferenças spec × código, com a pergunta ao usuário e os casos afetados.

### Qualidade

- **Não invente comportamento.** Todo resultado esperado cita a origem: `RF-*`, decisão em `decisoes-aprovadas.md` ou `arquivo:linha`. Sem origem, o caso é `⚠ VERIFICAR`.
- **Textos exatos.** Copie rótulos, mensagens e toasts do código e da spec, com a acentuação original; a execução compara literalmente.
- **Dados identificáveis.** Registros criados usam o prefixo `[TESTE-QA]` e são limpos ao final. Quando a tela não permite criar dados, o caso indica qual registro de teste usar e como restaurar o valor original.
- **Efeitos fora do sistema** (ex.: papéis no provedor de identidade corporativo): Prioridade Alta, usuário de teste dedicado nos pré-requisitos e restauração do estado original descrita.
- **Autoverificação antes de salvar:** (a) bloco 🚫 no topo; (b) todo caso com passo 0 e linha "⚠ Ambiente"; (c) todo `RF-*` testável na matriz com caso ou justificativa; (d) todo `PEND-*` na seção de pendências.

Ao terminar o modo Gerar, mostre ao usuário: caminho do arquivo, total de casos por categoria, `RF-*` sem cobertura e motivo, divergências e pendências que precisam de resposta.

## Modo Executar

Siga integralmente [references/instrucoes-executor.md](references/instrucoes-executor.md). Em resumo:

1. **Ambiente:** pergunte ao usuário em qual ambiente (DEV ou QA) e por qual URL testar, se ele não tiver dito. Execute o bloco 🚫 antes do primeiro caso e antes de cada ação que grava dados.
2. **Login pelo usuário:** ao abrir a aplicação, se aparecer a tela de login ou a do provedor de identidade (SSO), **pause e peça ao usuário que entre** no Chrome; continue só depois que ele confirmar. O agente nunca digita, pede ou guarda credenciais, porque elas dariam ao agente (e ao histórico da conversa) acesso à conta corporativa. Se a sessão expirar no meio da execução, pause de novo da mesma forma.
3. **Casos:** execute todos, na ordem do cenário, registrando o status de cada um no próprio cenário e as evidências.
4. **Relatório:** escreva `.context/plans/AAAA-MM-DD-<tela>/test-report.md` a partir de `.context/templates/test-report.md`. Se a pasta da entrega ainda não existir, crie-a com a data de hoje. Se já houver um relatório no mesmo dia e ambiente, acrescente o sufixo `-2`, `-3`...

O relatório é **direto ao ponto**: quem lê quer saber em um minuto se a tela está pronta e o que precisa ser corrigido. Ele tem só quatro seções — resumo, erros encontrados, testes não executados (com o motivo) e sugestões — e cada item cita o ID do caso (`CT-*`) e o `RF-*`. Não repita os casos que passaram nem copie o cenário; os detalhes ficam no cenário e nas evidências.

Ao terminar o modo Executar, mostre ao usuário o caminho do relatório e o resumo dele, e indique os `RF-*` validados para o `execution.md` da entrega (etapa 5 do SDD).
