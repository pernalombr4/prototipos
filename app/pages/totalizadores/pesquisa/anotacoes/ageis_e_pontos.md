# Totais de estimativa e de campo numérico em ferramentas ágeis (Jira Cloud, Linear, Asana, Trello, GitHub Projects)

Pesquisa feita em 2026-12-10, só por busca e leitura de páginas públicas (sem conta, sem navegador). Páginas de comunidade e de terceiros podem estar desatualizadas; a data de cada fonte vai junto quando a página a mostra.

## Jira Cloud: soma de pontos na coluna do quadro, no backlog e em lista

### Takeaway
O quadro do Jira Cloud mostra só a contagem de itens no cabeçalho da coluna; a soma de story points por coluna é um pedido público aberto desde 2015 (123 votos em dez/2026). O total de pontos aparece no backlog, nos 3 contadores de cada sprint (cinza, azul, verde), e segue a "Estatística de estimativa" que o administrador do quadro escolhe; somar campo numérico em lista ou busca depende de app do Marketplace.

### Cited Findings
- Resposta da comunidade Atlassian: o cabeçalho da coluna do quadro (scrum ou kanban) mostra a contagem de itens, e "there is not an option to show the sum of Story points or Estimates in those column headers"; no backlog do quadro scrum, os "bubbles" no topo de cada sprint mostram os totais da Estatística de estimativa do quadro. — [Atlassian Community, "Sum of Kanban status points"](https://community.atlassian.com/forums/Jira-questions/Sum-of-Kanban-status-points/qaa-p/2651902) (texto lido no resumo da busca; resposta com cerca de 989 dias em dez/2026, ou seja, por volta de março/2024)
- No quadro kanban, os bubbles do backlog mostram só contagem de itens, porque o kanban não tem configuração de estimativa. — [Atlassian Community, mesma thread](https://community.atlassian.com/forums/Jira-questions/Sum-of-Kanban-status-points/qaa-p/2651902)
- Pedido público JRACLOUD-94957, "Show the total of story point per column in Work/Active Sprint mode in Kanban Board": tipo Suggestion, status "Gathering Interest", criado em 31/ago/2015, 123 votos e 65 observadores em dez/2026, sem comentário da Atlassian. A descrição diz que o total por coluna "is only available for Scrum board (Backlog mode)". — [jira.atlassian.com/browse/JRACLOUD-94957](https://jira.atlassian.com/browse/JRACLOUD-94957)
- Pedido mais antigo JSWCLOUD-7031, "As a user I would like to see the total of estimates on columns in Work mode": criado em 03/jan/2013, fechado como "Low Engagement" (atualizado em 13/mai/2025), 32 votos. — [jira.atlassian.com/browse/JSWCLOUD-7031](https://jira.atlassian.com/browse/JSWCLOUD-7031)
- JSWCLOUD-10858 (2014) pedia o total de horas estimadas "at the top of each column" e foi fechado como duplicado do JSWCLOUD-7031. — [jira.atlassian.com/browse/JSWCLOUD-10858](https://jira.atlassian.com/browse/JSWCLOUD-10858)
- Outros pedidos parecidos: JSWCLOUD-13500 "Show STORY POINTS at the top of each column in the Sprint Board" (fechado como duplicado), JSWCLOUD-8195 "Show story point totals on state columns in work board", JSWCLOUD-6755 "Total story points or time estimate in Rapid Board columns", JSWCLOUD-3517 "constrain task board columns based on story points" (limite de coluna por pontos, não só por quantidade). — [JSWCLOUD-13500](https://jira.atlassian.com/browse/JSWCLOUD-13500); [JSWCLOUD-8195](https://jira.atlassian.com/browse/JSWCLOUD-8195); [JSWCLOUD-6755](https://jira.atlassian.com/browse/JSWCLOUD-6755); [JSWCLOUD-3517](https://jira.atlassian.com/browse/JSWCLOUD-3517) (títulos vistos no resultado da busca)
- Os contadores do sprint ("grey, blue, and green scores" no canto superior direito de cada sprint, no backlog) somam os story points por categoria de status; o mapeamento correto é To Do na coluna mais à esquerda, In Progress nas do meio e Done na mais à direita; erro de mapeamento joga pontos no bubble errado. Artigo atualizado em 25/set/2025. — [Atlassian Support KB, "Discrepancy in the data story points summary counter on the top right of the sprint"](https://support.atlassian.com/jira/kb/discrepancy-in-the-data-story-points-summary-counter-on-the-top-right-of-the-sprint/)
- Configuração da estimativa no Jira Cloud: em espaço company-managed, menu "More actions" > "Board settings" > "Estimation", e "This setting can only be changed for company-managed scrum teams"; quem configura é administrador do espaço ou do quadro. Em team-managed, a estimativa vem desligada e liga-se em "Space settings" > "Features" > "Estimation", escolhendo "Story points" ou "Time". — [support.atlassian.com, Configure estimation and tracking](https://support.atlassian.com/jira-software-cloud/docs/configure-estimation-and-tracking/)
- Opções da Estatística de estimativa (doc de Server/Data Center): Story Points (padrão), Original Time Estimate, Business Value, Issue Count ou campo numérico próprio; o valor aparece à direita de cada item no backlog; a velocidade do sprint é a soma da estatística dos itens concluídos. — [Confluence Atlassian, Configuring estimation and tracking (Jira Software DC)](https://confluence.atlassian.com/jirasoftware/configuring-estimation-and-tracking-1688898464.html)
- Lista e busca: resposta de 2025 na comunidade diz que o Jira não tem relatório nem gadget nativo que some story points de um grupo de itens; em projeto team-managed, a aba "All work" em modo gráfico, com o campo Story Point Estimate escolhido, mostra a soma, e é preciso repetir os passos a cada vez. — [Atlassian Community, "Summing Story Point Estimates for Statistics and Tracking"](https://community.atlassian.com/forums/Jira-questions/Summing-Story-Point-Estimates-for-Statistics-and-Tracking/qaa-p/3093836) (texto lido no resumo da busca)
- Para guardar a soma, a Atlassian documenta uma regra de Automation que soma os story points dos filhos e grava o valor no item pai. — [Atlassian Support KB, "Sum up story points and display value in parent work item in Jira Cloud"](https://support.atlassian.com/jira/kb/automation-to-sum-up-story-points-of-stories-in-different-statuses-and-add-the-value-to-the-parent/)
- Apps do Marketplace preenchem o rodapé de soma em lista: "Sum Up Reports for Jira" tem uma List View que soma os valores no fim da lista (versão Cloud de out/2026 na página). — [Atlassian Marketplace, Sum Up Reports for Jira](https://marketplace.atlassian.com/apps/1231321/sum-up-reports-for-jira)
- Extensões de Chrome somam estimativas por coluna no quadro (uma pede que o quadro scrum mostre um só campo de estimativa; outra soma Original Estimate por coluna e destaca cartões sem estimativa). — [Chrome Web Store, Jira Estimations Sum](https://chrome.google.com/webstore/detail/jira-estimations-sum-for/dfpbfekaakbmmlpkjghimjlconpnfmbl?hl=en); [Chrome Web Store, Jira Estimates Sum](https://chromewebstore.google.com/detail/hgbdjafjcidfmpgbcadmccmfinoinffe)
- App de terceiro que soma por coluna (Adaptavist "Column Aggregation") deixa escolher roll-up ou sum por coluna e não conta os itens escondidos por filtro: "those filtered/hidden issues are not included in Roll up or Sum up values". — [Adaptavist docs, Column Aggregation](https://docs.adaptavist.com/h4jc/latest/get-started/column-aggregation)

### Inferences
- No Jira, o total de pontos é um conceito do quadro scrum, escolhido 1 vez pelo administrador (1 campo só, a Estatística de estimativa), e mora no cabeçalho do sprint no backlog, ao lado do nome do sprint, separado por categoria de status. Não há agregação genérica escolhida por quem usa.
- O pedido de soma no cabeçalho da coluna existe há mais de 10 anos e é atendido por extensão que troca ou complementa a contagem no cabeçalho, o que indica que a expectativa do usuário ágil é ver pontos ao lado da contagem, no topo da coluna.

### Gaps
- Não achei doc oficial da Atlassian dizendo se os contadores do sprint no backlog respeitam os quick filters; o KB de 2025 não fala disso.
- Não achei doc oficial sobre rodapé de soma na List view dos projetos de negócio (antigo Jira Work Management) nem no novo navegador de itens; as fontes encontradas dizem que não há soma nativa, mas são da comunidade.
- O limite de coluna (column constraints) do quadro conta itens; não achei doc oficial Cloud atual que confirme se há opção por pontos (o pedido JSWCLOUD-3517 sugere que não).

## Linear: total de estimativa no cabeçalho do grupo e no ciclo

### Takeaway
No Linear, o cabeçalho de cada grupo (coluna no quadro, grupo na lista) mostra a contagem de itens ou a soma das estimativas, e um clique no cabeçalho alterna entre as 2. A preferência de exibição é pessoal, e um membro pode gravá-la como padrão do workspace naquela página. Não achei agregação genérica de outros campos numéricos.

### Cited Findings
- "Beside each group in board or list view, you will see either the total number of issues in the group" ou "the total estimate of all issues in the group", e "You can click this to toggle between either option." — [Linear Docs, Display options](https://linear.app/docs/display-options)
- As opções de exibição "can be saved as personal preferences or as the default display options on that page for your workspace"; "To update for your view only, simply modify the display options"; "Press Set as default to save the current display options as the default for other members in your workspace." — [Linear Docs, Display options](https://linear.app/docs/display-options)
- Estimativa vem desligada e se liga por time em Team settings > General > Estimates, escolhendo a escala (Exponential, Fibonacci, Linear, T-shirt), com opção de estimativa zero; ligada, aparece o campo nos itens e opções de esforço em filtros, exibição e Insights. — [Linear Docs, Estimates](https://linear.app/docs/estimates) (conteúdo lido no resumo da busca; a página devolveu 404 na leitura direta em 2026-12-10)
- Item sem estimativa conta como 1 ponto por padrão, e isso muda nas configurações de estimativa; changelog de 2020 diz que contar cada item sem estimativa como 1 ponto "makes the most sense for most teams". — [Linear Docs, Estimates](https://linear.app/docs/estimates); [Linear Changelog](https://linear.app/changelog) (lidos no resumo da busca)
- No gráfico do ciclo, a linha cinza mostra o escopo total do ciclo, e esse número muda conforme Settings > Team > General > Estimates, onde há "Count un-estimated issues". — [Linear Docs, Cycle graph](https://linear.app/docs/cycle-graph) (lido no resumo da busca)
- Quadro agrupa por Status por padrão, e Display options > Grouping troca o agrupamento (Priority, Cycle e outros). — [Linear Docs, Board layout](https://linear.app/docs/board-layout) (lido no resumo da busca)

### Inferences
- O Linear trata o total como uma alternância do mesmo lugar (cabeçalho do grupo): ou contagem, ou pontos, nunca um rodapé. É um total específico de estimativa, sem escolha de campo nem de operação.
- A regra "item sem estimativa vale 1 ponto" mostra que o total de pontos tem semântica própria (configuração do time), diferente de uma soma genérica, em que vazio vale 0.

### Gaps
- Não confirmei o rótulo exato exibido no cabeçalho (por exemplo "12 pts" ou só o número); as páginas lidas não citam o formato.
- Não achei, nas docs, soma de campo numérico personalizado no quadro ou na lista; os Dashboards de 2025 ([changelog 2025-07-24](https://linear.app/changelog/2025-07-24-dashboards)) não foram lidos a fundo.
- Não achei frase explícita sobre o total do cabeçalho seguir os filtros da view; pelo desenho (o grupo só contém os itens filtrados) é provável, mas não está documentado.

## Asana: rodapé de soma na lista, contagem no quadro

### Takeaway
Na lista do Asana, cada coluna de campo numérico tem um rodapé com Sum, que troca para média, mínimo ou máximo, calculado por seção. No quadro, o topo da coluna mostra só a contagem de tarefas; em maio de 2026 ainda havia pedido no fórum para trocar a contagem pela soma de pontos.

### Cited Findings
- Na lista, "By clicking on Sum at the end of the column, you can calculate: The sum, The average, Minimum values, Maximum values". — [Asana Help Center, Custom field types and limitations](https://help.asana.com/s/article/custom-field-types-and-limitations) (trecho lido no resumo da busca; a página não abriu inteira na leitura direta)
- A função de coluna só funciona em campo do tipo número: "Functions will not work with text-type custom fields that simply contain numbers". — [Asana Forum, "How to get the sum of a Custom Field?"](https://forum.asana.com/t/how-to-get-the-sum-of-a-custom-field/19352)
- Usuários descrevem a função como "the sum/average/etc per section you can get under numeric fields", ou seja, o rodapé aparece por seção. — [Asana Forum, "Change column function"](https://forum.asana.com/t/change-column-function/159365) (lido no resumo da busca)
- Resposta de 2018 no fórum: "there's not currently a way to get a sum of a custom field in board projects"; o caminho é trocar para a lista, onde há "a nice sum of values displayed at the bottom of columns", ou selecionar várias tarefas e ver o total no painel. — [Asana Forum, "How to get the sum of a Custom Field?"](https://forum.asana.com/t/how-to-get-the-sum-of-a-custom-field/19352); [Asana Community, "Summing custom fields in board view?"](https://community.asana.com/t/summing-custom-fields-in-board-view/19014)
- Em 19/mai/2026, pedido de ideia no fórum para que o quadro agrupado por responsável mostre "a cumulative point value" no título da coluna, no lugar da contagem de tarefas; as respostas (20/mai, 22/mai e 25/jun/2026) indicam dashboard, a aba Workload (planos Advanced ou superiores) ou relatório universal agrupado por responsável, todos contornos. — [Asana Forum, "Show Point titles on column titles"](https://forum.asana.com/t/show-point-titles-on-column-titles/1141587)
- Portfólio: em 2020 não havia total automático de campo numérico; depois veio o roll-up, que só soma, e há pedido por média. — [Asana Forum, "Showing sum of project's numeric field in Portfolios"](https://forum.asana.com/t/showing-sum-of-projects-numeric-field-costs-etc-in-portfolios/102939); [Asana Forum, "Roll-Up field in Portfolios to allow other functions besides SUM"](https://forum.asana.com/t/roll-up-field-in-portfolios-to-allow-other-functions-besides-sum/808354)

### Inferences
- O Asana usa o padrão de planilha: agregação genérica (escolha da operação) no rodapé da coluna da lista, 1 por campo numérico, e nenhum total de "pontos" com tratamento próprio. No quadro, o cabeçalho fica só com a contagem, e é justamente aí que usuários de pontos pedem a soma.

### Gaps
- Não confirmei na doc oficial se a escolha da função (Sum, média, mín., máx.) é gravada para todos ou por pessoa, nem se o rodapé respeita filtro; as fontes lidas não dizem.
- Não confirmei se há total geral da lista além do total por seção.

## Trello: nada nativo; total só por Power-Up ou extensão

### Takeaway
O Trello não soma campo personalizado por lista. Quem precisa instala Power-Up (SumUp, Card Size) ou extensão (Scrum for Trello), e esses mostram o total no topo da lista, junto do título.

### Cited Findings
- Resposta na comunidade Atlassian: "we don't have a way to sum up values of a given custom field across cards with the native features available in Trello". — [Atlassian Community, "Trello Sum custom Fields"](https://community.atlassian.com/forums/Trello-questions/Trello-Sum-custom-Fields/qaq-p/1953112) (lido no resumo da busca)
- "Trello doesn't have story point fields or sum up functions by default". — [Atlassian Community, "Stoypoints sum not functional"](https://community.atlassian.com/forums/Trello-questions/Stoypoints-sum-not-functional/qaq-p/2067124) (lido no resumo da busca)
- O Power-Up SumUp mostra o total de um campo numérico no topo de cada lista e atualiza sozinho. — [Atlassian Community, "Can I have a total in a list using customised fields"](https://community.atlassian.com/forums/Trello-questions/Can-I-have-a-total-in-a-list-using-customised-fields/qaa-p/1006162) (lido no resumo da busca)
- A extensão Scrum for Trello lê os pontos escritos no título do cartão e mostra o total de cada lista no título da lista. — [Chrome Web Store, Scrum for Trello](https://chrome.google.com/webstore/detail/jdbcdblgjdpmfninkoogcfpnkjmndgje/details) (lido no resumo da busca)
- O Power-Up Card Size dá peso ao cartão e mostra totais por lista, responsável ou etiqueta; Butler, segundo um usuário, não percorre a lista somando um campo (outra thread contesta). — [Atlassian Community, "Project weighting in Trello without powerup"](https://community.atlassian.com/t5/Trello-questions/Project-weighting-in-Trello-without-powerup/qaq-p/2251726); [Atlassian Community, "Calculate the sum of custom number fields in trello"](https://community.atlassian.com/t5/Trello-questions/Calculate-the-sum-of-custom-number-fields-in-trello/qaq-p/953536) (lidos no resumo da busca)

### Inferences
- Nas soluções de terceiros do Trello, o total aparece no cabeçalho da lista (título ou topo), 1 campo por vez; não há rodapé de agregação.

### Gaps
- Não confirmei a ficha atual de cada Power-Up (preço, se ainda é mantido, se respeita filtro do quadro) nem o comportamento do Power-Up "List Limits" (limite por quantidade de cartões); as fontes são de comunidade e podem estar velhas.
- Não li as visões Table do Trello Premium para saber se têm soma por coluna.

## GitHub Projects: "Field sum" por view, no cabeçalho

### Takeaway
O GitHub Projects tem a opção "Field sum" no menu da view: a pessoa marca a contagem de itens e 1 ou mais campos numéricos, e as somas aparecem no topo de cada coluna do quadro e no cabeçalho de cada grupo da tabela e do roadmap. É genérico (qualquer campo número), mas só soma, e fica no cabeçalho.

### Cited Findings
- "You can configure a view to show the sum of one of more number fields, including a count of items in the group or column." — [GitHub Docs, Customizing the board layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout)
- "In a board layout, field sums are displayed at the top of each column." e "In table and roadmap layouts, when you enable grouping by a field, field sums are included in each group's header." — [GitHub Docs, Customizing the board layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout); [GitHub Docs, Customizing the table layout](https://docs.github.com/en/enterprise-server@3.17/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-table-layout)
- Passos: abrir as opções da view ao lado da barra de busca, clicar em "Field sum" e marcar os campos. A doc dá o exemplo de um campo número de horas por item mostrando o total de horas por grupo ou coluna. — [GitHub Docs, Customizing the board layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout); [GitHub Docs, Customizing the table layout](https://docs.github.com/en/enterprise-server@3.17/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-table-layout)
- Lançamento: changelog de 27/set/2022, "Addressing a top user request, you can now display the sum of a numeric field on the group header in both the table and board layouts." — [GitHub Changelog, The new GitHub Issues – September 27th update](https://github.blog/changelog/2022-09-27-the-new-github-issues-september-27th-update/)
- Antes disso, na beta, usuários pediam a soma de campo número e usavam extensão ou bookmarklet que somava "Estimate (hours)" por coluna. — [GitHub Community, "Projects (beta) - Show sum of number field(s)" #5376](https://github.com/community/community/discussions/5376)
- Limite de coluna no quadro: "Column limits are unique to each view in your project"; o limite não impede adicionar cartões; contagem e limite ficam no topo da coluna e são destacados quando a contagem passa do limite. — [GitHub Docs, Customizing the board layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout)
- Os campos de issue de organização (issue fields) podem agrupar colunas do quadro; numa discussão, a soma funcionava para campos do projeto, sem confirmação para issue fields. — [GitHub Docs, About issue fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-issue-fields); [GitHub Community #189141](https://github.com/orgs/community/discussions/189141)

### Inferences
- O GitHub junta contagem e somas no mesmo cabeçalho, como uma lista de marcar; story points são só mais um campo número (não há campo de pontos dedicado), então o total de estimativa é o caso de uso principal de uma ferramenta genérica.
- Como limite de coluna e opções da view são da view, e as views do projeto são compartilhadas quando salvas, a soma tende a ser configuração da view para todos, não preferência pessoal (a doc não diz explicitamente para "Field sum").

### Gaps
- A doc não diz se "Field sum" é gravado na view para todos ou por pessoa, nem se a soma respeita o filtro da view (é o esperado, já que o grupo só tem os itens filtrados, mas não está escrito).
- Só há soma; não há média, mínimo ou máximo documentados.

## Padrão entre as ferramentas: total de estimativa no cabeçalho, agregação genérica no rodapé?

### Takeaway
Sim, com evidência: nas 5 ferramentas, o total de pontos ou de número no quadro fica no cabeçalho da coluna, ao lado ou no lugar da contagem (GitHub, Linear, Jira no sprint do backlog, Power-Ups do Trello, pedido no Asana). O rodapé com escolha de operação aparece só na lista em formato de planilha (Asana). Ferramenta ágil trata pontos como total próprio (campo único, regras como "sem estimativa vale 1"), e ferramenta genérica oferece soma de qualquer campo número.

### Cited Findings
- Cabeçalho, quadro: GitHub ("field sums are displayed at the top of each column") — [GitHub Docs](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout); Linear (contagem ou total de estimativa "beside each group", alternável por clique) — [Linear Docs](https://linear.app/docs/display-options); SumUp e Scrum for Trello no topo ou título da lista — [Atlassian Community](https://community.atlassian.com/forums/Trello-questions/Can-I-have-a-total-in-a-list-using-customised-fields/qaa-p/1006162); pedidos do Jira e do Asana pedem a soma "at the top of each column" ou no título da coluna — [JSWCLOUD-10858](https://jira.atlassian.com/browse/JSWCLOUD-10858), [Asana Forum, 2026](https://forum.asana.com/t/show-point-titles-on-column-titles/1141587).
- Cabeçalho, grupo da tabela: GitHub ("field sums are included in each group's header") — [GitHub Docs](https://docs.github.com/en/enterprise-server@3.17/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-table-layout); Linear (mesmo comportamento na lista) — [Linear Docs](https://linear.app/docs/display-options).
- Cabeçalho do sprint no backlog do Jira: 3 contadores por categoria de status — [Atlassian Support KB, 2025](https://support.atlassian.com/jira/kb/discrepancy-in-the-data-story-points-summary-counter-on-the-top-right-of-the-sprint/).
- Rodapé com operação escolhida: Asana na lista (Sum, média, mín., máx.) — [Asana Help Center](https://help.asana.com/s/article/custom-field-types-and-limitations); no Jira, só por app ("sums up the values at the bottom") — [Marketplace, Sum Up Reports](https://marketplace.atlassian.com/apps/1231321/sum-up-reports-for-jira).
- Quem configura: Jira, administrador do quadro escolhe 1 Estatística de estimativa — [support.atlassian.com](https://support.atlassian.com/jira-software-cloud/docs/configure-estimation-and-tracking/); Linear, cada pessoa alterna, e pode gravar como padrão do workspace — [Linear Docs](https://linear.app/docs/display-options); Linear, o time define estimativa e como conta item sem estimativa — [Linear Docs, Estimates](https://linear.app/docs/estimates); GitHub, por view — [GitHub Docs](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout).
- Filtro: a única fonte explícita é de terceiro no Jira (Adaptavist), que exclui os itens escondidos pelo filtro da soma — [Adaptavist docs](https://docs.adaptavist.com/h4jc/latest/get-started/column-aggregation).

### Inferences
- Para o ENSPACE: o padrão de mercado sustenta manter o total de pontos das tarefas rápidas no cabeçalho da coluna do kanban e do grupo, junto da contagem (como Linear e GitHub), e pôr o totalizador genérico (campo + operação) no rodapé da tabela (como Asana). As 2 coisas convivem nas ferramentas pesquisadas; nenhuma substitui o total de pontos por um totalizador genérico de rodapé.
- O GitHub mostra um caminho intermediário: um totalizador genérico no cabeçalho, que cobre pontos sem campo dedicado, com várias somas lado a lado. Serve de referência se o ENSPACE quiser um único mecanismo no kanban, mas o GitHub só soma (sem média, mín. ou máx.).
- O total de pontos tem regra própria (Linear: item sem estimativa vale 1, configurável; Jira: 1 campo escolhido pelo administrador), que um totalizador genérico de soma não reproduz; isso é argumento para o total de pontos continuar específico.
- Todas as fontes oficiais com o assunto calculam sobre os itens visíveis no grupo; a interação com filtro é implícita, e só um app de terceiro a documenta.

### Gaps
- Nenhuma fonte oficial das 5 ferramentas documenta de forma explícita se o total muda com filtro ou busca.
- Não achei ferramenta ágil, entre as 5, com rodapé de agregação no quadro kanban; ClickUp e monday (fora do escopo desta nota) não foram lidos aqui.
