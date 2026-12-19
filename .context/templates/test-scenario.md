# Cenário de testes — <Nome da tela>

| | |
|---|---|
| **Tela** | <nome> |
| **Sigla** | <SIGLA> |
| **Rota(s)** | <rotas> |
| **Data** | AAAA-MM-DD |
| **Commit** | <git rev-parse --short HEAD> |
| **Documentos usados** | [spec](../../../functional-requirements/<modulo>/<tela>/<tela>.md) · [endpoints]() · [decisões aprovadas]() |
| **Gerado por** | skill `screen-test-scenarios` |

<!-- Bloco 🚫 de ambiente: copiar de .context/skills/screen-test-scenarios/references/bloco-ambiente.md, conferido com a configuração de ambientes do projeto. -->

## Pré-requisitos

- **Sessão:** o login corporativo é feito pelo usuário humano; o agente nunca digita credenciais.
- **Perfis/usuários de teste:** <...>
- **Massa de dados:** <...> (registros criados usam o prefixo `[TESTE-QA]`).

## Matriz de rastreabilidade

| RF | Descrição curta | Situação no código | Casos |
|---|---|---|---|
| RF-XXX-000 | | Implementado / Divergente / Não implementado | CT-XXX-001 |

## Casos de teste

### 1. Acesso e permissões

#### CT-XXX-001 — <título>

| | |
|---|---|
| **RF relacionados** | |
| **Prioridade** | Alta / Média / Baixa |
| **Tipo** | |
| **⚠ Ambiente** | Somente DEV/QA — abortar se PRD |

**Pré-condições**
-

**Passos**
0. Confirmar ambiente DEV/QA (ver bloco 🚫 de ambiente). Se for PRD ou indefinido, ABORTAR.
1.

**Resultado esperado**
-

**Evidência a coletar**
-

**Limpeza**
-

**Status:** [ ] Não executado · Passou · Falhou · Bloqueado · Abortado · Verificar
**Observações:**

### 2. Carregamento inicial
### 3. Listagem
### 4. Filtros e busca
### 5. CRUD
### 6. Formulários
### 7. Usabilidade e acessibilidade
### 8. Integridade técnica
### 9. Regras de negócio

<!-- Categoria sem casos: "Não se aplica — <motivo e RF>". -->

## ⚠ Divergências e pendências

| Item | Descrição | Pergunta ao usuário | Casos afetados |
|---|---|---|---|
| PEND-XXX-00 | | | |


## Execução

Executar com a skill `screen-test-scenarios` (modo Executar), seguindo `.context/skills/screen-test-scenarios/references/instrucoes-executor.md`: somente DEV ou QA, nunca PRD; o login é feito pelo usuário. O relatório vai para `.context/plans/AAAA-MM-DD-<tela>/test-report.md` (modelo em `.context/templates/test-report.md`).