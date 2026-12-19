---
name: react-code-standards
description: Aplicar padrões de legibilidade, tamanho, organização e proteção de segredos ao criar, alterar ou revisar código em qualquer projeto React, com JavaScript ou TypeScript. Use em trabalho com código da aplicação; adapte idioma, caminhos e configuração às convenções locais.
---

# Padrões de código para projetos React

Use esta skill ao criar, alterar ou revisar código de uma aplicação React. Antes de editar, identifique as instruções locais, o idioma usado no código, a estrutura, as ferramentas e o estilo do projeto. Aplique as regras ao código novo e aos trechos alterados, sem ampliar a tarefa para refatorações alheias ao objetivo.

## Regras de trabalho

1. Escreva nomes de domínio, comentários necessários e documentação no idioma convencionado pelo projeto. Preserve nomes de APIs, bibliotecas, protocolos e contratos externos.
2. Faça o código se explicar por nomes e funções claros. Use comentários apenas para contexto que o código não consegue expressar, como uma restrição externa ou uma solução temporária não óbvia.
3. Mantenha cada arquivo de código JavaScript, JSX, TypeScript ou TSX com no máximo **100 linhas** e cada função, método ou componente com no máximo **30 linhas**. Separe por responsabilidade, sem criar abstrações artificiais. Para detalhes de contagem e extração, leia [references/legibilidade-e-estrutura.md](references/legibilidade-e-estrutura.md).
4. Evite mais de **3 níveis** de `if`/`else` aninhados. Use guardas para casos de saída quando isso tornar o fluxo mais claro. Funções e métodos recebem no máximo **3 parâmetros**; agrupe argumentos relacionados em um objeto quando necessário.
5. Evite linhas em branco dentro de funções, métodos e componentes. Separe etapas em funções com nomes claros quando isso melhorar a leitura. Em testes, preserve a separação de blocos exigida pela convenção local.
6. Nomeie valores literais que representem regras de negócio ou configuração; deixe literais triviais no lugar. Declare variáveis perto do primeiro uso, no menor escopo útil. Consulte [references/legibilidade-e-estrutura.md](references/legibilidade-e-estrutura.md) para aplicar esses critérios.
7. Nunca inclua credenciais ou segredos no código, em arquivos versionados ou no bundle do navegador. Use o mecanismo de configuração e validação disponível no projeto. Leia [references/configuracao-e-segredos.md](references/configuracao-e-segredos.md) ao lidar com configuração, variáveis de ambiente ou dados sensíveis.

Ao concluir, execute as verificações pertinentes definidas pelo projeto e relate resultados e limitações. Revise alterações automáticas feitas pelas ferramentas. Siga a estratégia de testes exigida pela tarefa, pelo projeto ou por outra skill aplicável.
