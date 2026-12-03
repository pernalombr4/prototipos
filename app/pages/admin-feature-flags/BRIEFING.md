# Feature flags no admin: briefing

## A demanda como veio

Pedido da redatora, passado pela sessão do timesheet em 2026-12-02:

> "precisamos poder fazer o controle disso no admin, entao so prototipar esse front de acordo com como o front ja é hoje la. só adicionar funcionalidades."

> "na tabela de feature flags tem que ter uma coluna dizendo se é uma funcionalidade grande, média ou pequena (pode ser uma tag, o que fizer mais sentido no codigo, mas tem que ser filtravel)"

O contexto: o timesheet vai entrar atrás de uma flag, e hoje a flag do ENSPACE só tem valor por usuário. O épico de feature flags em 3 níveis (ambiente, workspace e usuário) está em `app/pages/timesheet/requisitos/0-feature-flags/`, com a regra de decisão RN903 e as 5 partes. Este protótipo é a parte 2 (configurar no admin), com a 4 (histórico) e a 5 (data de virada) na mesma tela.

## Tela e jornada

- **Tela:** ENSPACE Admin › Product › Features: a lista, a gaveta que abre no clique da linha e a página "Feature Details". Também Geral › Workspaces › "Detalhes do Workspace", que ganha a aba Funcionalidades.
- **Quem usa:** a equipe da ENSPACE com acesso ao admin (RN906). Ninguém de cliente entra aqui.
- **Jornada principal:** liberar o timesheet para 2 workspaces piloto, conferir quem está com ele ligado e ver quando ele liga para todos. Desde a rodada 3, o valor no ambiente e a data de virada chegam do admin de ambientes, acima do en-admin; aqui só se leem.

## O que seria sucesso

- Ligar uma funcionalidade para 1 workspace sem deploy e sem banco.
- Saber, olhando a lista, o estado de cada flag, quantos workspaces estão na lista e qual é o porte.
- Configurar quem pode mudar cada flag: só o ambiente, o workspace (no admin), o usuário ou os 2, conforme os 7 casos pedidos na rodada 2 (`DECISOES.md`).
- Saber, na flag, o valor que chegou do admin de ambientes e quando ele muda, sem poder editá-lo aqui.
- Responder "quem ligou isso e quando" sem perguntar a ninguém.

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (`temas/README.md`, `UX_REPORT.md` e as auditorias por tema) por "feature", "flag", "admin", "beta", "funcionalidade" e "workspace". Nenhum tema cobre o admin nem as feature flags: não há fricção registrada para citar.

## O develop hoje

Visto no Chrome da redatora em 2026-12-02, no admin de develop: a lista de Features, a página da feature 9, a lista de workspaces filtrada pelo workspace de exploração e a página desse workspace. Prints da lista, da gaveta, da página e do filtro de coluna em `evidencias/develop-*`. A aba Preferências e a página do workspace mostram e-mail de gente de verdade: ficaram sem print, porque o repositório é público.

O código lido foi o do en-admin, branch develop, commit 0541f56, pela skill `investigar-codigo`: a lista (`entity/features/view/many/Table.vue`), a página e as abas (`view/one/Page.vue`, `shared/Tabs.vue`, `shared/tabs/*.vue`), o formulário (`forms/Update.vue`), os filtros de coluna (`entity/shared/filters/*.vue`), a barra da entidade (`shared/EntitySidebar.vue`), a tabela (`tables/DataTable.vue`), o menu (`composables/useNavigationGroups.ts`) e a tela do workspace (`entity/workspaces/view/one/Page.vue`).

### Como a flag funciona hoje

