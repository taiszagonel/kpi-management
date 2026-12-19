# Divisão em um ou mais planos

O objetivo é que cada plano caiba numa entrega revisável, com testes próprios, e que possa ser executado e validado sem depender de partes ainda não implementadas (exceto as dependências declaradas).

## Plano único

Gere um plano só quando **todas** as condições valem:

- até ~25 `RF-*` no escopo;
- no máximo dois fluxos independentes (ex.: listagem + um formulário simples);
- um único contrato de leitura e no máximo um de escrita;
- formulário com até ~6 campos e sem regras entre campos.

Ex.: uma tela de cadastro simples com listagem, filtro curto e formulário de 3 ou 4 campos.

## Vários planos

Divida quando qualquer um vale:

- mais de ~25 `RF-*` no escopo;
- três ou mais fluxos independentes (listagem/filtros, cadastro, edição, exclusão/inativação, ações em lote, exportação, detalhes);
- formulário com muitos campos, máscaras, campos dependentes ou validações cruzadas;
- vários contratos HTTP (ex.: listas de opções carregadas em cadeia, exportação gerada pelo servidor);
- partes com pendências que bloqueiam só uma fatia (isole-as num plano para não travar o resto).

## Como cortar

Corte por **entrega funcional visível ao usuário**, nunca por camada técnica (não faça "plano de API" e "plano de componentes"). Ordem típica:

| Ordem | Entrega | `RF-*` típicos |
|---|---|---|
| 01 | Rota, acesso, listagem, filtros, paginação e estados | 0xx, 1xx, 5xx de listagem |
| 02 | Cadastro (formulário, validações, envio, erros) | 2xx, 3xx de salvar, 4xx de criação |
| 03 | Edição, inativação/exclusão, ações em lote | 25x, 3xx de linha, 42x |
| 04 | Exportação, detalhes, integrações com outras telas | 301, 15x, seção 9 |

Junte entregas pequenas (ex.: cadastro e edição que usam o mesmo formulário ficam no mesmo plano). Uma tela somente leitura costuma virar "listagem + filtros" e "opções dependentes + exportação".

## Regras de cada plano

- Primeira linha da seção 1: por que o plano existe e o que entrega, em uma frase.
- Declarar **Depende de** (planos anteriores) e **Habilita** (planos seguintes).
- `RF-*` transversais (acesso, notificações, estados) ficam no primeiro plano que os exercita; os seguintes só os citam.
- Cada `RF-*` pertence a exatamente um plano. Se dois planos tocam o mesmo `RF-*`, ele fica no primeiro, e o outro registra apenas o teste de regressão necessário.
