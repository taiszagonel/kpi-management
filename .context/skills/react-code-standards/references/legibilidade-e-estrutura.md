# Legibilidade e estrutura

Consulte esta referência ao dividir arquivos e funções, simplificar fluxo ou revisar nomes e literais. Siga os formatos e as convenções do projeto; os limites numéricos desta skill se aplicam ao código novo e aos trechos alterados. Os exemplos são ilustrativos.

## Idioma e comentários

- Use o idioma já adotado para termos de domínio. Não renomeie contratos externos, props públicas ou símbolos fora do escopo apenas para uniformizar idioma.
- Prefira nomes que expliquem a intenção. Um comentário que apenas repete a próxima linha indica que o nome ou a estrutura pode melhorar.
- Mantenha comentários para motivos que não aparecem no código, como uma limitação de uma API, uma expressão complexa ou um comportamento externo surpreendente. Atualize ou remova comentários obsoletos.

### Exemplo: idioma do domínio e contratos externos

```ts
// ❌ Evite: mistura idiomas no domínio e traduz campos que vêm da API
type FarmFilters = { nome?: string; ativa?: boolean }
const { resultado, totalRegistros } = resposta // a API devolve `result` e `total`

// ✅ Prefira: domínio no idioma do projeto; contrato externo preservado
type FiltrosFazendas = { nome?: string; ativa?: boolean }
const { result, total } = resposta
```

### Exemplo: comentário que repete × comentário que explica

```ts
// ❌ Evite: o comentário só repete o código
// incrementa a revisão
revisao = revisao + 1

// ✅ Prefira: dê um nome à intenção
const forcarNovaConsulta = () => definirRevisao((atual) => atual + 1)

// ✅ Comentário útil: registra um motivo externo que o código não mostra
// A API devolve 204 sem corpo quando não há safra ativa; tratamos como lista vazia.
const safras = resposta ?? []
```

## Tamanho e separação

- Conte linhas físicas do arquivo, inclusive imports e linhas em branco, para o limite de **100 linhas**. Aplique o limite a arquivos `.js`, `.jsx`, `.ts` e `.tsx` novos ou alterados; não divida arquivos não relacionados à tarefa.
- Conte da declaração ao fechamento para o limite de **30 linhas** por função, método ou componente, inclusive funções aninhadas. Extraia validação, transformação, acesso a dados ou trechos de interface quando cada parte tiver uma responsabilidade clara.
- Coloque código extraído perto da funcionalidade e conforme a estrutura local. Não presuma pastas como `features/`, `hooks/`, `utils/` ou `src/`.
- Preserve contratos e comportamento durante a divisão. Evite criar arquivos ou funções apenas para satisfazer uma contagem se isso esconder o fluxo; escolha uma divisão por responsabilidade e verifique os limites depois.
- Não deixe linhas em branco dentro de funções, métodos e componentes. Linhas em branco entre declarações e imports são permitidas. Em testes, a organização Arrange/Act/Assert ou Given/When/Then e a convenção local podem exigir linhas em branco dentro do teste.

### Exemplo: dividir por responsabilidade

Um componente de 70 linhas que lê filtros, consulta a API, formata datas e renderiza tabela e paginação:

```text
❌ Divisão por contagem               ✅ Divisão por responsabilidade
listagem-parte-1.tsx                  use-consulta-paradas.ts   → estado, filtros e consulta
listagem-parte-2.tsx                  formatar-parada.ts        → transformação pura
helpers.ts (tudo o que sobrou)        paradas-tabela.tsx        → apresentação da lista
                                      paradas-listagem.tsx      → compõe as partes
```

```tsx
// ✅ O componente que compõe fica curto e mostra o fluxo
export function ParadasListagem() {
  const consulta = useConsultaParadas()
  if (consulta.erro) return <MensagemErro mensagem={consulta.erro} />
  return (
    <section aria-labelledby="titulo-paradas">
      <h1 id="titulo-paradas">Paradas da algodoeira</h1>
      <ParadasTabela itens={consulta.itens.map(formatarParada)} carregando={consulta.carregando} />
      <Paginacao pagina={consulta.pagina} total={consulta.total} aoMudar={consulta.mudarPagina} />
    </section>
  )
}
```

### Exemplo: linhas em branco dentro da função