- A flag tem chave, nome, status (alpha, beta, experimental, stable), risco, ícone, URL da documentação, descrição e 3 chaves: Habilitada, Oculta e Valor Padrão.
- O valor vale por usuário: cada usuário tem uma preferência, ligada ou desligada, e o admin pode forçar o valor de um usuário (selo "Forçado" com cadeado na aba Preferências).
- Não existe estado por workspace nem por ambiente, nem histórico de quem mudou, nem data marcada.
- A flag do timesheet nasce no seed e o deploy não sobrescreve o que já existe.

### O que já existe e serve

- A tabela do admin com busca, colunas visíveis, ordenação e filtro de coluna (funil no cabeçalho com "Todos" e 1 botão por opção). O Porte, o Valor no ambiente e o "Quem pode mudar" usam esse filtro.
- O badge de escolha (Status e Risco já são assim). O Porte usa o mesmo.
- A gaveta da flag e a página "Feature Details", com a barra da entidade e as abas. As abas novas entram nela.
- A aba Members do workspace, que reusa a tabela da lista com filtro fixo. É o modelo das abas Workspaces e Funcionalidades.
- A aba Preferências, com o valor forçado por usuário. Fica como está.

### Onde trava

| O que a equipe precisa | Hoje |
|---|---|
| Ligar para 1 workspace | Não tem: só usuário por usuário, em Preferências |
| Ligar para todos | A chave Habilitada liga ou desliga a flag inteira, sem confirmação e sem dizer quantos são atingidos |
| Saber o tamanho da funcionalidade | Não tem campo |
| Saber quem mudou | Não tem histórico |
| Marcar a data de lançamento | Não tem |

## A casca da tela, item por item

Copiada olhando o develop em 2026-12-02. Nada da casca é proposta: o que está torto ficou, e virou achado abaixo.

| Parte | Como está |
|---|---|
| Barra do topo | foguete e "ENSPACE Admin", bandeira do Brasil, chave de tema, a pessoa com o papel "Admin" |
| Menu lateral | busca com CTRL K; grupos Geral (Home, Users, Workspaces), Financeiro (Wallets, Transactions, Credit Requests), Infraestrutura (Dashboard, Queues, Cache, Migrations), Product (Features e os demais), Logs, Plans (Planos, Produtos, Assinaturas) e Configurações (Configurações Gerais); item ativo em destaque |
| Cabeçalho da página | seta de voltar e o nome da rota: "Features", "Feature Details", "Workspaces", "Detalhes do Workspace" |
| Lista de Features | barra com busca "Search features...", campo de data e período, botão Colunas; colunas ID, Nome (ícone, nome e chave), Habilitada, Oculta, Status, Risco e Criado em; rodapé com "Mostrando 1 - n de n resultado(s)", linhas por página e paginação |
| Clique na linha | abre a gaveta à direita, com a barra da entidade recolhida e as abas |
| Clique direito na linha | "Ir para a Feature" e "Detalhes da Feature" |
| Página da flag | barra da entidade aberta (nome da entidade, menu de 3 pontos, ícone, nome, descrição, badges, lista "Details") e as abas Dados, Traduções, Estatísticas, Preferências e Feedbacks |
| Formulário | seções "Informações Gerais" e "Flags e Comportamento"; Salvar no fim, à direita; aviso "Feature atualizada com sucesso" |
| Tela do workspace | barra da entidade com o rótulo "Workspaces", selo "active", detalhes ID, Referência, Criado em, Proprietário, Última interação e Carteira; abas Data, Members, Logs e Statistics |

### Achados da casca (não corrigidos)

- Na gaveta, os rótulos das abas ficam cortados; com 7 abas, piora.
- Rótulos em inglês numa tela em português: "Feature Details", "Details", "Search features...", o selo "active" e as abas do workspace.
- O menu mistura inglês e português ("Plans" com "Planos", "Credit Requests" com "Configurações Gerais").
- A barra do workspace mostra o rótulo da entidade no plural: "Workspaces".
- O aviso de salvar diz "com sucesso".

## Preparo

Nenhum. A exploração foi só de leitura no admin de develop; nada foi criado nem mudado.
