# Bloco canônico de ambiente

Copie o bloco abaixo para o topo de **todo** cenário gerado, logo após o cabeçalho. Antes de copiar, compare os hosts e as URLs de API com a configuração de ambientes do projeto (por exemplo `src/config/ambientes.ts`). Divergência entre esta lista e o código: avise o usuário; nunca acrescente um host permitido por conta própria.

> **Ao adotar o template:** substitua os placeholders `<...>` pelos hosts reais do projeto. Acrescente ou remova ambientes não produtivos (por exemplo QA2 ou HML) aqui, no `AGENTS.md` e na skill, mantendo a produção sempre proibida. Enquanto houver placeholders, confirme o host com o usuário antes de executar qualquer cenário.

Valores vigentes:

| Ambiente | Host da aplicação | API |
|---|---|---|
| DEV | `<host-dev>` | `<url-api-dev>` |
| QA | `<host-qa>` | `<url-api-qa>` |
| PRD (proibido) | `<host-prd>` | `<url-api-prd>` |

---

```text
🚫 PRÉ-CONDIÇÃO DE AMBIENTE — OBRIGATÓRIA
Este cenário SÓ pode ser executado em DEV ou QA. É PROIBIDO executar em PRODUÇÃO.

Hosts permitidos:
  - DEV: <host-dev>
  - QA:  <host-qa>
  - localhost / 127.0.0.1, desde que as requisições da API vão para
    <url-api-dev> ou <url-api-qa>
    (o servidor local NÃO pode estar apontando para a API de produção).

Host proibido:
  - <host-prd> (PRD), incluindo qualquer requisição para <url-api-prd>.

Verificação obrigatória antes do 1º caso e antes de cada ação que grava dados:
  1. Ler `window.location.hostname` (javascript_tool) e comparar EXATAMENTE
     com a lista de hosts permitidos.
  2. Ler as requisições de rede (read_network_requests) e confirmar que nenhuma
     vai para o host de PRD e que as da API vão para um host permitido.
  3. Se qualquer verificação indicar PRD ou não for conclusiva: ABORTAR o cenário,
     não clicar em nada, registrar "ABORTADO — ambiente PRD/indefinido" e avisar o usuário.
```

---

Notas para quem gera ou executa o cenário:

- O passo 1 sozinho não basta em localhost: um servidor local pode servir a aplicação apontando para a API de produção. O passo 2 cobre esse caso. Se ainda não houver requisição registrada, recarregue a página e leia a rede de novo antes de concluir.
- Hosts de ambientes costumam diferir só por um sufixo (`-dev`, `-qa`). Compare o host **exatamente** com a lista de permitidos, nunca por "contém" ou "termina com".
- A página de login do provedor de identidade (SSO) é uma navegação esperada durante o login feito pelo usuário; depois do login, refaça a verificação no host da aplicação.
- Em cada caso de teste, o passo 0 é sempre: `0. Confirmar ambiente DEV/QA (ver bloco 🚫 de ambiente). Se for PRD ou indefinido, ABORTAR.`
