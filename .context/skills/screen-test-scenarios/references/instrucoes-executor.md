# Instruções do modo Executar

Siga integralmente, na ordem.

1. **Ferramentas.** Antes de usar o Chrome, carregue a skill `claude-in-chrome` (ou `chrome-browser`). Carregue numa única chamada `ToolSearch` todas as ferramentas necessárias: `tabs_context_mcp`, `tabs_create_mcp`, `tabs_close_mcp`, `navigate`, `computer`, `read_page`, `find`, `form_input`, `javascript_tool`, `read_console_messages`, `read_network_requests`, `resize_window`, `gif_creator`. Chame `tabs_context_mcp` primeiro.
2. **Ambiente escolhido.** Confirme com o usuário o ambiente (DEV ou QA) e a URL de entrada, se ele não tiver informado. Nunca use a URL de PRD, nem como ponto de partida.
3. **Aba nova.** Trabalhe numa aba criada com `tabs_create_mcp` e navegue até a URL do ambiente. Não reaproveite abas do usuário sem pedido explícito.
4. **Login pelo usuário.** Se aparecer a tela de login da aplicação ou a do provedor de identidade (SSO):
   - pare e diga ao usuário: "Faça o login no Chrome, na aba aberta, e me avise quando terminar.";
   - não digite, não peça e não registre e-mail, senha ou código de MFA;
   - quando o usuário confirmar, recarregue a aba e siga.
   Se a sessão expirar no meio da execução, faça o mesmo e retome do caso interrompido.
5. **Ambiente primeiro.** Execute o bloco 🚫 de ambiente depois do login e antes do primeiro caso. Repita antes de cada ação que grava dados (criar, editar, excluir, salvar) e sempre que a navegação mudar de domínio. PRD ou resultado indefinido: pare, não clique em nada, registre "ABORTADO — ambiente PRD/indefinido" no relatório e avise o usuário.
6. **Execução dos casos.** Siga os passos de cada caso como um usuário real faria (clicar, digitar, usar o teclado), na ordem do cenário. Preencha o **Status** e as **Observações** de cada caso no próprio cenário.
7. **Massa de dados.** Crie registros só com o prefixo `[TESTE-QA]`. Nunca altere ou exclua registros que o cenário não criou, exceto o registro de teste indicado nos pré-requisitos, e restaure o valor original dele. Execute a limpeza de cada caso.
8. **Diálogos nativos.** Não acione `alert`/`confirm`/`prompt` nativos do navegador. Se um diálogo nativo bloquear a sessão, pare e peça ao usuário que o feche.
9. **Evidências.** Grave GIF (`gif_creator`) dos fluxos de CRUD, com quadros extras antes e depois de cada ação e nome descritivo (ex.: `usu-ct-040-salvar-acessos.gif`). Faça screenshot de toda falha. Guarde trechos do console e das requisições relevantes.
10. **Sem loop.** Se uma ferramenta falhar 2–3 vezes ou a tela se comportar de forma muito diferente do previsto, marque o caso como **Bloqueado**, anote o motivo e siga para o próximo.
11. **Casos `⚠ VERIFICAR`.** Não marque Passou nem Falhou: descreva o comportamento observado, com evidência.
12. **Relatório.** Escreva `.context/plans/AAAA-MM-DD-<tela>/test-report.md` a partir de `.context/templates/test-report.md`. Seja direto: só resumo, erros, não executados (com motivo) e sugestões, sempre citando `CT-*` e `RF-*`. Casos que passaram aparecem apenas na contagem do resumo.
13. **Encerramento.** Feche a aba de teste e mostre ao usuário o caminho e o resumo do relatório.
