# Regras de tarefas: briefing

1 protótipo para 2 demandas que moram nas Tarefas Rápidas. As regras das 2 ficam no mesmo painel, aberto pelo botão
"Regras" da barra das Tarefas Rápidas, com as abas Retenção do item e Pontuação.

| Demanda | O que pede | Onde se vê no protótipo |
|---|---|---|
| Pontuação de tarefas | pontos nas Tarefas Rápidas e regras de peso que calculam os pontos | cartão, tabela, painel e criação da tarefa; aba Pontuação do painel Regras; nó Criar tarefa rápida no Spaceflow |
| Retenção do item | o item só recebe certos valores de campo com as Tarefas Rápidas dele liberadas | aba Retenção do item do painel Regras; quadro de Demandas; tela do item; nó Atualizar no Spaceflow |

Os 2 protótipos nasceram separados em 2026-12-05 (`pontuacao-de-tarefas` e `tarefas-concluidas-por-opcao`) e viraram
1 em 2026-12-07. Os briefings de cada um seguem abaixo como estavam; os nomes de arquivo e de pasta que eles citam são
os de antes da unificação (o `DECISOES.md`, seção "Unificação", diz para onde cada um foi).

## Parte 1: Pontuação de tarefas
### A demanda

Card `USE611954B4C4C84F538858A1234C9F3`, "Pontuação de tarefas por lista de regras de peso" (user story, To Do, workspace desenvolvimento-enlighten2), lido em 2026-12-05. Trechos literais:

> "Precisamos evoluir a configuração de pontuação das tarefas para permitir que a regra seja definida de forma estruturada, sem depender da escrita de expressões no `task_points`."

> "tarefas criadas manualmente pela tela de Tarefas rápidas nascem sempre com 0 pontos, sem uma configuração global"

> "A pontuação da tarefa será: pontos base + soma de todas as regras que forem atendidas."

> "No nó do Spaceflow que cria a tarefa, como alternativa ao preenchimento atual de `task_points`." e "Em uma configuração global de pontuação de tarefas, acessível pela tela de Tarefas rápidas"

> "OBS.: VALE O DEV AVALIAR SE SÓ A GLOBAL JÁ SERIA O SUFICIENTE"

> "11 pontos: base 1, cliente VIP 3 +3, urgente +2, bug +5."

> "a pontuação continua sendo definida no momento da criação da tarefa e não deve ser recalculada automaticamente depois"

O card também pede: operadores é igual a, é diferente de, está entre uma lista, maior que, menor que, está vazio, não está vazio; peso positivo ou negativo; piso e teto opcionais; regra com campo removido marcada na configuração; campo escolhido pelo seletor de campos, navegando por relação; valor escolhido pela opção do campo.

Pedido da sessão de origem (2026-12-05): revisar o card e o protótipo `tarefas-rapidas` contra o código, sugerir mudanças e, com o ok, fazer o protótipo e reescrever o card no formato de épico. Resposta da redatora à proposta: "Sim, siga assim" (protótipo novo e 2 épicos).

### O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (2026-12-05) por "pontua", "pontos", "points", "totaliz", "peso" e "tarefas r", no `UX_REPORT.md` e em todos os `temas/`. Nada sobre pontuação, pontos de tarefa ou totalizador. "Peso" aparece só como "peso visual" (Agenda, S1-F2). Nenhum tema cobre as Tarefas Rápidas.

### A tela hoje (develop, workspace de exploração, 2026-12-05)

Exploração pela tela, em Tarefas › Rápidas e no nó "Criar tarefa rápida" do Spaceflow. Nenhum preparo por API.

| Lugar | O que tem | Pontos |
|---|---|---|
| Quadro (visualização "Tarefas Rápidas") | 4 raias por status, cartão com título, ⋮, descrição, avatar, prioridade, criação, vencimento e "Atrasada" | não aparece |
| Pé da raia | nada | sem totalizador |
| Nova tarefa | Nome, Descrição, Responsável, Colaboradores, Prioridade, Vencimento, Prazo final | sem campo |
| Painel da tarefa | DETALHES (ID, Ticket, Responsável, Vencimento, Prazo final, Concluída em, Criado em, Atualizado em) e "Detalhes da tarefa" | não aparece |
| Nova Visualização | Tabela: lista de campos; Kanban: Agrupar por, Ordenar cartões, construtor do cartão por posição | Pontos fora da lista de campos |
| Nó "Criar tarefa rápida" | campo numérico de pontos (`task_points`) | aceita número ou variável |

