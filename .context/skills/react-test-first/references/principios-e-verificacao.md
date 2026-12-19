# Princípios e verificação

Consulte esta referência ao definir casos de teste, selecionar níveis e ferramentas ou verificar uma implementação React. Adapte caminhos, extensões e comandos às convenções reais do projeto. Os exemplos usam Vitest, Testing Library, `user-event` e MSW apenas como ilustração.

## Requisitos e rastreabilidade

- Cada requisito funcional implementado ou alterado precisa de ao menos um teste automatizado que o valide. Registre seu identificador no nome do teste, grupo ou em uma relação requisito → teste quando houver identificadores formais. Se identificadores se repetirem em documentos diferentes, inclua também o documento ou item de trabalho.
- Para requisitos sem identificador formal, descreva o comportamento funcional no teste e na relação de verificação. Uma asserção de unidade em uma função auxiliar não basta para validar um requisito sobre a experiência da tela.
- Cubra sucesso, erros e bordas descritos pelo requisito. Não transforme uma ambiguidade em regra inventada: obtenha a decisão funcional necessária e teste o comportamento decidido.
- Um requisito sem teste passando impede a conclusão. Cobertura de código e cobertura de requisitos são critérios independentes.

### Exemplo: identificador do requisito no nome do teste

```tsx
// ❌ Evite: nome genérico, sem ligação com o requisito
it('funciona', () => { /* ... */ })

// ✅ Prefira: identificador e comportamento observável
it('RF-VARD-501: apresenta "Não há registros para exibir." quando a consulta não retorna itens', () => {
  render(<VariedadesTabela itens={[]} />)
  expect(screen.getByText('Não há registros para exibir.')).toBeInTheDocument()
})

// ✅ Sem identificador formal: descreva a regra funcional
it('bloqueia o envio quando a data final é anterior à inicial', async () => { /* ... */ })
```

### Exemplo: relação requisito → teste

```text
| Requisito    | Teste                                                   | Nível       |
|--------------|---------------------------------------------------------|-------------|
| RF-VARD-301  | variedades-api.test.ts › envia contexto e página        | Unidade     |
| RF-VARD-401  | variedades-api.test.ts › omite critérios vazios         | Unidade     |
| RF-VARD-501  | variedades-tabela.test.tsx › apresenta estado vazio     | Componente  |
| PEND-VARD-02 | sem teste: aguardando decisão sobre ordenação padrão    | —           |
```

Uma pendência não vira regra no teste; ela aparece na relação até haver decisão.

## Ciclo de implementação

1. Planeje o menor teste que demonstre o comportamento observável.
2. Escreva e execute o teste antes da implementação. Confirme a falha esperada; uma falha por configuração ou importação incorreta não comprova o comportamento.
3. Implemente o mínimo necessário, execute o teste e confirme que passou.
4. Refatore e execute os testes pertinentes novamente.

Para correções, reproduza o bug no teste antes da mudança. Para refatorações sem mudança funcional, mantenha os testes anteriores passando e acrescente testes para lacunas relevantes encontradas.

### Exemplo: vermelho pelo motivo certo

```text
❌ Falha que não comprova nada
  Error: Failed to resolve import "./turnos-filtros" from "turnos-filtros.test.tsx"
  → o arquivo ainda não existe; crie o componente vazio e rode de novo.

✅ Falha esperada
  TestingLibraryElementError: Unable to find an accessible element with the role "button"
  and name "Limpar filtros"
  → o teste chega ao comportamento e mostra o que falta implementar.
```

### Exemplo: reproduzir o bug antes de corrigir

Relato: "depois de limpar o campo Nome, a consulta continua enviando `nome=` e não retorna nada".

```ts
// 1. Escreva o teste que reproduz o relato e confirme que ele falha
it('RF-VARD-401: omite o nome da consulta quando o campo foi limpo', async () => {
  let url: URL | undefined
  server.use(http.get(urlApi('v1/configuracoes/fazendas/12/safras/2026/variedades'), ({ request }) => {
    url = new URL(request.url)
    return HttpResponse.json({ result: [], total: 0 })
  }))
  await consultarVariedades({ codigoFazenda: 12, codigoSafra: '2026', page: 1, pageSize: 10,
    filtros: { codigo: '', nome: '' } })
  expect(url?.searchParams.has('nome')).toBe(false)
})
// 2. Corrija o código. 3. Confirme que o teste passa e que os demais continuam passando.
```

Antes de escrever o teste, confirme no requisito qual é o comportamento decidido. Se o relato contrariar o requisito, ele não é bug; registre a divergência em vez de mudar a regra.

## FIRST

- **Fast:** isole rede, backend, temporizadores longos e dependências lentas em testes de unidade e integração. Em E2E, prefira condições observáveis a esperas fixas.
- **Independent:** cada teste prepara seu cenário e pode rodar isoladamente ou em outra ordem. Restaure mocks, armazenamento, temporizadores, handlers e caches entre testes. Crie providers com estado próprio por teste quando necessário.
- **Repeatable:** controle data, fuso, idioma, aleatoriedade e respostas externas que influenciem o resultado.
- **Self-validating:** use asserções precisas sobre resultados, tela e efeitos. Verifique também a ausência de efeitos proibidos. Logs ou inspeção manual não substituem asserções.
- **Timely:** escreva e execute o teste antes de implementar o comportamento.

