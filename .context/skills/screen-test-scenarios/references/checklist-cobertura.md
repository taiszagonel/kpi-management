# Checklist de cobertura

Percorra cada item. Para cada categoria, gere os casos pertinentes ou registre no cenário "Não se aplica — <motivo e RF>". Itens dependentes da spec (ex.: "alerta ao sair com alterações não salvas") só viram caso com resultado esperado se a spec, uma decisão aprovada ou o código definirem o comportamento; caso contrário, entram como `⚠ VERIFICAR`.

## 1. Acesso e permissões
- [ ] Acesso pelo menu (item visível, rótulo, destino).
- [ ] Acesso pela URL direta.
- [ ] Usuário sem permissão: item de menu oculto e comportamento na URL direta.
- [ ] Sem autenticação ou sessão expirada: redirecionamento para o login.
- [ ] Diferenças de campos, colunas ou botões por perfil.

## 2. Carregamento inicial
- [ ] Título da página e breadcrumbs.
- [ ] Estado de carregamento (skeleton/spinner).
- [ ] Estado inicial e estado vazio (texto exato).
- [ ] Erro da API ao carregar (mensagem e "tentar de novo", se houver).

## 3. Listagem
- [ ] Colunas e ordem conforme a spec.
- [ ] Formatos: datas, números, moedas, máscaras, Sim/Não, valores ausentes.
- [ ] Ordenação padrão e ordenação por coluna (asc/desc).
- [ ] Paginação: primeira, última, próxima, anterior, troca do tamanho de página, oculta com uma página só.
- [ ] Total de registros.
- [ ] Textos longos: truncamento, tooltip, quebra.
- [ ] Ações por linha e ações em lote (condições de exibição e habilitação).

## 4. Filtros e busca
- [ ] Cada filtro isolado.
- [ ] Filtros combinados.
- [ ] Limpar filtros.
- [ ] Valores-limite (vazio, mínimo, máximo, datas invertidas).
- [ ] Caracteres especiais, acentos, espaços no início e no fim.
- [ ] Busca sem resultado.
- [ ] Persistência dos filtros ao navegar e voltar, e ao recarregar.
- [ ] Debounce ou disparo só pelo botão.
- [ ] Filtros obrigatórios.

## 5. CRUD
- [ ] Criar: caminho feliz.
- [ ] Criar: cada validação de campo (obrigatório, tamanho mín./máx., formato, duplicidade).
- [ ] Criar: cancelar sem salvar.
- [ ] Visualizar.
- [ ] Editar: carrega os valores atuais, altera, salva.
- [ ] Editar: cancelar.
- [ ] Excluir/inativar: modal de confirmação, cancelar, confirmar.
- [ ] Em todos: toast de sucesso (texto exato), atualização da listagem, erro do servidor 4xx/5xx exibido ao usuário.
- [ ] Transições de estado do registro (ativo/inativo etc.).

## 6. Formulários
- [ ] Ordem do Tab.
- [ ] Enter envia o formulário.
- [ ] Foco no primeiro campo com erro.
- [ ] Botão desabilitado ou com indicador durante o envio.
- [ ] Duplo clique / duplo envio não gera duas gravações (conferir na rede).
- [ ] Alerta ao sair com alterações não salvas (somente se definido).
- [ ] Recarregar a página no meio da edição.

## 7. Usabilidade e acessibilidade
- [ ] Fluxo principal só com teclado.
- [ ] Foco visível em todos os controles.
- [ ] Esc fecha modal e devolve o foco ao gatilho.
- [ ] Labels e `aria-*` dos controles (`read_page`).
- [ ] Contraste e legibilidade nos temas claro e escuro.
- [ ] Responsividade em 1920, 1366, 768 e 375 px de largura (`resize_window`), sem rolagem horizontal da página.
- [ ] Textos em pt-BR, com acentuação correta.

## 8. Integridade técnica
- [ ] Console sem erros nem avisos novos (`read_console_messages`).
- [ ] Requisições com método, URL, payload e status do contrato `endpoints-*` / Anexo A (`read_network_requests`).
- [ ] Nenhuma requisição para o host de PRD.
- [ ] Sem requisições duplicadas ou em loop.

## 9. Regras de negócio
- [ ] Ao menos um caso por `RF-*` de regra, cálculo ou estado (seções "Regras de negócio" e "Estados da tela" da spec).
- [ ] Efeitos em outras telas citadas pela spec (ex.: alteração de acesso refletida no menu após novo login).