### O que o código diz (develop, 2026-12-05)

Leitura pela skill `investigar-codigo`; a citação completa está na avaliação entregue à sessão de origem. Aqui, em produto:

- **Lido no código:** a tarefa já tem o campo `points`, inteiro, mínimo 0, padrão 0, gravado na criação e na edição. Quem criou a tarefa ou administra o workspace pode editá-lo.
- **Lido no código:** o nó do Spaceflow grava `task_points` em `points`; texto com variável é resolvido, e valor que não é número vira 0 sem aviso.
- **Lido no código, sem experimento (hipótese):** no nó, só o nome e a descrição da tarefa buscam o item relacionado; os pontos não seguem relação (Chamado › Cliente › Tier).
- **Lido no código:** o kanban das tarefas tinha um totalizador, retirado em 31/03/2026. O kanban de itens tem o totalizador completo: campo numérico com soma, contagem, média, mínimo e máximo, casas decimais, rótulo, desligado por padrão, guardado na visualização.
- **Lido no código:** o Painel de tarefas já soma os pontos das tarefas rápidas.
- **Lido no código:** o construtor de condicionais tem os operadores igual, diferente, maior, menor, maior ou igual, menor ou igual, contém, preenchido e vazio, com valor em texto livre e sem navegar por relação. A árvore de variáveis do Spaceflow navega por relação.
- **Não existe no código:** nenhuma configuração de pontuação por regra, em front ou back, em nenhuma branch.

Consequência para a proposta: o épico 1 (mostrar e totalizar) usa o que o produto já tem; o épico 2 (regras) é novo no back e precisa de um seletor de valor por opção e de um seletor de campo por relação fora do Spaceflow.

### A casca da tela, item por item

Copiada do develop em 05/12/2026, em `_CascaDasTarefas.vue`. Nada aqui é proposta.

| Peça | Como está |
|---|---|
| Menu lateral, topo | avatar do workspace, nome e slug, seta; "Buscar" com ctrl K |
| Grupo Membro | Início, Spaceflows, Categorias ▾, Tarefas ▾, Agenda, Relatórios, Knowledge ▾ |
| Grupo Módulos | Assinaturas |
| Grupo Configurações | Visão Geral, Sistema, Estrutura ▾, Gestão de Membros, Interface ▾, E-mails ▾, Integrações ▾, Agentes de IA, Logs |
| Grupo Ajuda | Releases, Documentação (link externo) |
| Barra do topo | recolher menu, voltar, avançar, recarregar, início; trilha com ctrl B e estrela; tema, Suporte, notificações, avatar |
| Abas | "Tarefas Rápidas" e "+ Visualizar" |
| Barra da lista | "Pesquisar tarefas...", "Criado em", "Todo o período", exportar, colunas, arquivadas, lixeira, "+ Nova tarefa" com seta |
| Abaixo da barra | "Filtros por campo" |
| Raias | ícone, "N Pendente", ponto de cor, fundo em degradê, "Nenhum Resultado" |
| Rodapé | "Mostrando 1 a 4 de 4 resultados", "500 por página" |

### Preparo

Nenhum. A exploração foi só de leitura da tela.

## Parte 2: Bloqueio por tarefas (antes "Retenção do item")
### 1. A demanda como veio

Pedido da redatora, 2026-12-05, pela sessão que organiza o backlog do time de Produtos:

> "Nesta sessão apareceram 28 tarefas abertas em cards e ações já concluídos, e foi preciso concluir todas à mão. Daí vem
> a ideia de impedir que o item avance com tarefa aberta."

> "Ela impede que um item tenha 1 ou mais campos atualizados para um valor específico enquanto as tarefas vinculadas a ele
> (as tarefas da aba Tarefas do item) não estiverem todas concluídas, ou em outro status que se configure. Exemplo: o
> card não passa para "Em Produção" com tarefa aberta."

> "só prototipe se a ideia fizer sentido e for lógica no mercado. [...] Aqui são 2 entidades diferentes e relacionadas:
> o ITEM e as TAREFAS ligadas a ele."

A pesquisa de mercado e a leitura do código vieram antes; a redatora leu a recomendação e respondeu "Sim, prototipe".
Na rodada 1, as 7 perguntas do relatório viraram decisões abertas no `DECISOES.md`. A redatora respondeu às perguntas
depois da rodada 1; as respostas, literais, abrem a Rodada 2 do `DECISOES.md`.

