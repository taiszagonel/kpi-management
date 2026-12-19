# Configuração e segredos em React

Consulte esta referência ao criar ou alterar configuração, chamadas externas ou variáveis de ambiente. Os exemplos usam Vite e Zod apenas como ilustração; siga o mecanismo adotado pelo projeto.

- Nunca coloque senhas, tokens privados, chaves secretas ou URLs com credenciais em código-fonte, exemplos versionados, testes ou arquivos enviados ao navegador.
- Código React executado no navegador é público. Variáveis injetadas no build ou servidas ao cliente também são públicas, independentemente do prefixo ou do nome. Mantenha segredos em um backend ou serviço apropriado.
- Use a fonte de configuração adotada pelo projeto, como variáveis de ambiente, configuração em tempo de execução ou serviço de configuração. Não imponha `import.meta.env`, `process.env`, um arquivo `.env`, Zod ou um caminho fixo.
- Quando o projeto tiver um módulo central de configuração ou validação, adicione a nova variável ao contrato e acesse-a por esse módulo. Se não houver, escolha a menor solução compatível com a arquitetura e valide valores obrigatórios antes do uso.
- Se houver arquivo de exemplo de ambiente, documente nele apenas nomes e valores fictícios. Respeite o mecanismo local para manter valores reais fora do controle de versão.
- URLs públicas de serviços podem ser configuração legítima. Avalie se contêm credenciais; não trate uma URL pública como segredo apenas por ser um endpoint.

## Exemplo: segredo no bundle

```ts
// ❌ Evite: o valor vai para o JavaScript entregue ao navegador, prefixado ou não
const CHAVE_MAPAS = 'sk_live_51Hx...'
const cliente = criarClienteMapas({ apiKey: import.meta.env.VITE_MAPAS_SECRET_KEY })

// ✅ Prefira: o navegador chama o backend autenticado; o backend guarda a chave
const rota = await apiClient.post<unknown, unknown>('v1/mapas/rotas', { origem, destino })
```

Renomear a variável ou movê-la para `.env` não resolve: tudo o que o build injeta no cliente é público.

## Exemplo: nova variável pelo módulo central

```ts
// ❌ Evite: leitura direta e espalhada, sem validação; falha só quando a tela é aberta
const urlRelatorios = import.meta.env.VITE_API_RELATORIOS_URL

// ✅ Prefira: acrescente ao contrato existente (por exemplo, src/config/env.ts)
export const envSchema = z.object({
  VITE_API_URL: z.string().url('VITE_API_URL precisa ser uma URL válida'),
  VITE_API_RELATORIOS_URL: z.string().url('VITE_API_RELATORIOS_URL precisa ser uma URL válida'),
})

// ...e consuma pelo módulo, que falha cedo e com mensagem clara
import { env } from '@/config/env'

const clienteRelatorios = criarClienteApi(env.VITE_API_RELATORIOS_URL, ESCOPOS_API)
```

## Exemplo: arquivo de ambiente versionado

```dotenv
# ❌ Evite em .env.example: valores reais de um ambiente
VITE_OAUTH_CLIENT_ID=3f9c2a71-8d4e-4b0a-9f61-2c7e5d8a1b40
VITE_API_URL=https://usuario:senha@api.empresa.com.br

# ✅ Prefira: nomes reais e valores fictícios, que só indicam o formato
VITE_OAUTH_CLIENT_ID=00000000-0000-0000-0000-000000000000
VITE_API_URL=https://api.exemplo.local
```

## Exemplo: o que é segredo e o que é configuração

| Valor | Pode ir ao cliente? |
|---|---|
| URL pública da API (`https://api.exemplo.com`) | Sim, é configuração |
| Client ID público de um provedor OAuth/OIDC | Sim, é identificador público |
| Client secret, chave de API privada, senha de banco | Não; mantenha no backend |
| URL com usuário e senha embutidos | Não; remova a credencial |
| Token de acesso do usuário | Só em tempo de execução, obtido pelo fluxo de autenticação; nunca versionado |
