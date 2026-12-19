# Exemplo de caso completo

Baseado na spec da tela Usuário (`.context/functional-requirements/configuracoes/usuario/usuario.md`). Use como referência de nível de detalhe e de formato, não como texto a copiar: rótulos, mensagens e endpoints devem vir da spec e do código da tela que está sendo testada.

---

### CT-USU-040 — Salvar acessos alterando apenas "Recebe Email"

| | |
|---|---|
| **RF relacionados** | RF-USU-202, RF-USU-304, RF-USU-403, RF-USU-408 |
| **Prioridade** | Alta (grava na conta corporativa e no sistema) |
| **Tipo** | Funcional, integração |
| **⚠ Ambiente** | Somente DEV/QA — abortar se PRD |

**Pré-condições**
- Sessão iniciada pelo usuário humano com perfil que contém a página "Usuário".
- Usuário de teste dedicado `<e-mail do usuário de teste>` (pré-requisitos), com ao menos um perfil e um armazém.
- Valor original de "Recebe E-mail" do usuário de teste anotado.

**Passos**
0. Confirmar ambiente DEV/QA (ver bloco 🚫 de ambiente). Se for PRD ou indefinido, ABORTAR.
1. Navegar até Configurações › Usuário (`navigate` ou clique no menu).
2. No campo "E-mail", digitar o e-mail do usuário de teste (`form_input`) e clicar em "confirmar" (`find` pelo rótulo do botão + `computer`).
3. Na linha do usuário de teste, clicar no ícone com a dica "Visualizar".
4. Conferir que o título "Visualização - Usuário" e a identificação "NOME COMPLETO (E-MAIL)" em maiúsculas estão visíveis (`read_page`).
5. Inverter a caixa "Recebe Email", sem tocar em Perfil e Armazens.
6. Repetir a verificação de ambiente (passos 1 e 2 do bloco 🚫).
7. Clicar em "salvar".
8. Ler as requisições (`read_network_requests`) e o console (`read_console_messages`).

**Resultado esperado**
- Passo 7: o indicador giratório aparece no botão "salvar" (RF-USU-505); em seguida, a notificação "Usuário — Usuário atualizado com sucesso!" é exibida e a tela volta para a listagem (RF-USU-304).
- Passo 8: nenhuma `PUT v1/aad/users/:id/roles` é enviada, porque os acessos não mudaram (RF-USU-403); é enviada `POST v1/users` com `recebeEmail` igual ao novo valor, `ativo: true` e `usuarioPerfil` com as combinações perfil × armazém atuais (RF-USU-404, RF-USU-406), status 2xx; nenhuma requisição para o host de PRD; console sem erros.
- A listagem refaz a pesquisa e a coluna "Recebe E-mail" mostra o novo valor (RF-USU-401, RF-USU-408).

**Evidência a coletar**
- GIF `usu-ct-040-salvar-recebe-email.gif` dos passos 3–7.
- Payload da `POST v1/users` e screenshot da linha atualizada.

**Limpeza**
- Abrir novamente o usuário de teste, restaurar o valor original de "Recebe Email" e salvar (com nova verificação de ambiente antes do clique).

**Status:** [ ] Não executado · Passou · Falhou · Bloqueado · Abortado · Verificar
**Observações:**

---

### Exemplo de caso `⚠ VERIFICAR` (pendência)

### CT-USU-046 — ⚠ VERIFICAR: salvar com perfis e sem armazéns

| | |
|---|---|
| **RF relacionados** | RF-USU-404, RF-USU-405 · **PEND-USU-05** |
| **Prioridade** | Média |
| **Tipo** | Funcional |
| **⚠ Ambiente** | Somente DEV/QA — abortar se PRD |

**Resultado esperado:** não definido (PEND-USU-05). Registrar se há aviso ao usuário, a notificação exibida e o payload da `POST v1/users` (em especial `usuarioPerfil`). Não marcar Passou nem Falhou.
