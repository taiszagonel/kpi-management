# Relatório de testes — Design system

Data: 2026-12-19. Ambiente: DEV local (`http://localhost:5173`), Chromium via Playwright.

## Resumo

9 testes E2E passando (cores e fonte, tokens e contraste nos dois temas, troca de tema só da área, teclado, 375 e 1280 px). Captura do tema claro conferida contra a referência da marca.

## Erros encontrados

Nenhum.

## Testes não executados

- Cenário manual no Chrome (`.context/test-scenarios/`): não gerado; a página é ferramenta interna e o E2E cobre os `DS-*`.
- Revisão visual do tema escuro e das larguras de 375 px por captura: só por asserções automáticas.
- Suíte completa da aplicação: fora do escopo do plano.

## Sugestões

- Revisar visualmente o tema escuro e confirmar a decisão sobre `informacao`.
- Na seção de contraste, a razão fica longe do nome do par em telas largas; avaliar uma tabela.
