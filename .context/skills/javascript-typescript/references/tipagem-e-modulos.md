# Tipagem e módulos

Os exemplos são ilustrativos. Confirme no `tsconfig` e nas dependências do projeto quais recursos e bibliotecas estão disponíveis.

## Contratos TypeScript

- Dê nome a tipos de domínio, props, parâmetros e retornos que formam contratos entre partes do sistema. Tipe os parâmetros e declare o retorno quando isso proteger um contrato, sobretudo objetos, coleções de objetos, Promises e APIs públicas. Evite anotações que só repetem uma inferência local evidente.
- Siga a convenção do projeto ao escolher `type` ou `interface`. Uniões discriminadas, literais e genéricos ajudam a representar casos válidos sem recorrer a `any`. Em arquivos JavaScript, use as verificações disponíveis no projeto, como JSDoc ou validação em runtime, quando forem pertinentes; não introduza TypeScript só para aplicar esta skill.
- Trate dados externos como desconhecidos até validá-los. Faça narrowing antes de acessar propriedades. Use a biblioteca de validação já adotada, se houver; não presuma Zod nem uma estrutura específica de API.
- Evite `any`, `as any`, `Function`, `Object` e `{}` quando usados para ocultar um contrato ausente. Prefira tipos específicos ou `unknown`. Se uma integração exigir asserção ou `@ts-expect-error`, restrinja o alcance e explique a incompatibilidade. Não use `@ts-ignore` para silenciar problemas conhecidos.
- Prefira guardas, discriminação de uniões e `satisfies` a asserções (`as`) e afirmações non-null (`!`). `as const` é útil para preservar valores literais. Em código JavaScript, faça as verificações equivalentes em runtime.

### Exemplo: contrato nomeado e inferência local

```ts
// ❌ Evite: retorno implícito numa API pública e anotação redundante num valor local
export async function consultarFazendas(filtros: any) {
  const pagina: number = 1
  return apiClient.get('/fazendas', { params: { ...filtros, pagina } })
}

// ✅ Prefira: nomeie o contrato e declare o retorno; deixe o literal ser inferido
export type FiltrosFazendas = { nome?: string; ativo?: boolean }
export type PaginaFazendas = { result: Fazenda[]; total: number }

export async function consultarFazendas(filtros: FiltrosFazendas): Promise<PaginaFazendas> {
  const pagina = 1
  const resposta = await apiClient.get<unknown, unknown>('/fazendas', { params: { ...filtros, pagina } })
  return paginaFazendasSchema.parse(resposta)
}
```

### Exemplo: dados externos como `unknown`

```ts
// ❌ Evite: a asserção promete um formato que ninguém verificou
const usuario = (await resposta.json()) as Usuario

// ✅ Prefira: valide com a biblioteca já adotada (aqui, Zod)
const usuarioSchema = z.object({ codigo: z.number(), nome: z.string(), email: z.string().email() })
const usuario = usuarioSchema.parse(await resposta.json())

// ✅ Sem biblioteca, faça narrowing antes de acessar propriedades
function mensagemDoErro(erro: unknown): string {
  if (erro instanceof Error) return erro.message
  if (typeof erro === 'object' && erro !== null && 'message' in erro && typeof erro.message === 'string') {
    return erro.message
  }
  return 'Erro inesperado.'
}
```

### Exemplo: união discriminada em vez de campos opcionais soltos

```ts
// ❌ Evite: combinações inválidas são representáveis (carregando com erro e dados)
type EstadoConsulta = { carregando: boolean; erro?: string; dados?: Fazenda[] }

// ✅ Prefira: cada caso tem só os campos que fazem sentido
type EstadoConsulta =
  | { tipo: 'carregando' }
  | { tipo: 'erro'; mensagem: string }
  | { tipo: 'sucesso'; dados: Fazenda[] }
```

### Exemplo: `satisfies` e `!`

```ts
// ❌ Evite: `as` alarga o tipo e esconde chaves erradas; `!` presume que o item existe
const COLUNAS = { codigo: 'Código', nmoe: 'Nome' } as Record<string, string>
const turno = turnos.find((item) => item.codigo === codigo)!

// ✅ Prefira: `satisfies` valida as chaves e preserva os literais; trate a ausência
const COLUNAS = { codigo: 'Código', nome: 'Nome' } satisfies Record<keyof Variedade, string>
const turno = turnos.find((item) => item.codigo === codigo)
if (!turno) return null
```

### Exemplo: supressão com alcance restrito

```ts
// ❌ Evite
// @ts-ignore
mapa.addLayer(camada)

// ✅ Prefira: explique a incompatibilidade; o comentário falha se o erro deixar de existir
// @ts-expect-error A tipagem do plugin não declara `addLayer` para camadas GeoJSON.
mapa.addLayer(camada)
```

## Sintaxe e compatibilidade

- Verifique `tsconfig`, bundler e runtime antes de usar recursos como `enum`, `namespace`, parameter properties, `toSorted`, `toReversed`, `toSpliced` e `with`. Quando `erasableSyntaxOnly` estiver ativo, represente enums com objetos `as const` e uniões; em outros projetos, respeite a convenção existente.
- Em projetos TypeScript com `verbatimModuleSyntax`, marque imports usados só como tipo com `import type` ou o especificador `type`. Em outras configurações, prefira imports de tipo quando esclarecem a intenção e são suportados pelas ferramentas.
- Siga as exigências de export do framework. Prefira exports nomeados quando o projeto os adotar; rotas, lazy loading, configuração e outras integrações podem exigir `default`.
- Em `switch` sobre uma união fechada, trate todos os casos. Um `never` no caso restante ou um `Record` completo pode fazer o compilador apontar novos valores não tratados.

### Exemplo: enum com `erasableSyntaxOnly`

```ts
// ❌ Evite quando `erasableSyntaxOnly` estiver ativo: `enum` gera código em runtime
enum Perfil { Administrador = 'ADM', Operador = 'OPE' }

// ✅ Prefira: objeto `as const` e união derivada
export const PERFIS = { administrador: 'ADM', operador: 'OPE' } as const
export type Perfil = (typeof PERFIS)[keyof typeof PERFIS]
```

### Exemplo: imports de tipo com `verbatimModuleSyntax`

```ts
// ❌ Evite: o import permanece no JavaScript emitido e pode falhar no bundler
import { ConsultaVariedades } from '../types/variedade'

// ✅ Prefira
import type { ConsultaVariedades } from '../types/variedade'
import { montarCaminho, type ParametrosCaminho } from '@/utils/caminho-api'
```

### Exemplo: `switch` exaustivo

```ts
type Situacao = 'aberta' | 'em-andamento' | 'concluida'

function corDaSituacao(situacao: Situacao): string {
  switch (situacao) {
    case 'aberta': return 'text-muted-foreground'
    case 'em-andamento': return 'text-warning'
    case 'concluida': return 'text-success'
    default: {
      const naoTratada: never = situacao
      throw new Error(`Situação não tratada: ${String(naoTratada)}`)
    }
  }
}
```

Ao acrescentar `'cancelada'` à união, o compilador aponta o `default`, porque `situacao` deixa de ser `never`.
