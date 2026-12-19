---
name: javascript-typescript
description: Aplicar práticas de JavaScript e TypeScript ao criar, alterar ou revisar código em projetos React. Use para decisões de tipagem, funções, controle de fluxo, imutabilidade, módulos e código assíncrono; adapte sintaxe, ferramentas e verificações ao projeto.
---

# JavaScript e TypeScript em projetos React

Use esta skill ao trabalhar em arquivos JavaScript, TypeScript, JSX ou TSX de um projeto React. Descubra primeiro a versão da linguagem, o `tsconfig` ou a configuração JavaScript, o framework, as regras de lint, os scripts e as convenções do repositório. Aplique as orientações ao código novo e aos trechos alterados; preserve contratos públicos e evite refatorações fora do escopo.

## Regras de trabalho

1. Prefira `const`; use `let` quando houver reatribuição. Evite `var`. Use igualdade estrita (`===` e `!==`), inclusive em verificações de `null` e `undefined`.
2. Em TypeScript, modele contratos importantes com tipos claros. Prefira `unknown` com validação ou estreitamento para dados externos e erros; evite `any`, asserções de tipo, `!` e supressões que escondam erros. Deixe o compilador inferir tipos locais evidentes. Leia [references/tipagem-e-modulos.md](references/tipagem-e-modulos.md) ao definir tipos, APIs, imports ou exports.
3. Escolha `function` ou arrow conforme o papel da função e as convenções locais. Use callbacks concisos quando forem legíveis. Prefira guardas e `if` para ramificações complexas; não aninhe ternários nem use ternários para efeitos.
4. Use `?.` para acesso opcional e `??` quando apenas `null` ou `undefined` devem acionar o valor padrão. Preserve `0`, `false` e `''` quando forem valores válidos.
5. Não mute props, estado React ou outros dados tratados como imutáveis. Atualize objetos e coleções criando novos valores; escolha métodos de cópia compatíveis com o runtime e o alvo de compilação.
6. Trate Promises explicitamente com `await`, `return` ou um tratamento de erro apropriado. Use `async`/`await` quando melhorar a leitura do fluxo; preserve APIs que exigem callbacks ou encadeamento.

Leia [references/fluxo-e-dados.md](references/fluxo-e-dados.md) ao trabalhar com condicionais, coleções, atualizações de estado ou assincronia.

Ao terminar, execute as verificações pertinentes que o projeto oferecer, como lint, checagem de tipos, testes e build. Revise alterações automáticas das ferramentas e informe resultados e limitações. Siga as exigências de testes da tarefa, do repositório ou de outra skill aplicável.
