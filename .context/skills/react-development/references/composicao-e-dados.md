# Composição, hooks e dados

Os exemplos são ilustrativos e usam TanStack Query e um cliente HTTP central como exemplo de camada de dados. Use a infraestrutura que o projeto já adota.

## Componentes e props

- Conte as linhas do componente entre sua assinatura e fechamento, incluindo o JSX. Para respeitar o limite de 30 linhas, extraia seções com responsabilidade própria ou lógica que esconda o propósito da renderização. Evite dividir um bloco coeso apenas para satisfazer a contagem.
- Consulte o catálogo de componentes, se houver, e reutilize componentes existentes antes de criar novos compartilhados. Promova uma peça a compartilhada quando houver uso ou contrato comum; mantenha código específico perto de sua funcionalidade.
- Declare props de forma explícita no ponto de uso. Ao encaminhar muitas props de infraestrutura, um spread pode ser apropriado se o contrato for claro, a ordem de precedência for intencional e atributos de domínio não vazarem para elementos HTML.
- Prefira passar um objeto de domínio como uma prop tipada quando espalhar seus campos tornaria a API do componente implícita.
- Prefira componentes funcionais. Exports, nomes de arquivo e organização seguem o framework e o repositório; algumas rotas ou integrações exigem export default.

### Exemplo: props explícitas e objeto de domínio

```tsx
// ❌ Evite: o spread esconde quais props o cartão usa e envia campos de domínio ao DOM
<CartaoFazenda {...fazenda} {...permissoes} />

function CartaoFazenda(props: Fazenda & Permissoes) {
  return <div {...props}>{props.nome}</div> // `codigoSap` e `podeEditar` viram atributos HTML
}

// ✅ Prefira: o objeto de domínio entra como uma prop tipada; o resto é explícito
<CartaoFazenda fazenda={fazenda} podeEditar={permissoes.podeEditar} aoEditar={abrirEdicao} />

type PropsCartaoFazenda = { fazenda: Fazenda; podeEditar: boolean; aoEditar: (codigo: number) => void }

function CartaoFazenda({ fazenda, podeEditar, aoEditar }: PropsCartaoFazenda) {
  return (
    <article aria-labelledby={`fazenda-${fazenda.codigo}`}>
      <h2 id={`fazenda-${fazenda.codigo}`}>{fazenda.nome}</h2>
      {podeEditar && <Button onClick={() => aoEditar(fazenda.codigo)}>Editar</Button>}
    </article>
  )
}
```

### Exemplo: spread deliberado num wrapper

```tsx
// ✅ Adequado: o wrapper encaminha atributos nativos do input; a precedência é intencional
type PropsCampoBusca = Omit<React.ComponentProps<'input'>, 'type'> & { rotulo: string }

function CampoBusca({ rotulo, id, className, ...props }: PropsCampoBusca) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1">
      {rotulo}
      <Input {...props} id={id} type="search" className={cn('w-full', className)} />
    </label>
  )
}
```

`type="search"` vem depois do spread para não poder ser sobrescrito; `rotulo` é removido antes do spread e não chega ao DOM.

## Estado, efeitos e memoização

- Derive valores a partir de props e estado durante o render. Não mantenha uma segunda cópia sincronizada por efeito quando o valor puder ser calculado diretamente.
- Reaja a cliques, envio de formulários e outras ações no handler que conhece o evento. Evite usar um efeito para detectar que um estado foi alterado por uma ação.
- Use `useEffect` para sincronizar recursos externos, como listeners, APIs do navegador, conexões e bibliotecas imperativas. Faça a limpeza necessária e declare todas as dependências. Para carregamento de dados, siga os recursos do framework, hooks ou cliente de dados existentes; um efeito pode ser apropriado quando essa for a integração disponível e seus estados de carregamento, erro e cancelamento forem tratados.
- Para reiniciar estado ao trocar de entidade, avalie se a identidade do componente deve mudar com `key`, se o estado deve ficar mais alto na árvore ou se uma atualização explícita resolve melhor o caso.
- Use `useMemo` ou `useCallback` quando o trabalho evitado ou a estabilidade de identidade tiver efeito concreto. Não memoize apenas por hábito; considere custo de cálculo, frequência de render e contratos de dependência.

### Exemplo: valor derivado sem efeito

```tsx
// ❌ Evite: estado duplicado sincronizado por efeito; há um render com valor desatualizado
const [ativos, definirAtivos] = useState<Usuario[]>([])
useEffect(() => {
  definirAtivos(usuarios.filter((usuario) => usuario.ativo))
}, [usuarios])

// ✅ Prefira: calcule durante o render
const ativos = usuarios.filter((usuario) => usuario.ativo)
```

