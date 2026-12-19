# Execução — Gaveta (drawer) do design system

Data: 2026-12-19. Plano: [plan.md](plan.md).

## Entregue

- `src/components/ui/sheet.tsx`: base de painel lateral sobre o `radix-ui` (sem dependência nova).
- `Gaveta` (`aberta`, `aoMudarAberta`, `titulo`, `descricao`, `icone`, `tamanho` `media`/`grande`, `rodape`, `children`) em `src/components/design-system/`, com `gaveta-cabecalho.tsx` e `use-devolver-foco.ts`; exportada no índice. Ícone `IconeFechar`.
- Visual: painel flutuante à direita (`rounded-painel`, `shadow-elevada`), tela toda abaixo de `sm`, entrada deslizando em `--duracao-longa`, fundo escurecido com desfoque leve, cabeçalho e rodapé fixos e corpo com rolagem própria.
- `/design-system`: seção "Gaveta" (14 seções) com dois exemplos, detalhes de KPI e formulário, ambos com dados fictícios. `REGISTRY.md` atualizado.
- Teste primeiro: CA-01, CA-02 e CA-06 falharam antes da implementação e passaram depois.
- Risco descoberto no E2E: aberta por estado, sem gatilho do Radix, a gaveta não devolvia o foco (CA-03 falhou). Corrigido com `useDevolverFoco`, que guarda o elemento de origem.

## Critérios

CA-01 a CA-06 validados. Não há `RF-*` nesta entrega.

## Verificação

| Comando | Resultado |
|---|---|
| `npx vitest run src/components/design-system/gaveta.test.tsx src/features/design-system src/components/layouts` | passando |
| Cobertura dos arquivos novos (`gaveta`, `gaveta-cabecalho`, `use-devolver-foco`, `secao-gaveta`, exemplos) | linhas 100% / statements 100% / funções 100% / branches 90,9% |
| E2E: gaveta, design-system, barra-lateral, cabecalho-pagina e inicio | 21 passando, contra o servidor já ativo na 5173 (config temporária fora do projeto) |
| `npm run lint` | sem erros |
| `npm run build` | sem erros (aviso de chunk acima de 500 kB já existia) |

Capturas conferidas em 1280 px nos temas claro e escuro.

## Pendências

- Nenhuma tela usa a `Gaveta` ainda; depende das specs de KPIs, Unidades e Periodicidades.
- Testes manuais (etapa 4) não executados: exigem DEV/QA e login do usuário.
- Sem commits; aguardando o pedido do usuário.
