# Fluxo, dados e assincronia

Os exemplos são ilustrativos. Adapte nomes, bibliotecas e sintaxe ao projeto e ao alvo de compilação.

## Expressões e funções

- Use arrow functions em callbacks quando isso mantiver o código curto e claro. Funções principais podem usar declarações `function` para nomes estáveis e leitura direta, conforme a convenção local; preserve assinaturas e comportamento necessários em integrações que dependem de `this`, construtores ou hoisting.
- Use ternário para escolher um valor simples. Para vários estados, prefira guardas, `if`, `switch` ou um mapeamento completo. Use `if` para executar efeitos.
- Use `?.` quando um valor pode faltar e `??` quando o padrão só cabe para `null` ou `undefined`. `||` continua apropriado quando todos os valores falsy devem acionar o fallback.
- Use template literals quando houver interpolação, desestruturação quando melhorar a leitura e parâmetros padrão quando a ausência de argumento tiver um valor definido. Métodos como `map`, `filter`, `find`, `some` e `every` costumam expressar transformações e consultas; loops continuam úteis quando tornam a lógica mais clara ou evitam trabalho desnecessário.

### Exemplo: ternário aninhado → mapeamento completo

```ts
// ❌ Evite: ternários aninhados para vários estados
const rotulo = status === 'ativo' ? 'Ativo' : status === 'inativo' ? 'Inativo' : 'Bloqueado'

// ✅ Prefira: um Record completo; um novo status sem rótulo vira erro de compilação
type StatusUsuario = 'ativo' | 'inativo' | 'bloqueado'

const ROTULOS_STATUS: Record<StatusUsuario, string> = {
  ativo: 'Ativo',
  inativo: 'Inativo',
  bloqueado: 'Bloqueado',
}

const rotulo = ROTULOS_STATUS[status]
```

### Exemplo: ternário para efeito → `if`

```ts
// ❌ Evite: ternário usado só para disparar efeitos
podeSalvar ? salvar(dados) : toast.error('Preencha os campos obrigatórios.')

// ✅ Prefira
if (!podeSalvar) {
  toast.error('Preencha os campos obrigatórios.')
  return
}
salvar(dados)
```

### Exemplo: `??` preserva valores falsy válidos

```ts
// ❌ Evite: `||` troca 0 por 10, embora 0 seja uma quantidade válida
const quantidade = filtros.quantidade || 10

// ✅ Prefira: só null ou undefined acionam o padrão
const quantidade = filtros.quantidade ?? 10
const nomeFazenda = resposta.fazenda?.nome ?? '-'

// ✅ `||` é adequado quando qualquer falsy deve virar o padrão, como texto vazio
const titulo = campoTitulo.trim() || 'Sem título'
```

## Imutabilidade

- Não altere parâmetros, props, estado React ou dados de caches e stores cuja API espera atualizações imutáveis. Crie novos objetos e arrays nos níveis modificados; considere `readonly` ou `ReadonlyArray` para contratos que proíbem mutação.
- `sort`, `reverse` e `splice` mutam o array. Use uma cópia antes deles ou os métodos imutáveis equivalentes quando o alvo de compilação e o runtime os suportarem.
- `const` impede reatribuir a variável, mas não torna o valor imutável. Verifique também as referências compartilhadas ao atualizar estruturas aninhadas.

### Exemplo: ordenar props sem mutá-las

```tsx
// ❌ Evite: `sort` altera o array recebido por props e o cache de onde ele veio
function TabelaVariedades({ itens }: { itens: Variedade[] }) {
  const ordenados = itens.sort((a, b) => a.nome.localeCompare(b.nome))
  // ...
}

// ✅ Prefira: `toSorted` (ES2023) ou `[...itens].sort(...)` em alvos antigos
function TabelaVariedades({ itens }: { itens: ReadonlyArray<Variedade> }) {
  const ordenados = itens.toSorted((a, b) => a.nome.localeCompare(b.nome))
  // ...
}
```

### Exemplo: atualizar estrutura aninhada

```ts
// ❌ Evite: `const` não impede a mutação; o React não percebe a mudança
function renomearTurno(estado: Programacao, codigo: number, nome: string) {
  estado.turnos.find((turno) => turno.codigo === codigo)!.nome = nome
  return estado
}

// ✅ Prefira: copie apenas os níveis alterados
function renomearTurno(estado: Programacao, codigo: number, nome: string): Programacao {
  return {
    ...estado,
    turnos: estado.turnos.map((turno) => turno.codigo === codigo ? { ...turno, nome } : turno),
  }
}
```

## Promises

- Use `async`/`await` para sequências assíncronas com vários passos ou tratamento de erros. Um `.then` curto pode ser adequado quando combina com a API e permanece claro.
- Não deixe uma Promise sem destino: aguarde, retorne ou trate explicitamente a rejeição. Em handlers que exigem retorno `void`, adote o padrão de tratamento aceito pelo projeto.
- Preserve cancelamento, estados de erro e limpeza de recursos exigidos pelo fluxo e pela infraestrutura de dados do projeto.

### Exemplo: Promise sem destino

```ts
// ❌ Evite: a rejeição some e o erro não chega a ninguém
function aoClicarSair() {
  encerrarSessao()
}

// ✅ Prefira: trate a rejeição de forma explícita
function aoClicarSair() {
  encerrarSessao().catch(() => toast.error('Não foi possível encerrar a sessão.'))
}

// ✅ Ou, quando a falha já é tratada em outro lugar, deixe a intenção visível
void queryClient.invalidateQueries({ queryKey: ['usuarios'] })
```

### Exemplo: preservar cancelamento

```ts
// ✅ Repasse o `signal` recebido do cliente de dados para a requisição
export async function consultarVariedades(consulta: ConsultaVariedades, signal?: AbortSignal) {
  const resposta = await apiClient.get<unknown, unknown>(caminhoVariedades(consulta), { signal })
  return variedadesSchema.parse(resposta)
}

useQuery({
  queryKey: ['variedades', consulta],
  queryFn: ({ signal }) => consultarVariedades(consulta, signal),
})
```