### Exemplo: Fast e Repeatable com tempo controlado

```ts
// ❌ Evite: espera real e dependência do relógio da máquina
it('mostra a safra corrente', async () => {
  render(<SeletorSafra />)
  await new Promise((resolver) => setTimeout(resolver, 2000))
  expect(screen.getByText(String(new Date().getFullYear()))).toBeInTheDocument()
})

// ✅ Prefira: data fixa e espera por condição observável
beforeEach(() => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-03-15T12:00:00-03:00')) })
afterEach(() => { vi.useRealTimers() })

it('RF-SAFR-010: pré-seleciona a safra 2026 em março de 2026', async () => {
  render(<SeletorSafra />)
  expect(await screen.findByRole('combobox', { name: 'Safra' })).toHaveTextContent('2026')
})
```

### Exemplo: Independent

```ts
// ❌ Evite: um QueryClient compartilhado entre testes; o cache de um teste vaza para o outro
const queryClient = new QueryClient()

// ✅ Prefira: um cliente por teste, sem novas tentativas, e restauração ao final
function renderizarComProvedores(ui: React.ReactElement) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>)
}

afterEach(() => {
  server.resetHandlers()
  vi.restoreAllMocks()
  localStorage.clear()
})
```

Quando o projeto já oferecer um `render` com provedores, como `@/testing/test-utils`, use-o em vez de criar outro.

### Exemplo: Self-validating, inclusive a ausência de efeito

```ts
// ❌ Evite: o teste passa sem verificar nada
it('salva o turno', async () => {
  await user.click(screen.getByRole('button', { name: 'Salvar' }))
  console.log(screen.debug())
})

// ✅ Prefira: verifique o resultado e o que não deve acontecer
it('RF-TURN-210: não envia o formulário com o nome vazio', async () => {
  const aoSalvar = vi.fn()
  render(<FormularioTurno aoSalvar={aoSalvar} />)
  await user.click(screen.getByRole('button', { name: 'Salvar' }))
  expect(screen.getByRole('textbox', { name: 'Nome' })).toHaveAccessibleDescription('Informe o nome.')
  expect(aoSalvar).not.toHaveBeenCalled()
})
```

## Estrutura e qualidade dos testes

- Organize cada teste em Arrange / Act / Assert ou Given / When / Then, com blocos distinguíveis. Comentários são opcionais quando a divisão já é clara.
- Um teste valida um comportamento. Várias asserções são aceitáveis se verificam o mesmo resultado.
- Nomeie pelo requisito e pelo comportamento. Teste a interface pública e o que o usuário observa; evite detalhes internos como estado privado, classes CSS e nomes de funções auxiliares.
- Em interfaces React, prefira seletores acessíveis e interações equivalentes às do usuário. Cubra campos vazios, listas vazias, falhas de API, falta de permissão e outros casos apenas quando forem pertinentes ao requisito.

### Exemplo: Arrange / Act / Assert

```tsx
it('RF-VARD-301: consulta a página 2 ao avançar a paginação', async () => {
  const user = userEvent.setup()
  const paginas: string[] = []
  server.use(http.get(urlApi('v1/configuracoes/fazendas/12/safras/2026/variedades'), ({ request }) => {
    paginas.push(new URL(request.url).searchParams.get('page') ?? '')
    return HttpResponse.json({ result: [{ codigo: 1, nome: 'A' }], total: 21 })
  }))
  render(<VariedadesListagem />)
  await screen.findByRole('cell', { name: 'A' })

  await user.click(screen.getByRole('button', { name: 'Próxima página' }))

  await waitFor(() => expect(paginas).toEqual(['1', '2']))
})
```

As linhas em branco separam os três blocos. Os nomes e o endpoint são ilustrativos.

### Exemplo: comportamento observável × detalhe interno

```tsx
// ❌ Evite: depende de classe CSS, estrutura do DOM e nome de função auxiliar
expect(container.querySelector('.linha-selecionada')).not.toBeNull()
expect(formatarCodigo).toHaveBeenCalledWith(20)

// ✅ Prefira: o que o usuário vê e consegue operar
const linha = screen.getByRole('row', { name: /Variedade B/ })
expect(within(linha).getByRole('checkbox')).toBeChecked()
```

## Níveis e prioridade

| Nível | Uso |
|---|---|
| Unidade | Regras puras, validações, utilitários, hooks, stores e serviços isolados |
| Componente | Renderização, interação, formulários e callbacks de um componente React |
| Integração | Página ou fluxo com componentes e providers reais, com dependências externas controladas |
| E2E | Fluxos críticos no navegador, atravessando rotas e integrações necessárias |