**O problema:** o item chega a "Em produção" (ou a qualquer opção final) com tarefa aberta na aba Tarefas. Ninguém
percebe na hora; as tarefas ficam abertas até alguém varrer e concluir à mão.

**O objeto do protótipo:**
1. onde o admin diz quais valores de campo exigem as Tarefas Rápidas do item concluídas, e quais status e ações de
   tarefa liberam (rodada 2: uma seção da categoria, "Regras de Tarefas"; rodada 3: o painel "Regras das Tarefas
   Rápidas", aberto pelo botão "Regras" da tela Tarefas › Rápidas, com a categoria do item como escopo da regra);
2. o que a pessoa vê quando tenta mover o item com tarefa aberta, no quadro e na tela do item;
3. o caminho para concluir as tarefas e mover de novo.

### 2. Tela e jornada do develop

- **Configurar:** Configurações › Estrutura › Categorias › <categoria>, a página com os cartões de configuração
  (`/workspaces/<ws>/settings/data/types/<categoria>`). Na rodada 1, a gaveta "Campo" do campo de opções; na rodada 2,
  um cartão novo nessa página. **Na rodada 3, Tarefas › Rápidas** (`/workspaces/<ws>/tasks/quick`): a regra é da
  Tarefa Rápida, e a tela de configuração das tarefas não existe hoje no front (ver `DECISOES.md`, Rodada 3).
- **Spaceflow:** Configurações › Estrutura › Spaceflow › fluxo, nó Operações CRUD › Atualizar.
- **Usar:** Categorias › <categoria> no kanban (`/workspaces/<ws>/types/<categoria>?view=<id>`) e a tela do item, aba
  Tarefas (`/workspaces/<ws>/types/<categoria>/<referência>?folder=tarefas`).

### 3. O que seria sucesso

- O admin abre as Regras das Tarefas Rápidas, cria a regra de retenção para a categoria Demandas com "Status é Em
  produção" e sai sabendo o efeito.
- Quem arrasta um cartão com tarefa aberta para Em produção vê quais tarefas faltam, de quem são, e chega a elas com 1
  clique. O cartão não fica na coluna errada.
- Quem conclui as tarefas move o item sem nenhum passo a mais.

### O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research`: `temas/README.md` (não há tema de tarefas), as 6 auditorias e o `UX_REPORT.md` por
"tarefa aberta", "tarefas abertas", "tarefas pendentes", "aba Tarefas" e "trava". Não há fricção registrada sobre item
que avança com tarefa aberta. A única menção próxima está na auditoria `construtor-de-telas`: a tela Tarefas abre com 3
chips ativos, um deles "Tarefas Abertas"; é a lista de tarefas, sem relação com o item.

### O que o código diz (develop, 2026-12-05)

Lido pela skill `investigar-codigo`; citações em
`pesquisa-de-mercado\runs\2026-12-05-trava-de-status-por-tarefas-abertas\evidencias\notas\enspace-codigo.md`.

- **Onde a regra mora (rodada 3, `enlighten-api@develop fcf3b733a`):** a categoria guarda campos e itens; a Tarefa Rápida
  aponta para 1 item, num vínculo de um lado só; o plugin de tarefas não tem configuração. Por isso a regra é das
  Tarefas Rápidas, com a categoria só como escopo. Citações no `DECISOES.md`, Rodada 3.
- **2 famílias de tarefa aparecem na aba Tarefas do item:**
  - **Tarefa Rápida:** ligada a no máximo 1 item. Status Pendente, Em andamento, Bloqueada e Concluída; não existe
    "Cancelada". Arquivar e lixeira são marcas à parte, e as listagens escondem as 2 por padrão. Origem manual,
    Spaceflow, externa ou assinatura. Concluída fica só leitura.
  - **Tarefa Programada** do fluxo da categoria (legado): andamento Aguardando, Em andamento, Concluída e Removida.
- **1 ponto único grava o item** no servidor: tela, kanban (arrasto e "Mover para"), API, MCP, BENI, nó do Spaceflow,
  fluxo da categoria e assinatura. Ele já recusa o item com 400 e a lista de campos.
- **Nada barra a gravação do item por tarefa.** Não existe a consulta "tarefas abertas do item".
- **O inverso existe:** encerrar o fluxo da categoria marca as tarefas abertas como Removida.
- **Kanban de itens:** no erro, o cartão volta e mostra um texto fixo; a mensagem do servidor não aparece.
- **Gravação de sistema já tem tratamento à parte:** o nó do Spaceflow pula a cobrança de obrigatórios.

### Fase 2: o develop hoje (2026-12-05)

Workspace de exploração `teste-ux`, categoria `leve`, item `LEV4E6DBE5D7B9D45658B102B5DACC3A`. **Preparo pela tela:** 1
tarefa rápida "Teste trava: revisar texto", criada em "+ Nova tarefa" na aba Tarefas do item, para ver o cartão e a
coluna. A tarefa programada "Encerrar triagem" já existia no item. Nenhum preparo por API.

| Tela | URL (sem host) | Print |
|---|---|---|
| Aba Tarefas, visão Tarefas Rápidas | `/workspaces/teste-ux/types/leve/LEV4E6DBE5D7B9D45658B102B5DACC3A?folder=tarefas` | `develop-01-aba-tarefas-rapidas.jpg` |
| Aba Tarefas, visão Tarefas Programadas | mesma, menu da aba › Tarefas Programadas | `develop-02-aba-tarefas-programadas.jpg` |
| Página da categoria, com os 11 cartões (rodada 2) | `/workspaces/teste-ux/settings/data/types/leve` | `develop-03-pagina-da-categoria.jpg` |

Nos 2 prints, `pessoa@exemplo.com` substitui o e-mail da pessoa (repositório público).

#### O fluxo real hoje, em passos (o item vai para Em produção com tarefa aberta)

1. Categorias › Demandas, no quadro.
2. Arrastar o cartão para a coluna Em produção. O item grava na hora.
3. Nada avisa que há tarefa aberta. A tarefa continua Pendente na aba Tarefas do item, e só aparece quando alguém abre o
   item ou a lista de Tarefas Rápidas.

#### O que já existe e funciona

- **A aba Tarefas do item tem 2 visões,** pelo menu da aba: Tarefas Rápidas e Tarefas Programadas. O mesmo menu tem
  Copiar link, Minimizar (só para mim) e Ocultar (para todos).
- **Tarefas Rápidas:** "+ Visualizar"; "Pesquisar tarefas...", Criado em, Todo o período; os ícones (exportar,
  colunas, arquivadas, lixeira); "+ Nova tarefa"; "Filtros por campo"; o quadro com 4 colunas (Pendente, Em andamento,
  Bloqueada, Concluída), com a contagem e o ponto de cor; rodapé "Mostrando 1 a 1 de 1 resultados" e "500 por página".
- **O cartão da tarefa:** título, menu ⋮, "Sem descrição", chip de prioridade ("Normal") e data.
- **Tarefas Programadas:** tabela com Ações, ID, Status da Tarefa (Aguardando), Status de SLA (Atrasado),
  Responsáveis, Tipo, Referência do Item, Tarefa e Título; chips Filtros de campo, Sob responsabilidade, Tarefas Abertas
  e Tarefas Internas.
- **Nova tarefa:** Nome, Descrição (editor), Responsável, Colaboradores, Prioridade (Baixa, Normal, Alta), datas,
  Cancelar e Criar.

#### Onde trava (achados)

1. **O item avança com tarefa aberta, em qualquer canal.** Não há regra nem aviso.
2. **A tarefa aberta só aparece dentro do item.** O cartão do quadro não mostra quantas tarefas o item tem abertas.
3. **"Tarefas Abertas" é um chip só na visão Programadas.** Na visão Rápidas, o aberto se lê pelas colunas.
4. **O kanban de itens esconde a mensagem do servidor** no erro: se a trava existir só no servidor, quem arrasta vê só
   um erro genérico.

### A casca da tela, item por item

Copiada do develop em 2026-12-03 (casca do protótipo `campo-obrigatorio-por-opcao`) e conferida em 2026-12-05 nos prints
`develop-01` e `develop-02`. Mora em `_CascaDoEnspace.vue`.

- **Menu lateral:** workspace com nome e referência; Buscar... (Ctrl K); **Membro:** Início, Spaceflows, Categorias,
  Tarefas, Agenda, Relatórios, Knowledge; **Módulos:** Assinaturas; **Configurações:** Visão Geral, Sistema,
  Estrutura, Gestão de Membros, Interface, E-mails, Integrações, Agentes de IA, Logs; **Ajuda:** Releases,
  Documentação.
- **Barra do topo:** voltar, avançar, recarregar, início, a trilha, Ctrl B, estrela; à direita a bandeira do idioma, o
  tema, Suporte, o sino com 99+ e o avatar.
- **Campos e gaveta "Campo":** como no `campo-obrigatorio-por-opcao` (cabeçalho, cartão Campos, tabela, 6 abas,
  Definição com a Lista Personalizada, Regras e Condições com Validações Básicas, Valor Inicial, Preservar Dados e
  Condicionais).
- **Quadro:** barra das visualizações com "+ Visualizar"; Pesquisar registros, Criado em, Todo o período, os ícones e
  "+ Novo registro"; o `EnKanbanBoard` do SDK.
- **Tela do item** (`_TelaDoItem.vue`): painel da esquerda com o ícone, a referência e ⋮, a chip da categoria,
  IDENTIFICAÇÃO (ID), ORIGEM (STATUS Ativo, E-MAIL SOLICITANTE) e HISTÓRICO (CRIADO EM, ATUALIZADO EM); as abas Visão
  Geral, Comentários, Logs de Auditoria, Tarefas (com o menu), Anexos, Emails Automáticos, Mail Box, Notas e Campos; a
  aba Tarefas como descrita acima.

- **Tarefas › Rápidas** (`_TelaTarefasRapidas.vue`, rodada 3): copiada da casca do protótipo vizinho
  `pontuacao-de-tarefas`, que a tirou do develop em 2026-12-05 (`/workspaces/<ws>/tasks/quick`). Abas Rápidas e
  "+ Visualizar"; "Pesquisar tarefas...", Criado em, Todo o período; os ícones (exportar, colunas, arquivadas,
  lixeira); "+ Nova tarefa" e o ⋮; "Filtros por campo"; o quadro com 4 colunas (Pendente, Em andamento, Bloqueada,
  Concluída), com a contagem e o ponto de cor; o cartão com título, ⋮, avatar, prioridade e data; rodapé "Mostrando…" e
  "500 por página". Nesta rodada o develop pediu login e não foi reaberto; a cópia vem do vizinho.
  **O que muda:** o botão "Regras" na barra, que abre o painel "Regras das Tarefas Rápidas", e a referência do item no
  cartão, que abre o item.
- **Página da categoria** (`_TelaCategoria.vue`, rodada 2; apagada na rodada 3): cabeçalho com voltar e o nome da categoria; 11 cartões em
  4 colunas, na ordem do develop: Campos, Formulários, Fluxos, Pastas de Visualização, Relatórios, Condicionais,
  Templates de Documentos, Notificações, Regras de Responsabilidade, Execuções Programadas e Status. Cada um com ícone,
  título, descrição e o botão de seta. Print `develop-03`.
- **Seção da categoria** (`_TelaRegras.vue`, rodada 2; apagada na rodada 3, a forma da tabela e da gaveta passou ao
  `_PainelRegras.vue`): a forma das seções "Regra de Responsável" e "Condicionais" da
  categoria `leve`, conferidas no develop em 2026-12-05. Cartão com ícone, título e "Criar"; busca e filtro;
  recarregar e ordenar por Nome; tabela com Ações na 1ª coluna; estado vazio com "Adicionar"; paginação; gaveta à
  direita com a aba Definição e o Salvar verde de largura inteira.
- **Spaceflow** (`_TelaSpaceflow.vue` e os `_Spaceflow*.vue`, rodada 2): copiado do protótipo vizinho
  `nos-de-dados-do-spaceflow`, versão "Como é hoje" (prints dev-01 e dev-05 de lá), sem as propostas dele. Painel do
  fluxo (nome, versão, Ativo, CONTROLE, IDENTIFICAÇÃO, DETALHES e HISTÓRICO), as abas (só Editor responde), a área de
  montagem, a paleta "Nós Disponíveis" e o painel Operações CRUD › Atualizar (Nome do Nó, Modo de Execução, Categoria
  de Referência, Ação, Item de referência e Campos da Ação com o botão +).

**Achados da casca, deixados como estão:** o título da visão Programadas cortado ("Tarefas Program..."); "Status da
Tarefa" cortado no cabeçalho da tabela; o placeholder "Busca" na visão Programadas e "Pesquisar tarefas..." na
Rápidas.
