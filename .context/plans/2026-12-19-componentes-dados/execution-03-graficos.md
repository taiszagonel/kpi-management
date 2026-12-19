# Execução — Componentes de dados — Gráficos

Data: 2026-12-19. Plano: [plan-03-graficos.md](plan-03-graficos.md). Implementação em `src/components/design-system/graficos/` e `src/features/design-system/`.

## Funcionalidades entregues

- `GraficoArea`: séries em degrau (`stepAfter`) com gradiente, eixo X, tooltip formatado e legenda com caixas de seleção nativas que ligam e desligam séries.
- `GraficoBarras`: barras horizontais com ícone ou nome por categoria, barra destacada com hachura e rótulo (ex.: "+24,3%"), tooltip formatado.
- `TabelaEquivalente` (só para leitor de tela) e `GraficoVazio`; o desenho fica em `aria-hidden`, com `accessibilityLayer` desligado.
- Cores dos tokens `grafico-N`; animações desligadas com `prefers-reduced-motion`.
- `recharts` 3.11 instalado. Os gráficos saem por `@/components/design-system/graficos`, **fora** do índice `@/components/design-system`: pelo índice, o `recharts` (~450 kB) entrava no pacote inicial. No build ele fica no chunk `design-system`.
- Seção "Gráficos" em `/design-system` (11 seções); `REGISTRY.md` atualizado.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components/design-system src/features/design-system` | 16 arquivos, 40 testes passando |
| cobertura de `src/components/design-system/graficos/**` | 100% linhas, statements e funções; 96,9% branches |
| `npm run lint` e `npm run build` | sem erros |
| `playwright test componentes-dados design-system` | 13 passando, com config temporária (`reuseExistingServer`), já removida |

Conferência visual por captura em 1280 px, nos dois temas: a referência foi reproduzida (degraus, hachura, rótulo, ícone ou nome por categoria).

## Rastreabilidade

| CA | Evidência (teste) |
|---|---|
| CA-03.01 | `grafico-area.test.tsx` › "CA-03.01: remove a série desmarcada"; `e2e/componentes-dados.spec.ts` › "CA-03.01: apaga a área da série desmarcada" |
| CA-03.02 | `e2e/componentes-dados.spec.ts` › "CA-03.02: mostra o valor formatado no tooltip" (área e barras) |
| CA-03.03 | `grafico-barras.test.tsx` › "CA-03.03: oferece os dados em tabela" |
| CA-03.04 | `grafico-area.test.tsx` e `grafico-barras.test.tsx` › "CA-03.04: mostra mensagem sem dados" |

Testes extras (`elementos-svg.test.tsx`): rótulo, tick, hachura, gradientes e formatação do tooltip, que o jsdom não desenha dentro do `ResponsiveContainer`; servem à cobertura mínima.

## Commits

Nenhum: aguardando pedido do usuário.

## Pendências

| Item | Situação |
|---|---|
| Contraste AA das barras não destacadas (`grafico-2` a 30% de opacidade sobre o cartão, como na referência) | Não passa 3:1 por construção; decorativas, valor disponível no tooltip e na tabela. Conferir em DEV |
| Comparação em 375 px e demais verificações em DEV | Captura feita só em 1280 px; 375 px não executada |
| Cenário de testes manuais e `test-report.md` (etapa 4) | Não executados |
