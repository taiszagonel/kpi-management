# Cobertura funcional da especificação

Leia durante o inventário de requisitos. Use este roteiro para verificar cobertura, não para acrescentar funções ausentes na fonte. Preserve as dez seções do [modelo](../../../templates/functional-requirement.md); acrescente subseções para filtros, critérios e fontes quando necessário.

## 1. Identificação e resumo

Informe nome, sigla, módulo, data do levantamento, situação do documento, forma de acesso, rota e funcionalidade exigida, quando conhecidas. Escreva um resumo concreto com responsabilidade, atores, operações e escopo dos registros visíveis (próprios, terceiros, equipe ou outro).

Exemplo de redação, somente quando comprovado: “Esta tela permite ao usuário visualizar e acompanhar os registros que criou, consultar seus detalhes e executar as ações permitidas para cada situação.” Não atribua cadastro, edição ou remoção por analogia.

## 2 e 3. Perfis e diferenciação de acesso

Registre quem pode acessar e as diferenças de dados, campos e ações por perfil. Inclua restrições por proprietário, vínculo, estado ou condição e o comportamento sem permissão, quando documentado. Separe permissão de acesso à tela de autorização para uma operação ou registro.

## 4. Tabelas, listagens, busca e filtros

Descreva colunas individualmente, significado, origem funcional, formato, visibilidade e interação. Documente ordenação inicial/permitida, paginação, seleção, ações por linha/em lote, indicadores, contadores, abas e agrupamentos quando previstos.

| Coluna | Significado/origem funcional | Formato | Visibilidade e interação | RF |
|---|---|---|---|---|

Crie uma subseção para busca e filtros. Para cada filtro, registre tipo, finalidade, opções, valor inicial, combinação com outros filtros, aplicação automática ou explícita, limpeza e efeito na lista/indicadores, conforme a evidência.

| Filtro | Tipo e finalidade | Opções e valor inicial | Aplicação e limpeza | RF |
|---|---|---|---|---|

Parâmetros aceitos pela API não comprovam que existem controles correspondentes na tela. Registre a limitação da evidência.

## 5. Formulários e superfícies de interação

Separe criação, edição, visualização e outras operações. Informe modal, página, painel ou etapas apenas se a fonte determinar; se não, registre a superfície como pendente.

Use a tabela do modelo e expanda-a ou divida-a em tabelas legíveis para cobrir, por campo: nome, tipo funcional, obrigatoriedade, valor inicial, opções, validações, limites, formato/máscara, editabilidade, visibilidade, dependências e RF.

- Obrigatoriedade: **Sim**, **Não**, **Condicional (condição documentada)** ou **Não informada (PEND)**. Ausência de indicação não significa opcional.
- Diferencie condições e validações de criação e edição.
- Documente envio, cancelamento, fechamento e alterações não salvas somente quando especificados.
- Inclua anexos, quantidade, tamanho, formatos, inclusão/remoção/download e permissões, conforme a fonte.
- Não invente rótulos ou mensagens literais. Quando a fonte só define o resultado, descreva-o sem criar texto oficial.

## 6. Ações e comportamentos

Para cada ação, registre gatilho, atores, condições/estado, dados exigidos, confirmação, resultado, feedback e efeitos na tela (quando conhecidos).

| Ação | Quem e quando pode executar | Dados/confirmação | Resultado e feedback | RF |
|---|---|---|---|---|

Inclua cadastro, edição, remoção, cancelamento, reabertura, aprovação ou exportação apenas se previstos. Diferencie exclusão, exclusão lógica, inativação e cancelamento. Ações em outras telas devem ser vinculadas à respectiva responsabilidade.

## 7. Regras de negócio

Registre RFs sobre validações, cálculos, restrições, dependências, datas, prazos, propriedade, permissões, transições e integrações com efeito funcional. Para transições, informe estado de origem/destino, ator, condição e efeito conhecidos.

Não trate um diagrama de trajetos principais como matriz completa de transições. Identifique lacunas. Preserve diferenças entre UI e API; não escolha silenciosamente qual comportamento prevalece.

## 8. Estados da tela

Documente carregamento, ausência de registros, busca sem resultados, erro, falta de permissão, processamento, recuperação de falhas e prevenção de envio duplicado quando sustentados pela fonte. Se não descritos, registre lacunas relevantes; o modelo não é evidência do comportamento esperado.

## 9. Subtelas e telas relacionadas

Relacione detalhes, abas, modais, navegação e dados transferidos entre fluxos. Delimite o que pertence à tela solicitada e referencie specs relacionadas existentes. Não produza specs de outras telas sem pedido.

## 10. Pendências

Use a tabela do modelo, acrescentando fonte e pergunta objetiva. Siga [rastreabilidade-e-pendencias.md](rastreabilidade-e-pendencias.md) para IDs, decisões, conflitos e critérios de aceite.
