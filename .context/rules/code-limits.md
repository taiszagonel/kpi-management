# Limites e convenções de código

Valem para todo código novo ou alterado.

- Código, comentários e documentação em português, seguindo as convenções locais; arquivos em kebab-case e exports nomeados.
- Imports entre camadas com o alias `@/`.
- Até **100 linhas por arquivo** e **30 linhas por função ou componente**.
- Evite `any` e asserções de tipo que escondam erros.
- Testes primeiro: cada requisito funcional afetado tem ao menos um teste rastreável ao seu `RF-*`.
- Cobertura mínima de **80%** (linhas, branches, funções e statements) do código executável novo ou alterado, sem exclusões para esconder lógica.

Os detalhes ficam nas skills [javascript-typescript](../skills/javascript-typescript/SKILL.md), [react-code-standards](../skills/react-code-standards/SKILL.md) e [react-test-first](../skills/react-test-first/SKILL.md).