Comece pelo nível mais barato que demonstre o comportamento. Use integração quando a composição da tela for parte do requisito e E2E para fluxos críticos. Dê maior profundidade a autenticação, permissões, gravação ou exclusão de dados, validações e regras de negócio; cubra sucesso, falha e bordas. Em filtros, tabelas e formulários comuns, cubra o caminho feliz e os erros principais. Componentes apenas visuais podem ser testados diretamente ou por integração.

Localize os testes segundo as convenções do repositório, preferindo proximidade com o código para unidade, componentes e integração. Use a pasta E2E já definida pelo projeto. Não imponha nomes de pastas ou extensões quando houver padrão local.

### Exemplo: escolher o nível

| Requisito | Nível mais barato que o demonstra | Por quê |
|---|---|---|
| "Critérios vazios não são enviados à API" | Unidade, na função de `api/` com MSW | A regra está no montador de parâmetros |
| "Tabela exibe `-` para nome ausente" | Componente | Só depende das props da tabela |
| "Aplicar filtros volta para a página 1 e refaz a consulta" | Integração da listagem | Envolve hook, diálogo de filtros e paginação juntos |
| "Usuário sem permissão não acessa a rota de perfis" | Integração de rota; E2E se for fluxo crítico | Envolve guard, roteador e autenticação |

### Exemplo: localização próxima ao código

```text
src/features/variedades/
  api/variedades-api.ts
  api/variedades-api.test.ts                 ← unidade
  components/variedades-tabela.tsx
  components/variedades-tabela.test.tsx      ← componente
  components/variedades-listagem.test.tsx    ← integração da tela
e2e/variedades.spec.ts                       ← E2E, na pasta já definida pelo projeto
```

## Infraestrutura e cobertura

- Descubra o gerenciador de pacotes, executor, ambiente de DOM, bibliotecas de interface, simuladores de HTTP, coletor de cobertura e scripts existentes. Reutilize a infraestrutura quando possível. Se faltar o necessário para cumprir as regras, configure-o na implementação afetada e documente os comandos.
- Meça pelo menos 80% em **linhas, branches, funções e statements** do código executável novo ou alterado. Configure limites e registre o escopo medido, por arquivo afetado ou diff, além da cobertura global quando disponível. Um índice global alto não compensa código novo sem cobertura.
- Exclua da medição apenas arquivos sem lógica executável, recursos estáticos, declarações de tipos e infraestrutura de testes. Não exclua código de produção por dificuldade de teste.
- Cobertura numérica não dispensa asserções relevantes nem teste para cada requisito. Aprofunde os testes de código crítico além do piso de 80% quando necessário.
- Mantenha os testes E2E fora da coleta de cobertura de unidade e integração, salvo se o projeto medir cobertura E2E de forma explícita.

### Exemplo: limites e exclusões legítimas (Vitest)

```ts
test: {
  coverage: {
    provider: 'v8',
    include: ['src/**/*.{ts,tsx}'],
    // ✅ Exclusões legítimas: componentes gerados, infraestrutura de testes, entrada, tipos e barris
    exclude: ['src/components/ui/**', 'src/testing/**', 'src/main.tsx', '**/*.d.ts', '**/index.ts'],
    thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 },
  },
},
```

```ts
// ❌ Evite: excluir código de produção porque é difícil de testar
exclude: ['src/features/mapas-lavoura/**']
/* v8 ignore next */
```

### Exemplo: medir o escopo alterado

```bash
# Cobertura restrita aos arquivos da feature alterada, além da global
npx vitest run --coverage --coverage.include='src/features/variedades/**' src/features/variedades
npm run test:coverage
```

```text
File                       | % Stmts | % Branch | % Funcs | % Lines
use-consulta-variedades.ts |   94.1  |   83.3   |  100    |   94.1
variedades-api.ts          |  100    |  100     |  100    |  100
```

Registre o escopo medido junto com os números; "cobertura global 91%" sozinha não demonstra o código novo.

## Verificação da entrega

Execute os testes, a medição de cobertura e as verificações pertinentes que o projeto define, como lint, tipos e build. Revise correções automáticas feitas por ferramentas. Valide manualmente o fluxo afetado quando houver interface, sem usar essa validação como substituto dos testes. Registre os comandos, resultados, cobertura medida e relação requisito → teste. Se uma verificação não foi possível, explique a limitação sem afirmar que passou.

### Exemplo: relato da entrega

```text
Requisitos validados:
- RF-VARD-301 → variedades-api.test.ts, variedades-listagem.test.tsx (passando)
- RF-VARD-401 → variedades-api.test.ts (passando)
- RF-VARD-501 → variedades-tabela.test.tsx (passando)
Pendências: PEND-VARD-02 (ordenação padrão) sem decisão; não implementada.

Comandos:
- npx vitest run src/features/variedades → 18 testes passaram
- npx vitest run --coverage --coverage.include='src/features/variedades/**' → 94% linhas, 83% branches,
  100% funções, 94% statements
- npm run lint → sem erros
- npm run build → concluído

Limitação: E2E não executado; o ambiente de QA estava indisponível.
```
