# Interface e verificação

Os exemplos são ilustrativos e usam Tailwind, componentes no estilo shadcn/ui, Testing Library e ícones de exemplo. Neste projeto os ícones vêm de `@/components/icons` (lucide). Siga a biblioteca visual e as ferramentas que o projeto adota.

## Acessibilidade

- Prefira elementos HTML com semântica e comportamento nativos: `button` para ações, `a` para navegação, `label` associado a campo e estruturas corretas para listas e tabelas.
- Garanta foco visível e uso por teclado. Dê nome acessível a controles só com ícone. Marque ícones decorativos como ocultos para tecnologias assistivas quando apropriado.
- Associe mensagens de erro aos campos e indique estado inválido; use `aria-expanded`, `aria-controls`, `aria-current`, `aria-busy` e regiões de anúncio apenas quando descrevem um estado real da interface.
- Reutilize componentes acessíveis da biblioteca visual adotada em vez de reconstruir comportamento complexo de foco, diálogo ou menu sem necessidade.
- Em testes de interface, prefira localizar elementos por papel e nome acessível quando a infraestrutura permitir.

### Exemplo: elemento nativo e nome acessível

```tsx
// ❌ Evite: `div` clicável não recebe foco nem responde a Enter/Espaço; o ícone não tem nome
<div className="cursor-pointer" onClick={() => excluir(turno.codigo)}>
  <Trash2 />
</div>

// ✅ Prefira: `button` nativo, nome acessível e ícone decorativo oculto
<Button variant="ghost" size="icon" aria-label={`Excluir turno ${turno.nome}`} onClick={() => excluir(turno.codigo)}>
  <Trash2 aria-hidden="true" />
</Button>
```

### Exemplo: navegação é link

```tsx
// ❌ Evite: botão que navega perde abrir em nova aba e a semântica de link
<button onClick={() => navegar(paths.fazendas.detalhe(codigo))}>Ver fazenda</button>

// ✅ Prefira
<Link to={paths.fazendas.detalhe(codigo)}>Ver fazenda</Link>
```

### Exemplo: erro associado ao campo

```tsx
function CampoNome({ erro, ...props }: PropsCampoNome) {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor="nome">Nome</Label>
      <Input {...props} id="nome" aria-invalid={erro ? true : undefined} aria-describedby={erro ? 'nome-erro' : undefined} />
      {erro && <p id="nome-erro" className="text-sm text-error">{erro}</p>}
    </div>
  )
}
```

### Exemplo: ARIA só para estado real

```tsx
// ❌ Evite: `aria-expanded` fixo não descreve nada; `role="button"` num botão é redundante
<button role="button" aria-expanded="true" onClick={alternar}>Filtros</button>

// ✅ Prefira: o atributo acompanha o estado
<button aria-expanded={aberto} aria-controls="painel-filtros" onClick={alternar}>Filtros</button>
<div id="painel-filtros" hidden={!aberto}>...</div>
```

### Exemplo: consulta acessível em testes

```tsx
// ❌ Evite: acopla o teste à estrutura e às classes CSS
container.querySelector('.btn-primary')?.click()

// ✅ Prefira: papel e nome acessível, como o usuário percebe a tela
await user.click(screen.getByRole('button', { name: 'Aplicar filtros' }))
expect(screen.getByRole('table', { name: 'Variedades' })).toBeInTheDocument()
```

## Aparência

- Descubra o design system, tokens, tema e biblioteca de componentes do projeto. Use essas convenções para cores, tipografia, espaçamento e estados. Não imponha Tailwind, CSS Modules, CSS-in-JS, uma função `cn` ou caminhos de importação específicos.
- Evite valores fixos que quebrem temas quando houver tokens semânticos. Use estilos inline, CSS local ou classes utilitárias conforme o padrão do projeto e a necessidade da tarefa.
- Preserve os estados visuais e de interação existentes, inclusive carregamento, erro, vazio, desabilitado e foco, quando afetados pela mudança.

### Exemplo: tokens semânticos em vez de valores fixos

```tsx
// ❌ Evite: cores fixas não acompanham o tema escuro nem mudanças do design system
<span className="bg-[#16a34a] text-white">Ativo</span>
<p style={{ color: '#dc2626' }}>{erro}</p>

// ✅ Prefira: tokens do projeto (aqui, classes geradas a partir de --color-*)
<span className="bg-success-tint text-success">Ativo</span>
<p className="text-error">{erro}</p>
```

### Exemplo: preservar estados ao alterar um botão

```tsx
// ✅ Ao trocar o rótulo ou o ícone, mantenha desabilitado, carregamento e foco
<Button type="submit" disabled={salvando} aria-busy={salvando}>
  {salvando ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <Save aria-hidden="true" />}
  Salvar
</Button>
```

## Verificação da entrega

- Reveja as alterações no trecho tocado à luz das regras da skill; não amplie a edição para reescrever código fora do escopo.
- Descubra scripts e instruções do projeto antes de executar comandos. Rode testes do fluxo afetado e as verificações locais pertinentes, como lint, checagem de tipos e build. Revise alterações automáticas geradas por ferramentas.
- Valide manualmente o fluxo de interface quando isso acrescentar confiança. Informe comandos executados, resultados e limitações concretas. Não atribua à skill uma meta de cobertura ou um executor de testes específico; siga as exigências locais ou de outra skill aplicável.

### Exemplo: descobrir e executar as verificações

```bash
# Descubra os scripts antes de presumir comandos
npm run          # lista os scripts de package.json

# Neste formato de projeto, por exemplo:
npx vitest run src/features/turnos-beneficiamento   # testes do fluxo afetado
npm run lint
npm run build    # inclui a checagem de tipos (tsc -b)
```

### Exemplo: relato da entrega

```text
Alterado: filtros da listagem de turnos (turnos-filtros.tsx, use-consulta-turnos.ts).
Executado:
- npx vitest run src/features/turnos-beneficiamento → 14 testes passaram
- npm run lint → sem erros
- npm run build → concluído
Validação manual: filtros aplicados e limpos no navegador, inclusive por teclado.
Limitação: o estado de erro da API foi validado apenas pelos testes, com resposta simulada.
```
