---
name: react-test-first
description: Aplicar desenvolvimento orientado por testes a implementações e correções em projetos React, com teste para cada requisito funcional e cobertura mínima de 80%. Use ao criar ou alterar comportamento de aplicações React; não se aplica a mudanças apenas documentais.
---

# Testes primeiro em projetos React

Use esta skill para implementar ou alterar comportamento em qualquer projeto React. Antes de escolher ferramentas, descubra a estrutura, as instruções locais, os requisitos, os scripts e a infraestrutura de testes existentes. Respeite as convenções do projeto para localização, nomes e comandos; não presuma Vite, Vitest, Jest, Playwright, uma pasta `src/` ou um padrão de identificador de requisitos.

## Regras obrigatórias

1. Para cada requisito funcional afetado, crie ao menos um teste automatizado que valide seu comportamento observável. Mantenha rastreabilidade entre o requisito e o teste. Se não houver documento de requisitos, explicite os comportamentos funcionais da tarefa antes de testá-los. Não invente regras para pontos ambíguos.
2. Escreva e execute o teste **antes** de implementar o comportamento. Confirme que ele falha pelo motivo esperado; então implemente, faça-o passar e refatore com os testes passando. Para bugs, o teste deve reproduzir a falha antes da correção.
3. Comprove pelo menos **80% de cobertura de linhas, branches, funções e statements** no código executável novo ou alterado. Não use exclusões para ocultar código difícil de testar. Cobertura numérica não substitui a validação dos requisitos.
4. Siga todos os princípios FIRST, a estrutura Arrange/Act/Assert ou Given/When/Then, testes focados em um comportamento e a escolha de nível proporcional ao risco. Leia [references/principios-e-verificacao.md](references/principios-e-verificacao.md) ao planejar casos, configurar a infraestrutura ou verificar a entrega.

## Fluxo de trabalho

1. Identifique os requisitos e os arquivos afetados. Relacione cada comportamento funcional ao teste que o validará, incluindo sucesso, erros e bordas pertinentes.
2. Descubra a infraestrutura existente e crie os testes junto ao código ou no local convencionado pelo projeto. Se não houver executor ou medição de cobertura, configure-os como parte da implementação. Escolha ferramentas compatíveis com o projeto, sem impor uma stack específica.
3. Execute o ciclo vermelho → verde → refatoração para cada comportamento. Use o nível mais barato que demonstre o requisito; acrescente integração e E2E quando o risco ou o escopo do fluxo exigir.
4. Rode os testes afetados e a suíte necessária, meça a cobertura do código novo ou alterado e execute as verificações locais pertinentes, como lint, tipos e build. Informe resultados, cobertura e a relação requisito → teste. Se alguma verificação não puder ser executada, informe o motivo; não declare a entrega verificada.

Mudanças apenas documentais não exigem teste de aplicação. Em refatorações sem mudança funcional, preserve os testes existentes e cubra lacunas relevantes descobertas.
