# Execução — Fonte do design system

Data: 2026-12-19. Plano: [plan.md](plan.md).

## Entregue

- Pacote trocado de `@fontsource-variable/jost` para `@fontsource-variable/plus-jakarta-sans`; imports em `src/index.css` e `--font-sans` em `src/styles/tema.css`. Todos os componentes herdam a família; nenhum a fixava.
- `tabular-nums` na célula da `Tabela` e no valor do `Totalizador`.
- Página `/design-system`: texto da tipografia atualizado e peso "Black" removido (a fonte vai até 800). Regra `.context/rules/design-system.md` atualizada.
- Teste primeiro: `e2e/design-system.spec.ts` falhou com a Jost (vermelho) e passou após a troca.

## Critérios

CA-01 a CA-04 validados pelo E2E. Não há `RF-*` nesta entrega.

## Verificação

- E2E de design-system, campos, componentes-dados, barra-lateral e início: 19 passando, contra o servidor de desenvolvimento já ativo na porta 5173 (config temporária removida).
- Vitest de `src/components/design-system`, `src/features/design-system` e `src/lib`: 46 passando.
- `npm run lint` e `npm run build`: sem erros.
- Capturas conferidas: tipografia, tabela e gráficos (rótulos dos eixos cabem). O rótulo de destaque da barra não apareceu na captura por causa da animação; a estimativa de 7 px por caractere deve ser revista numa conferência manual.

## Pendências

- Fonte da referência parece ser a Gilroy (comercial): com licença web, trocar o pacote e a pilha.
- Sem commits; aguardando o pedido do usuário.
