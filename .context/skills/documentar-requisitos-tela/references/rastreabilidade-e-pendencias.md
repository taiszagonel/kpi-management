# Rastreabilidade, critérios e pendências

Leia antes de redigir RFs ou atualizar uma especificação existente.

## Requisitos e evidências

- Use `RF-<SIGLA>-001` e sequência disponível, preservando os IDs existentes. Se a sigla não estiver definida, solicite-a; não crie identificadores definitivos com sigla presumida.
- Cada RF descreve um comportamento verificável. Separe regras com atores, condições ou efeitos distintos sem fragmentar artificialmente cada palavra ou coluna em um requisito.
- Associe campos, filtros, colunas e ações aos RFs correspondentes; evite duplicar a regra fora de sua definição principal.
- Cite arquivo por link relativo e seção, tabela ou trecho identificável. Registre versão/data da fonte se disponíveis. Não alegue ter consultado código ou anexos apenas citados pelo documento.
- Separe evidência documental de aprovação pelo negócio. Um requisito extraído pode estar bem fundamentado e ainda aguardar validação.

Formato sugerido dentro da seção pertinente ou na seção 7:

```markdown
### RF-<SIGLA>-001 — <comportamento>

<Ator, condição, ação e resultado comprovados pela fonte.>

**Origem:** [documento](caminho-relativo.md), seção <identificação>.
**Critérios de aceite:**
- Dado <contexto documentado>, quando <ação>, então <resultado observável>.
**Pendências relacionadas:** <PENDs, se houver>.
```

Os marcadores deste exemplo são preenchidos na saída; não são requisitos prontos. Inclua ao menos um critério observável por RF definido. Critérios parciais devem indicar exatamente o que depende de esclarecimento, sem estabelecer um resultado presumido.

Sucesso, falha e limites entram quando documentados. Não acrescente mensagens, testes em arquivos, decisões técnicas ou implementações para “completar” um critério. O planejamento de testes pertence à etapa 2.

## Classificação da informação

| Situação | Tratamento |
|---|---|
| Explicitamente documentada | RF com fonte e critério observável; documento ainda sujeito à validação do negócio |
| Decisão efetiva do usuário | Registrar decisão e vinculá-la ao RF/PEND afetado |
| Informação não encontrada | “Não informado” e PEND com pergunta |
| Inferência | Identificar como **Inferido**, manter em PEND e pedir confirmação; não promover a requisito confirmado |
| Conflito entre fontes ou camadas | Citar ambas as evidências, explicar o efeito e pedir decisão |
| Não aplicável comprovado | “Não se aplica”, com fundamento |

Exemplo de conflito a preservar: a UI exige um mínimo de caracteres diferente do aceito pela API. Descreva cada regra e sua origem; pergunte qual comportamento se deseja no novo sistema. Não eleja automaticamente o limite mais restritivo.

## Pendências e decisões

Use `PEND-<SIGLA>-01`, preservando IDs existentes. Amplie a tabela da seção 10:

| ID | Descrição | Por que não foi possível determinar | Fonte | Requisitos afetados | Pergunta ao usuário |
|---|---|---|---|---|---|

Faça perguntas objetivas agrupadas por assunto. Continue com requisitos comprovados enquanto aguarda; perguntas necessárias para identificar a tela/fonte impedem a escolha desse escopo. Se uma pendência ainda não corresponder a RF definido, indique a seção/funcionalidade afetada em vez de inventar um RF.

Quando houver resposta, registre em `decisoes-aprovadas.md`:

- Identificador estável de decisão, conforme padrão existente (ou `DEC-001` e sequência disponível).
- Data e contexto da pergunta, com fontes envolvidas.
- Decisão efetivamente informada pelo usuário, sem ampliar seu alcance.
- RFs e PENDs relacionados e efeitos na especificação.

Atualize a spec e marque a pendência como resolvida, vinculando a decisão e preservando seu histórico. Não crie arquivo de decisões para registrar propostas como se fossem aprovadas.

Se uma nova fonte contrariar decisão aprovada ou RF existente, preserve a evidência anterior e registre o conflito para esclarecimento. Mantenha IDs ao revisar; requisitos retirados por decisão devem manter registro da retirada, sem reutilizar sua numeração.

## Contratos, cobertura e situação

Quando houver contratos relevantes documentados, escreva `endpoints-<tela>.md` com fontes, métodos, caminhos, parâmetros, cabeçalhos, payloads, respostas, erros e RFs relacionados conhecidos. Marque partes desconhecidas; não deduza obrigatoriedade de campo pela simples presença em um payload de exemplo.

Confira o inventário da fonte contra a spec: cada comportamento da tela deve corresponder a RF ou PEND. Itens de outra tela devem estar nos relacionamentos, e detalhes técnicos sem efeito funcional permanecem fora dos requisitos de UI.

Mantenha “Rascunho — aguardando validação do negócio” até aprovação efetiva. Se a aprovação for parcial, registre precisamente seu alcance e as pendências restantes. Na entrega, informe cobertura documental e perguntas abertas; não confunda requisitos documentados com implementados ou testados.