### Exemplo: ação no handler, não em efeito

```tsx
// ❌ Evite: o efeito tenta adivinhar que o envio aconteceu
useEffect(() => {
  if (salvo) {
    toast.success('Turno salvo.')
    navegar(paths.turnos.lista)
  }
}, [salvo])

// ✅ Prefira: o handler da mutação conhece o evento
const salvarTurno = useSalvarTurno({
  onSuccess: () => {
    toast.success('Turno salvo.')
    navegar(paths.turnos.lista)
  },
})
```

### Exemplo: efeito para sistema externo, com limpeza

```tsx
// ✅ Adequado: sincroniza com uma API do navegador e remove o listener
function useTeclaEsc(aoPressionar: () => void) {
  useEffect(() => {
    function tratarTecla(evento: KeyboardEvent) {
      if (evento.key === 'Escape') aoPressionar()
    }
    window.addEventListener('keydown', tratarTecla)
    return () => window.removeEventListener('keydown', tratarTecla)
  }, [aoPressionar])
}
```

### Exemplo: reiniciar estado ao trocar de entidade

```tsx
// ❌ Evite: efeito que limpa o formulário quando o código muda
useEffect(() => { form.reset(valoresIniciais) }, [codigoFazenda])

// ✅ Prefira: uma nova `key` cria uma nova instância com estado limpo
<FormularioFazenda key={codigoFazenda} codigoFazenda={codigoFazenda} />
```

### Exemplo: quando memoizar

```tsx
// ❌ Evite: memoização sem ganho; o cálculo é trivial e ninguém depende da identidade
const titulo = useMemo(() => `Fazenda ${fazenda.nome}`, [fazenda.nome])

// ✅ Adequado: agregação cara sobre milhares de pontos, recalculada a cada render do mapa
const contornos = useMemo(() => agruparPoligonosPorTalhao(pontos), [pontos])
```

## Hooks e acesso a dados

- Extraia lógica de estado e efeitos em hooks quando a renderização ficar difícil de entender ou a lógica tiver contrato reutilizável. Não mova todo handler simples para um hook por regra mecânica.
- Hooks customizados que chamam outros hooks devem começar com `use` e obedecer às regras de hooks. Funções puras de formatação e transformação continuam funções comuns.
- Mantenha detalhes de requisição, URLs, autenticação, tratamento de resposta e invalidação de cache na camada de dados adotada pelo projeto. Em apps com roteamento e carregamento no servidor, use os recursos próprios desse framework quando adequados; em apps cliente, reutilize o cliente ou os hooks já existentes.
- Exponha ao componente dados e operações coerentes com a tela. Preserve tratamento de carregamento, erro e estados vazios conforme os requisitos do fluxo.

### Exemplo: HTTP fora do componente

```tsx
// ❌ Evite: o componente conhece URL, autenticação, formato da resposta e cancelamento
function ListaBalancas() {
  const [balancas, definirBalancas] = useState([])
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/v1/balancas`, { headers: { Authorization: `Bearer ${token}` } })
      .then((resposta) => resposta.json())
      .then(definirBalancas)
  }, [])
  return <BalancasTabela itens={balancas} />
}
```

```ts
// ✅ Prefira: api/ cuida do transporte e da validação
export async function consultarBalancas(signal?: AbortSignal) {
  const resposta = await apiClient.get<unknown, unknown>(ENDPOINTS.balancas, { signal })
  return balancasSchema.parse(resposta)
}

// hooks/ expõe à tela o que ela precisa
export function useBalancas() {
  const consulta = useQuery({ queryKey: ['balancas'], queryFn: ({ signal }) => consultarBalancas(signal) })
  return { itens: consulta.data ?? [], carregando: consulta.isPending, erro: consulta.error }
}
```

```tsx
// components/ só apresenta, inclusive carregamento, erro e vazio
function ListaBalancas() {
  const { itens, carregando, erro } = useBalancas()
  if (erro) return <MensagemErro mensagem="Não foi possível carregar as balanças." />
  return <BalancasTabela itens={itens} carregando={carregando} />
}
```

### Exemplo: hook × função pura

```ts
// ❌ Evite: prefixo `use` numa função que não chama hooks
function useFormatarPeso(quilos: number) {
  return `${quilos.toLocaleString('pt-BR')} kg`
}

// ✅ Prefira: função comum para transformação pura
function formatarPeso(quilos: number) {
  return `${quilos.toLocaleString('pt-BR')} kg`
}
```
