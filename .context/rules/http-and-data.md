# HTTP, dados e UI compartilhada

> O backend varia de projeto para projeto. Esta regra cobre só o lado do frontend: onde ficam endpoints, clientes e mocks. Os detalhes do servidor (URLs, autenticação, formato de erro) entram no contrato `endpoints-*.md` de cada tela e na configuração de ambientes do projeto.

## HTTP e dados

- Endpoints em `src/config/endpoints*.ts`; o contrato de cada tela está em `functional-requirements/**/endpoints-*.md`.
- Use os clientes de `src/lib/api-client.ts`. Enquanto ele não existir, crie-o numa entrega de infraestrutura própria; não improvise um cliente HTTP dentro de uma feature.
- DTOs, hooks de consulta (TanStack Query) e regras de negócio ficam na feature. Chaves de consulta em `src/config/chaves-consulta.ts`.
- Dados externos entram como `unknown` e são validados (Zod) antes de chegar aos componentes.
- Mocks de testes com MSW (`src/testing/`). Testes com MSW comprovam o contrato do frontend, não o comportamento do servidor; o que depende do backend fica como pendência de homologação.

## UI compartilhada

- Use os tokens do design system definidos em `src/styles/` (`@theme inline`) e os componentes de `@/components/design-system`; detalhes em [design-system.md](design-system.md).
- Ícones: use `@/components/icons`, conforme [icons.md](icons.md).
- Não edite manualmente `src/components/ui/` (gerado pelo shadcn); estenda por composição.
- Antes de criar ou estender um componente compartilhado, consulte e atualize o [registro de componentes](../../src/components/REGISTRY.md).
