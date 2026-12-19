---
name: documentar-requisitos-tela
description: Etapa 1 (Especificação) do SDD. Cria ou atualiza requisitos funcionais de uma tela a partir dos documentos em .context/docs/, com RFs rastreáveis, critérios de aceite e pendências explícitas. Use quando pedirem para documentar requisitos da tela X, gerar sua especificação funcional ou extrair requisitos da documentação, inclusive por nome, sigla, rota ou caminho da fonte. Não use para gerar planos de implementação, implementar código ou executar testes manuais.
---

# Documentar requisitos funcionais de uma tela

Transforme a documentação de origem em uma especificação do que a tela exibe e permite fazer, independente de tecnologia. A saída alimenta as skills `implementation-plan` e `screen-test-scenarios`.

## Regras inegociáveis

1. **Não invente comportamento.** Cada requisito e critério de aceite deve ter origem identificável em documento ou decisão do usuário. Padrões comuns de UI não comprovam colunas, filtros, campos, mensagens ou operações.
2. **Ausência de informação não significa ausência de funcionalidade.** Use “Não informado” e registre `PEND-*`; use “Não se aplica” somente com fundamento explícito.
3. **Não resolva inferências ou conflitos por suposição.** Pergunte ao usuário e registre apenas as respostas efetivamente fornecidas em `decisoes-aprovadas.md`. Continue documentando o conteúdo comprovado enquanto aguarda.
4. **Preserve a história.** Ao atualizar, mantenha IDs, decisões aprovadas e informações válidas. Não renumere RFs nem substitua silenciosamente uma regra divergente; registre a divergência e seus efeitos.
5. **Documentar não é validar a implementação.** Não declare um RF implementado ou testado por estar descrito na fonte, nem declare o documento aprovado sem validação do usuário.

## Fluxo de trabalho

1. **Anunciar.** Antes das leituras da etapa, imprima no terminal, em linhas próprias: `▶ Skill do projeto: documentar-requisitos-tela` e `▶ SDD 1/5 Especificação: <tela ou fonte>`.
2. **Ler as convenções.** Consulte `AGENTS.md`, `.context/rules/`, o [índice de requisitos](../../functional-requirements/README.md) e o [modelo de especificação](../../templates/functional-requirement.md). A inexistência da spec não impede esta skill: sua finalidade é criá-la.
3. **Localizar a entrada.** Aceite nome, sigla, rota ou caminho. Localize a fonte em `.context/docs/` e leia integralmente o documento pertinente, inclusive seções compartilhadas que afetem a tela. Registre arquivo, versão/data quando informadas e seções utilizadas. Não presuma que anexos ou código citados estão disponíveis.
4. **Delimitar.** Identifique tela e módulo; consulte specs relacionadas, contratos `endpoints-*.md` e decisões aprovadas existentes. Se a fonte abranger várias telas, extraia somente a solicitada e suas dependências. Se tela, módulo ou fonte forem ambíguos, peça esclarecimento antes de escolher. Não invente sigla de negócio; solicite-a se não existir nas fontes ou specs.
5. **Tratar impedimentos.** Fonte ausente ou ilegível: informe o impedimento e solicite a informação necessária. Fonte parcial: produza rascunho com o que foi comprovado e pendências explícitas. Falta de dados para uma seção não bloqueia as demais.
6. **Inventariar e extrair.** Leia [references/cobertura-funcional.md](references/cobertura-funcional.md). Relacione cada comportamento da fonte com a seção de destino e seu RF; registre o que pertence a outra tela como relacionamento, sem ampliar o escopo.
7. **Estruturar RFs e lacunas.** Leia [references/rastreabilidade-e-pendencias.md](references/rastreabilidade-e-pendencias.md). Redija requisitos verificáveis, critérios observáveis e perguntas objetivas. Diferencie interface, API, comportamento legado e decisões para o novo sistema quando a fonte fizer essa distinção.
8. **Escrever.** Use as seções do modelo existente, acrescentando subseções e tabelas conforme necessário. Inclua resumo na identificação, fontes consultadas e rastreabilidade. Não duplique regras em vários lugares: referencie os RFs. Mantenha situação “Rascunho — aguardando validação do negócio” até aprovação efetiva.
9. **Integrar e revisar.** Atualize o índice de requisitos, confira a cobertura e os links, execute a autoverificação abaixo e apresente as pendências ao usuário. Não avance automaticamente para plano, implementação, navegador ou commit.

## Saída

| Documento | Caminho |
|---|---|
| Especificação | `.context/functional-requirements/<modulo>/<tela>/<tela>.md` |
| Decisões efetivamente aprovadas, quando houver | `.context/functional-requirements/<modulo>/<tela>/decisoes-aprovadas.md` |
| Contratos HTTP documentados, quando houver | `.context/functional-requirements/<modulo>/<tela>/endpoints-<tela>.md` |
| Índice atualizado | `.context/functional-requirements/README.md` |

Reutilize nomes e pastas existentes. Para novos caminhos, siga as convenções locais de kebab-case e organização por módulo/tela, com links relativos. Não crie arquivos opcionais vazios.

Contratos ficam separados da descrição funcional: registre somente métodos, parâmetros, cabeçalhos, payloads, respostas e erros comprovados pela fonte, vinculando-os aos RFs. Não deduza controle de interface a partir da mera existência de endpoint ou campo de banco.

Em pedidos limitados à especificação, anuncie as etapas não executadas em linhas próprias:

```text
⏭ SDD 2/5 Plano pulada: escopo limitado à documentação de requisitos
⏭ SDD 3/5 Implementação pulada: escopo limitado à documentação de requisitos
⏭ SDD 4/5 Testes manuais pulada: escopo limitado à documentação de requisitos
⏭ SDD 5/5 Execução pulada: sem entrega de implementação a registrar
```

Se houver pedido explícito de continuação, aplique as skills das etapas correspondentes e siga `AGENTS.md`.

## Autoverificação antes de entregar

- [ ] Fonte pertinente lida integralmente; versão e seções identificáveis registradas.
- [ ] Tela, módulo, sigla, resumo, atores e escopo delimitados sem suposições.
- [ ] Todas as funcionalidades da tela identificadas na fonte têm RF ou pendência rastreável.
- [ ] Colunas, filtros, campos e ações descritos individualmente; obrigatoriedade sustentada por evidência.
- [ ] Perfis, restrições, dependências, estados e condições documentados quando conhecidos.
- [ ] RFs únicos e estáveis, com origem e critérios de aceite observáveis sem comportamento inventado.
- [ ] Inferências, informações ausentes e conflitos identificados como PENDs, com perguntas ao usuário.
- [ ] Decisões registradas correspondem a respostas reais; pendências resolvidas preservam o histórico.
- [ ] Contratos separados e vinculados, sem inferir controles de UI a partir da API.
- [ ] Links relativos válidos, índice atualizado e situação do documento coerente com a validação recebida.

Ao terminar, mostre arquivos gerados/atualizados, RFs documentados e pendências que exigem resposta. Informe que a documentação não comprova implementação ou testes da tela.

## Exemplo de invocação

“Use a skill documentar-requisitos-tela para documentar a tela Pedidos a partir de `.context/docs/especificacao-funcional.md`.”
