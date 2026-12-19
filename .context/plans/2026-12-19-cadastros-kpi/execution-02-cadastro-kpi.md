# Execução — Cadastro de KPI

Data: 2026-12-19. Plano: [plan-02-cadastro-kpi.md](plan-02-cadastro-kpi.md). Implementação em `src/features/kpis/`, `src/components/design-system/campo/` e `e2e/`.

## Funcionalidades entregues

| Item | Situação |
|---|---|
| `/cadastros/kpis`: listagem (código, nome, categoria, periodicidade, meta, responsável, status) com 4 KPIs de exemplo coerentes com os auxiliares | **Concluído** |
| "Novo cadastro" abre a `Gaveta` grande "Novo KPI" com os blocos Identificação, Medição, Gestão e Relações (React Hook Form + Zod) | **Concluído** |
| `CampoAreaTexto` e `CampoSelecaoMultipla` compartilhados (index, `REGISTRY.md`, seção "Campos" de `/design-system`) | **Concluído** |
| E2E do fluxo unidade → KPI | **Concluído** |

Decisões de implementação: categoria, unidade, polaridade, consolidação e periodicidade guardam o **texto** do item auxiliar (valor do select); KPIs relacionados guardam os **códigos**. Meta aceita vírgula ou ponto; defasagem é inteira (≥ 0) e opcional. Status: Ativo, Stand-by e Inativo (corrigido no plano 02). Todos os campos são obrigatórios, exceto defasagem e KPIs relacionados. O ESLint bloqueava o import de `@/features/cadastros-auxiliares` por outra feature (o glob `./*/index.ts` do `except` não casava); `eslint.config.js` agora lista os `index.ts` de cada feature. Import profundo por alias continua bloqueado.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/features/kpis src/components/design-system/campo src/app src/features/design-system` | 19 arquivos, 68 testes passando |
| cobertura de `src/features/kpis/**` e `design-system/campo/**` | linhas 96,15%, branches 100%, funções 92,53%, statements 100% |
| `npx playwright test cadastros-kpi design-system campos` | 12 passando, contra o servidor já ativo na 5173 (config temporária sem `webServer`, apagada em seguida) |
| `npm run lint` | sem erros |
| `npm run build` | sem erros (aviso de chunk > 500 kB já existente; uma execução anterior falhou por arquivos de outro trabalho em andamento, depois concluído) |

## Rastreabilidade

| CA | Evidência |
|---|---|
| CA-01, CA-02, CA-04, CA-05, CA-06, CA-07, CA-09 | `src/features/kpis/components/kpis-cadastro.test.tsx` |
| CA-03 | `src/features/kpis/schemas/kpi-schema.test.ts` (e `utils/criar-kpi.test.ts` para a conversão) |
| CA-08 | `campo-area-texto.test.tsx`, `campo-selecao-multipla.test.tsx` |
| CA-10 | `e2e/cadastros-kpi.spec.ts` |
| Rota e cabeçalho | `src/app/kpis-rota.test.tsx` |

## Commits

Nenhum ainda.

## Pendências

| ID | Situação |
|---|---|
| Etapa 4 (testes manuais) | Não executada (dados em memória; fica para quando houver API) |
