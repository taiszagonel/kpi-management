---
name: react-development
description: Aplicar boas práticas ao criar ou alterar componentes, hooks e telas React em qualquer projeto. Use em trabalho com código React; adapte estrutura, bibliotecas, estilos e verificações às convenções do projeto.
---

# Desenvolvimento React

Use esta skill ao criar ou alterar código React. Antes de editar, identifique a versão do React, o framework, as instruções locais, a organização do código e as bibliotecas já adotadas. Siga as convenções existentes quando forem compatíveis com o objetivo da tarefa; não presuma uma estrutura de pastas, gerenciador de dados, biblioteca visual ou ferramenta de estilos.

## Regras de trabalho

1. Mantenha componentes com uma responsabilidade clara e, para código novo ou trechos alterados, limite cada componente a **30 linhas**, da declaração ao fechamento. Extraia blocos com significado próprio quando isso melhorar a leitura; não crie abstrações sem uso real. Procure componentes existentes antes de criar versões compartilhadas.
2. Passe props explicitamente entre componentes. Use spread apenas quando fizer parte do contrato de uma integração, de um componente polimórfico ou de um wrapper que encaminha props de forma deliberada; verifique precedência e atributos enviados ao DOM.
3. Use efeitos para sincronizar com sistemas externos. Calcule dados derivados durante o render, trate ações do usuário no evento correspondente e escolha o mecanismo de carregamento de dados apropriado ao framework ou à infraestrutura existente.
4. Memoize cálculos ou valores quando houver custo relevante ou necessidade real de identidade estável. Mantenha dependências completas e evite memoização de operações triviais.
5. Separe transporte, endpoints e regras de cache da apresentação, conforme a arquitetura do projeto. Componentes devem consumir uma interface de dados adequada sem concentrar detalhes de HTTP.
6. Extraia lógica de estado ou efeitos para hooks customizados quando a extração melhorar coesão, reutilização ou legibilidade. Nomeie hooks que chamam hooks com prefixo `use`; funções puras comuns não precisam desse prefixo. Respeite as regras de chamada de hooks.
7. Prefira componentes funcionais. Preserve componentes de classe quando a integração ou versão do React realmente exigir, como certos error boundaries.
8. Use HTML semântico, operação por teclado, nomes acessíveis e atributos ARIA quando necessários. Siga o sistema visual, os tokens e os componentes de interface disponíveis no projeto.

Leia [references/composicao-e-dados.md](references/composicao-e-dados.md) ao trabalhar com composição, props, hooks, efeitos, desempenho ou acesso a dados. Leia [references/interface-e-verificacao.md](references/interface-e-verificacao.md) ao alterar interface, acessibilidade, estilos ou ao verificar a entrega.

Ao concluir, execute as verificações pertinentes definidas pelo projeto, incluindo testes, lint, tipos e build quando existirem. Relate o que foi executado e qualquer limitação. Se outra skill aplicável definir uma estratégia de testes, siga essa estratégia sem duplicá-la aqui.