```ts
// ❌ Evite: linhas em branco separando "etapas" dentro da função
function montarParametros(filtros: FiltrosParadas) {
  const inicio = formatarData(filtros.inicio)

  const fim = formatarData(filtros.fim)

  return { inicio, fim, motivo: filtros.motivo || undefined }
}

// ✅ Prefira: sem linhas em branco; se as etapas forem longas, extraia funções nomeadas
function montarParametros(filtros: FiltrosParadas) {
  const inicio = formatarData(filtros.inicio)
  const fim = formatarData(filtros.fim)
  return { inicio, fim, motivo: filtros.motivo || undefined }
}
```

## Fluxo, parâmetros e variáveis

- Para até **3 níveis** de `if`/`else`, conte condicionais aninhadas no mesmo fluxo. Prefira retornar cedo em erro, ausência de dados e falta de permissão quando houver um caminho principal claro.
- Para mais de **3 parâmetros**, reúna os argumentos que formam um conceito em um objeto com contrato claro. Em TypeScript, tipe esse contrato; em JavaScript, use as convenções do projeto. Não transforme toda função curta em uma API de opções sem necessidade.
- Declare cada variável no menor escopo útil, pouco antes do primeiro uso. Faça guardas antes de cálculos desnecessários quando isso preservar o comportamento.
- Extraia números e strings que expressem regras de negócio, limites, prazos ou configuração para constantes com nomes descritivos. Siga a convenção local para nomes e localização das constantes. `0`, `1`, `-1`, `''`, textos de interface únicos e valores estruturais óbvios não exigem extração automática; considere reutilização e clareza.

### Exemplo: aninhamento → retornos antecipados

```tsx
// ❌ Evite: quatro níveis até o caminho principal
function PainelFazenda({ usuario, fazenda }: PropsPainelFazenda) {
  if (usuario) {
    if (usuario.permissoes.includes('fazendas:ver')) {
      if (fazenda) {
        if (fazenda.ativa) return <ResumoFazenda fazenda={fazenda} />
        else return <AvisoFazendaInativa />
      }
    }
  }
  return null
}

// ✅ Prefira: guardas para as saídas; o caminho principal fica no fim
function PainelFazenda({ usuario, fazenda }: PropsPainelFazenda) {
  if (!usuario?.permissoes.includes('fazendas:ver')) return null
  if (!fazenda) return null
  if (!fazenda.ativa) return <AvisoFazendaInativa />
  return <ResumoFazenda fazenda={fazenda} />
}
```

### Exemplo: mais de 3 parâmetros

```ts
// ❌ Evite: seis argumentos posicionais; é fácil trocar `page` por `pageSize`
useVariedades(contexto, filtros, revisao, paginar, page, pageSize)

// ✅ Prefira: agrupe o que forma um conceito em um objeto tipado
type ConsultaPaginada<Filtros> = { filtros: Filtros; pagina: number; tamanho: number }

function useVariedades(contexto: ContextoVariedades | null, consulta: ConsultaPaginada<FiltrosVariedades>) {
  // ...
}
```

Funções curtas com 1 a 3 argumentos de papéis óbvios, como `formatarData(data, formato)`, não precisam de objeto de opções.

### Exemplo: literais de regra de negócio

```ts
// ❌ Evite: números mágicos que escondem a regra
if (umidade > 12.5) bloquearModulo()
const consulta = useQuery({ queryKey, queryFn, staleTime: 300000 })

// ✅ Prefira: nomeie regras e configuração
const UMIDADE_MAXIMA_PERCENTUAL = 12.5
const CINCO_MINUTOS_EM_MS = 5 * 60 * 1000

if (umidade > UMIDADE_MAXIMA_PERCENTUAL) bloquearModulo()
const consulta = useQuery({ queryKey, queryFn, staleTime: CINCO_MINUTOS_EM_MS })

// ✅ Literais triviais e textos únicos de interface ficam no lugar
const ultimo = itens.at(-1)
return <Button>Salvar</Button>
```

### Exemplo: menor escopo útil e guardas antes do cálculo

```ts
// ❌ Evite: calcula o total antes de saber se ele será usado
function resumoColheita(areas: AreaColhida[]) {
  const total = areas.reduce((soma, area) => soma + area.hectares, 0)
  if (areas.length === 0) return 'Nenhuma área colhida.'
  return `${total} ha em ${areas.length} áreas`
}

// ✅ Prefira: guarda primeiro, variável perto do uso
function resumoColheita(areas: AreaColhida[]) {
  if (areas.length === 0) return 'Nenhuma área colhida.'
  const total = areas.reduce((soma, area) => soma + area.hectares, 0)
  return `${total} ha em ${areas.length} áreas`
}
```
