# Totalizadores em tabelas e kanbans: padrões de UX, queixas de usuários e desenho de back-end

Pesquisa feita em 2026-12-10, só por busca e leitura de páginas públicas (sem navegador, sem conta). Fontes primárias (docs oficiais) têm prioridade; fóruns entram como voz do usuário.

## 1. Convenções de UX em data grids e design systems (rodapé, rótulo, filtro, paginação)

### Takeaway
O padrão dominante é 1 linha de agregação no rodapé da tabela, configurada por coluna (clique na célula do rodapé ou no menu da coluna), calculada sobre as linhas que passam no filtro e não só sobre a página carregada. Com agrupamento, cada grupo ganha o seu subtotal (na linha do grupo ou num rodapé do grupo) e o rodapé geral mostra o total.

### Cited Findings
**MUI X Data Grid (Premium)**
- Funções nativas: `sum`, `avg`, `min`, `max`, `size`, `size(true)`, `size(false)`. `sum` e `avg` só em coluna `number`; `min` e `max` também em `date` e `dateTime`; `size` em todos os tipos — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)
- O usuário liga a agregação pelo menu da coluna, item "Aggregation"; o valor aparece "in a footer row at the bottom of the Grid" — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)
- "By default, aggregation only uses filtered rows"; `aggregationRowsScope="all"` inclui as linhas escondidas pelo filtro — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)
- Com agrupamento, `getAggregationPosition` devolve `"footer"`, `"inline"` ou `null` por grupo; padrão: raiz no rodapé geral e grupos na própria linha do grupo (inline) — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)
- O valor agregado usa o formatador de valor da coluna por padrão; a função pode ter `valueFormatter` próprio; `renderCell` recebe `params.aggregation.hasCellUnit`, que diz se o agregado tem a mesma unidade da coluna (ex.: `size` não tem unidade de moeda) — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)
- O `label` da função aparece no cabeçalho da coluna quando a agregação está ativa — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)
- Linhas fixadas (pinned) ficam fora da agregação do topo por padrão — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)

**AG Grid**
- Funções: `sum`, `min`, `max`, `count`, `avg`, `first`, `last`; `min`/`max` também em datas — [AG Grid Aggregation](https://www.ag-grid.com/javascript-data-grid/aggregation/)
- Linha de total geral: `grandTotalRow` = `'top'`, `'bottom'`, `'pinnedTop'` ou `'pinnedBottom'`; `alwaysShowGrandTotalRow` mantém a linha quando não há linhas; `suppressStickyTotalRow` controla se o total fica fixo (sticky) — [AG Grid Aggregation](https://www.ag-grid.com/javascript-data-grid/aggregation/)
- Subtotal por grupo: `groupTotalRow` = `'top'`, `'bottom'` ou callback; aparece com o grupo expandido; `groupSuppressBlankHeader` repete o valor no cabeçalho e no rodapé do grupo para ele não "pular" ao expandir — [AG Grid Aggregation](https://www.ag-grid.com/javascript-data-grid/aggregation/)
- Filtro: por padrão a agregação considera só as linhas filtradas; `suppressAggFilteredOnly: true` faz ignorar o filtro — [AG Grid Aggregation](https://www.ag-grid.com/javascript-data-grid/aggregation/)
- Rótulo: por padrão o cabeçalho vira `sum(Bank Balance)`; `suppressAggFuncInHeader` mostra só o nome — [AG Grid Aggregation](https://www.ag-grid.com/javascript-data-grid/aggregation/)

**Shopify Polaris (DataTable)**
- `totals` recebe um array com o total de cada coluna numérica, com string vazia nas colunas sem total; por padrão a linha de totais fica no topo, logo abaixo dos cabeçalhos; `showTotalsInFooter` leva a linha para o rodapé; `totalsName` define o rótulo com singular e plural (ex.: "Total net sales") — [Polaris Data table](https://polaris.shopify.com/components/tables/data-table); [PR #2200](https://github.com/Shopify/polaris-react/pull/2200)

**Planilhas (total da seleção)**
- Excel: ao selecionar 2+ células com número, a barra de status mostra Soma, Média e Contagem por padrão; Contagem numérica, Mín e Máx se ligam com clique direito na barra; versões novas do Excel para Windows copiam o valor da barra com 1 clique — [Microsoft Support](https://support.microsoft.com/en-us/excel/view-summary-data-on-the-status-bar); [Microsoft 365 Insider](https://techcommunity.microsoft.com/blog/microsoft365insiderblog/copy-values-quickly-from-the-status-bar-in-excel-for-windows/4213523)
- Google Sheets: ao selecionar um intervalo, o canto inferior direito mostra "Soma: <valor>" e, no clique, média, mín, máx, contagem — [Google Docs Editors Help](https://support.google.com/docs/answer/3093669?hl=en) (o resumo de busca cita conflito sobre o fim do Explore em 2024; o status atual do recurso no Sheets não foi confirmado)

**Ferramentas no-code de banco (rótulos e opções)**
- Baserow (rodapé da Grid): universais Vazio, Preenchido, % vazio, % preenchido, Únicos, Distribuição; número: Soma, Média, Mediana, Mín, Máx, Desvio padrão, Variância; data: Data mais antiga, Data mais recente; booleano: Marcado, Desmarcado, % marcado, % desmarcado — [Baserow Field summaries](https://baserow.io/user-docs/footer-aggregation)
- NocoDB: geral Vazio, Preenchido, Únicos, % vazio, % preenchido, % únicos; número: Soma, Mín, Máx, Média, Mediana, Desvio padrão, Intervalo; data: Data mais antiga, Data mais recente, Intervalo de datas, Intervalo de meses; checkbox; tamanho de anexo. "By default, the summary is disabled for all fields" — [NocoDB Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- Airtable: número, moeda e percentual têm Soma, Média, Histograma, Mín, Máx, Intervalo, Mediana, Desvio padrão; data tem Data mais antiga, mais recente, Intervalo em dias e em meses; campos numéricos começam em Soma e os demais em branco — [Airtable summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)

**Grupo e kanban**
- Airtable: com registros agrupados, a barra mostra 1 resumo por grupo e o total do campo — [Airtable summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- NocoDB: em visão agrupada, cada cabeçalho de grupo mostra o próprio resumo; o rodapé geral mostra o total — [NocoDB Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- Baserow é a exceção: com grupos, o rodapé mostra 1 valor para todo o conjunto filtrado e o cabeçalho do grupo mostra só a contagem; resumo existe só na Grid — [Baserow Field summaries](https://baserow.io/user-docs/footer-aggregation)
- Twenty (CRM aberto): no kanban, cada coluna mostra o agregado no topo, ao lado do nome da etapa; o usuário clica no número, escolhe a agregação e o campo. Opções: Contar todos, Contar vazios, Contar não vazios, Contar únicos, % vazio, % não vazio, Soma, Média, Mín, Máx, Data mais antiga, Data mais recente, Contar verdadeiro, Contar falso. Exemplo da doc: Soma do Valor por etapa do funil — [Twenty Kanban views](https://docs.twenty.com/user-guide/views-pipelines/capabilities/kanban-views.md)
- Notion (fonte de terceiros, não oficial): na tabela o cálculo fica no rodapé; no quadro (board), no topo de cada coluna — [Sarah Brennan, Notion board calculate](https://sarah-brennan-jrzp.squarespace.com/notion/2020/11/10/notion-boardview-calculate-data-grouped-by-select-property)

**Valor vazio**
- NocoDB: sem nenhum valor na visão, Mín, Máx e Média ficam em branco e Soma mostra `0` — [NocoDB Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- monday API: agregação sem dado volta `null`, não `0` — [monday Aggregation API guide](https://developer.monday.com/api-reference/docs/aggregation-api-guide)

### Inferences
- Total no rodapé que segue o filtro é o padrão de mercado; nenhuma fonte mostra total "só da página carregada" como padrão (o único caso é o limite do NocoDB na seleção, item 2).
- No kanban, o lugar convencional do agregado é o topo da coluna (Twenty; Notion por fonte de terceiros), junto da contagem.
- O rótulo deve mostrar a função (AG Grid põe no cabeçalho; MUI usa `label`); com várias funções possíveis, "Soma", "Média" etc. junto do valor evita confundir média com soma.
- O valor herda o formato da coluna (moeda, casas decimais), salvo contagem e percentual, que têm unidade própria (MUI `hasCellUnit`).
- Vazio: Soma = 0 e Média/Mín/Máx = "sem valor" é a convenção do NocoDB; serve de referência para o "sem valor".

### Gaps
- Não achei guia de Carbon, Atlassian ou Material sobre linha de totais; só Polaris trata o tema (com padrão no topo, não no rodapé).
- Nenhuma fonte encontrada mostra a notação "calculado sobre N de M linhas"; as fontes só dizem que o total segue o filtro.
- O guia de agregação do TanStack Table não abriu (404); não confirmei funções e rodapé dele.
- Não achei doc oficial do Notion sobre cálculo no board; o dado vem de blog.

## 2. Total das linhas selecionadas (como a barra de status da planilha)

### Takeaway
Airtable e NocoDB já recalculam o rodapé pela seleção; ClickUp, monday e Baserow não têm e recebem pedido disso. Quem usa planilha espera esse comportamento e sente falta quando migra.

### Cited Findings
- Airtable: ao selecionar um intervalo de linhas ou células, "the summarization will only include cells that are in that selection range" — [Airtable summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- NocoDB: selecionar várias células ou marcar checkboxes de linha limita o rodapé à seleção; clique numa célula só não inicia a seleção; campos fora da seleção ficam com rodapé vazio; em visão agrupada, o cabeçalho de cada grupo com linhas marcadas muda e o rodapé geral soma a seleção de todos os grupos — [NocoDB Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- NocoDB, limite: o total da seleção usa só as linhas carregadas; "If a cell range goes into rows that are not loaded yet, the footer shows the full-table summary" — [NocoDB Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- Baserow: pedido "Adjustable Footer Aggregation Based on Row Selection" (2024-10-01). O autor diz usar isso no Airtable "dozens of times a day" e sente "huge lack of it in Baserow"; a resposta aponta a issue #2681 "Summary (footer aggregations) for selected rows", sem prazo — [Baserow Community](https://community.baserow.io/t/adjustable-footer-aggregation-based-on-row-selection/6202)
- ClickUp: pedido de 2026-07-16 por cálculo rápido das células selecionadas em Table/List, no modelo do Google Sheets (barra flutuante com Soma, Média, Contagem, Mín, Máx para Número, Dinheiro, Estimativa, Sprint Points, Fórmula); o autor diz que a falta leva equipes de volta à planilha e trava a migração; 1 voto — [ClickUp Feedback](https://feedback.clickup.com/feature-requests/p/quick-inline-calculations-on-selected-cells-in-table-list-view-google-sheets-sty)
- monday: existe tópico "Sum selected items/rows" na comunidade (a página deu 404 na leitura; só o título foi visto na busca) — [monday Community](https://community.monday.com/t/sum-selected-items-rows/38465)

### Inferences
- Total da seleção é funcionalidade de 2º nível: os produtos que já têm o rodapé básico recebem esse pedido depois. Para o ENSPACE, cabe numa fase 2, sem bloquear o totalizador da visualização.
- Com paginação no servidor, o total da seleção só é exato se a seleção estiver toda carregada; selecionar "todos os N" pede cálculo no servidor (o NocoDB cai para o total da tabela nesse caso, o que confunde).

### Gaps
- Não confirmei se ClickUp, monday ou Asana têm hoje (dez/2026) total da seleção; só há pedidos.
- Não li o conteúdo do tópico do monday (404).

## 3. Queixas e pedidos nas comunidades (ClickUp, monday, Notion, Airtable, Baserow, NocoDB)

### Takeaway
As queixas se repetem: falta subtotal por grupo em algumas visões, falta total geral somando os grupos, falta total no kanban, total que não respeita filtro de subitem, cálculo indisponível para alguns tipos de campo (fórmula, espelho, lookup), valor do rodapé que não se usa em fórmula, exportação ou API, falta no celular e função básica atrás de plano pago.

### Cited Findings
- ClickUp: o cálculo por grupo funciona na List e não na Table; pedido "Calculation per Groups" (2025-07-22), com pedido fundido de 2026-01-04: a soma no fim da coluna "only shows the total for all tasks"; comentário: "table view is really buggy compared to list view"; 3 votos — [ClickUp Feedback](https://feedback.clickup.com/feature-requests/p/calculation-per-groups)
- ClickUp, segundo o resumo de busca dos pedidos: soma só das tarefas-mãe, sem subtarefas; coluna de fórmula sem cálculo no início (depois entrou no beta do Formulas 3.0); queixa de "paywall" para Soma — [Sum Count of Number Column](https://feedback.clickup.com/feature-requests/p/sum-count-of-number-column); [Paywall para SUM](https://feedback.clickup.com/feature-requests/p/inconsistencia-de-campo-em-table-e-list-views-paywall-para-funcoes-de-calculo-ba); [Formula Column Calculations](https://feedback.clickup.com/feature-requests/p/formula-column-calculations) (não abri cada página; tratar como indício)
- ClickUp: pedido de cálculo de coluna na List do app móvel — [Column calculations mobile list view](https://feedback.clickup.com/new-mobile-app/p/column-calculations-mobile-list-view) (só título visto)
- ClickUp: tarefas excluídas por filtro ficam fora do cálculo da coluna; opções numéricas Soma, Média, Intervalo, Mín, Máx, Mediana (resumo de busca do artigo oficial; a página deu 403 na leitura) — [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-view)
- monday: filtrar o quadro atualiza o cálculo no fim de cada grupo da coluna Números — [monday Numbers column](https://support.monday.com/hc/en-us/articles/115005310565)
- monday: o total por grupo existe, mas o total geral de todos os grupos pede o "Board Footer" do monday Labs — [Show a Total of All Group Totals](https://community.monday.com/t/show-a-total-of-all-group-totals/105505) (página 404 na leitura; dado do resumo de busca)
- monday: ao filtrar por data do subitem, o total de subitens mostrado no item-pai não reflete o filtro — [Filtered subitems](https://community.monday.com/t/when-using-filters-to-filter-subitems-the-sum-of-the-non-filtered-subitems-shoul-be-replected-in-the-item/107990); [Subitem Totals when Filtering](https://community.monday.com/t/subitem-totals-when-filtering-by-subitem-not-working/52483)
- monday: coluna espelhada (mirror) de número não tem soma no rodapé; contorno é uma coluna Fórmula igual ao espelho — [Mirror Column Summary](https://community.monday.com/t/mirror-column-summary-sum-for-mirrored-number-column/1992)
- monday: pedido de rodapé com totais na tabela do dashboard — [Dashboard Table View Foot Summary](https://community.monday.com/t/dashboard-table-view-foot-summary-of-the-boards/63692) (só título)
- Airtable: pedido "Aggregates by stack in kanban" na comunidade de ideias (a página não carregou o conteúdo) — [Airtable Community](https://community.airtable.com/t5/product-ideas/aggregates-by-stack-in-kanban/idi-p/65061)
- Airtable: valor da barra de resumo não entra em fórmula nem automação ("Summary values are a type of metadata not currently accessible by record-level formulas"); no celular, só "some basic functionality" — [Airtable summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- Baserow: resumo não entra em fórmula nem exportação ("Field summaries don't export with data"); campo lookup não tem resumo — [Baserow Field summaries](https://baserow.io/user-docs/footer-aggregation); [Baserow Community, formulas](https://community.baserow.io/t/can-value-of-footer-aggregation-be-used-in-formulas/4478)
- NocoDB: resumo por grupo (GroupBy) só na versão Cloud/Enterprise, segundo post da comunidade, possivelmente antigo — [NocoDB Community](https://community.nocodb.com/t/summary-stats-not-showing-on-the-group-view/1458)
- Airtable: o valor do rodapé não sai pela API; o contorno é um campo rollup — [Airtable Community](https://community.airtable.com/t5/development-apis/retrieving-calculated-sums-of-table-columns/m-p/204943)

### Inferences
- Os 3 cenários que o ENSPACE vai cobrir (tabela, grupo e coluna de kanban) são exatamente os que geram pedido quando faltam; entregar os 3 juntos evita a queixa "funciona numa visão e não na outra" (ClickUp List × Table).
- Campo calculado (fórmula, espelho, lookup) sem totalizador é queixa recorrente: vale decidir cedo quais tipos de campo do ENSPACE entram.
- Filtro sobre subitem ou tarefa filha gera inconsistência no monday; vale deixar explícito o que o total considera quando o filtro é sobre dado relacionado.
- Na amostra lida, ninguém reclama de total "só da página carregada" nem de total "que vaza registro sem permissão"; os produtos parecem calcular sobre o conjunto filtrado inteiro.

### Gaps
- Não achei queixas específicas sobre moeda no rodapé em ClickUp, monday, Notion ou Airtable.
- Não achei queixa sobre totais "não compartilhados com a equipe"; as fontes mostram que a configuração é por visão (item 4).
- Asana: não pesquisado (orçamento de chamadas); sem dado.
- A contagem de votos dos pedidos lidos é baixa (ClickUp: 1 e 3 votos), então não mede demanda.

## 4. Quem configura e onde a configuração mora (visão compartilhada)

### Takeaway
Em todos os produtos lidos, a configuração do totalizador é da visão (view): cada visão tem a sua, e quem pode editar a visão pode mudar o totalizador. Visões públicas ou travadas mostram o resumo sem deixar salvar mudança.

### Cited Findings
- Baserow: "field summaries are view-specific"; numa Grid pública, aparecem só os resumos configurados, "there are no default summaries" — [Baserow Field summaries](https://baserow.io/user-docs/footer-aggregation)
- NocoDB: "Summary configurations are grid view specific"; quem vê uma grid compartilhada publicamente pode trocar o resumo, mas "NocoDB does not save these changes" e tudo volta ao recarregar — [NocoDB Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- Airtable: Owner/Creator criam, mudam, travam e destravam visões; Editor cria e muda, mas não trava; Commenter só mexe nas visões pessoais dele (a doc não diz em detalhe se o resumo é por visão) — [Airtable summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- MUI: o usuário final liga a agregação pelo menu da coluna; o dev pode restringir as funções por coluna (`availableAggregationFunctions`) — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)

### Inferences
- Para o ENSPACE (visualização compartilhada por grupo de visibilidade), o análogo direto é: o totalizador é atributo da visualização; quem edita a visualização edita o totalizador; quem só vê pode, no máximo, trocar a função na sessão sem salvar (modelo NocoDB).

### Gaps
- Nenhuma fonte trata o caso de "preferência pessoal de totalizador por cima da visão compartilhada".

## 5. Back-end: cálculo com paginação, filtros, permissões e kanban agrupado

### Takeaway
Quem pagina no servidor calcula o total no servidor, numa chamada separada ou junto da página, sobre o mesmo filtro da lista. Exemplos: endpoint de agregações da visão (Baserow, NocoDB), `aggregateRow` na resposta (MUI), query `aggregate` com `group_by` (monday). Agregar no banco custa muito menos que trazer os itens.

### Cited Findings
- Baserow: rota pública `/api/database/views/grid/{slug}/public/aggregations/` devolve os valores dos resumos definidos na visão; com filtro na visão, o cálculo usa só as linhas filtradas, e a rota aceita parâmetros de filtro (dado do espelho do OpenAPI 2.2.2; não confirmei a variante autenticada) — [apis.io Baserow grid view API](https://apis.io/apis/baserow/baserow-database-table-grid-view-api/)
- NocoDB: rota de agregação de visão compartilhada `GET /api/v2/public/shared-view/{sharedViewUuid}/aggregate`, com variante em lote e filtros (fonte de terceiros) — [withone.ai NocoDB](https://www.withone.ai/knowledge/nocodb/conn_mod_def%3A%3AGLTrjesZL6g%3A%3AUenpMEQYSLKMrG20_SEVdA)
- MUI X, agregação no servidor: a chamada `getRows()` recebe o `aggregationModel` e o servidor devolve `aggregateRow` com os valores do rodapé; para grupos, o valor de cada linha-pai sai por `getAggregatedValue(row, field)`; as funções no front não têm `apply()` porque "the computation is done on the server" — [MUI X Server-side aggregation](https://mui.com/x/react-data-grid/server-side-data/aggregation/)
- AG Grid lista o `ServerSideRowModelModule` como suporte de `aggFunc`, `groupTotalRow`, `grandTotalRow` e `suppressAggFilteredOnly` — [AG Grid Aggregation](https://www.ag-grid.com/javascript-data-grid/aggregation/)
- monday `aggregate`: calcula "summary statistics across a monday.com board in a single API call"; funções `COUNT_ITEMS`, `COUNT_SUBITEMS`, `SUM`, `AVERAGE`, `MEDIAN`, `MIN`, `MAX`, `COUNT` (não nulos), `COUNT_DISTINCT`; `group_by` dá 1 resultado por grupo (com `limit` de grupos e de valores únicos); o filtro usa a mesma sintaxe do `items_page` e vale antes do agrupamento — [monday Aggregation API guide](https://developer.monday.com/api-reference/docs/aggregation-api-guide)
- monday, custo medido: aggregate com 3 funções = 110 pontos de complexidade, contra ~16.560 para varrer os itens de um quadro de 1.368 itens — [monday Aggregation API guide](https://developer.monday.com/api-reference/docs/aggregation-api-guide)
- monday: valor de grupo vem cru (status em código hex, data em epoch ms), e o cliente traduz para o rótulo — [monday Aggregation API guide](https://developer.monday.com/api-reference/docs/aggregation-api-guide)
- Teradata: com segurança por linha, SUM, COUNT, MAX, MIN e AVG usam só as linhas que o usuário pode acessar — [Teradata, Aggregates and Row Level Security Tables](https://docs.teradata.com/r/Enterprise_IntelliFlex_VMware/SQL-Functions-Expressions-and-Predicates/Aggregate-Functions/Aggregates-and-Row-Level-Security-Tables)
- Ataque de inferência: somas sobre conjuntos sobrepostos podem ser subtraídas para isolar o valor de 1 registro; impor tamanho mínimo de grupo não basta — [InventiveHQ, inference & aggregation attacks](https://inventivehq.com/blog/database-inference-aggregation-attacks-guide)
- Canal lateral: quando o controle de acesso é caro, o tempo da consulta pode revelar quantas linhas foram escondidas — [NSF PAR, timing attacks](https://par.nsf.gov//servlets/purl/10529045)

### Inferences
- Para o ENSPACE (lista paginada e kanban com paginação por coluna), o total da tabela e o de cada coluna do kanban precisam vir do servidor, sobre o filtro inteiro da visualização, e não da soma das páginas carregadas. Isso pede 1 rota de agregação (ou um bloco `aggregates` na resposta da 1ª página) que receba o mesmo filtro, busca e escopo de permissão da lista.
- No kanban, o desenho natural é 1 chamada com `group_by` na coluna do kanban devolvendo o agregado de todas as colunas (modelo monday), em vez de N chamadas por coluna.
- Permissão: o total deve passar pelo mesmo filtro de visibilidade por linha que a lista usa (modelo Teradata). Se houver permissão por campo, um campo oculto para o usuário não deve ter totalizador para ele, mesmo que a visualização o configure (inferência; nenhuma fonte de produto de gestão trata isso).
- A paginação não muda o total: total = conjunto filtrado; a página só muda o que se vê.
- Cache: nenhuma fonte descreve cache de agregados; como o total depende de filtro e de permissão do usuário, a chave de cache teria de incluir os dois.

### Gaps
- Não achei documentação do back-end do Twenty (GraphQL aggregate) nem issues de desempenho; a busca não trouxe o repositório.
- O MR do Baserow sobre agregações deu 404; não confirmei cache, atualização em tempo real nem checagem de permissão no back-end dele.
- A doc do monday não diz se o `aggregate` respeita as permissões do usuário.
- Não achei medição pública de custo de agregado em base grande para produtos de gestão de trabalho, além da conta de complexidade do monday.

## 6. Acessibilidade do totalizador

### Takeaway
O padrão citado é `<tfoot>` depois do `<tbody>`, com a célula de rótulo em `<th scope="row">` ("Total") e os valores em `<td>`. `tfoot` sozinho não garante leitura certa, e leitores de tela anunciam o cabeçalho de linha de forma inconsistente, então é preciso testar.

### Cited Findings
- O exemplo da MDN põe "Totals" num `th scope="row"` dentro do `tfoot`, seguido do total em `td`; `tfoot` tem papel implícito `rowgroup` — [MDN tfoot](https://developer.mozilla.org/docs/Web/HTML/Element/tfoot)
- `tfoot` vai depois do `tbody` — [MDN Table accessibility](https://developer.mozilla.org/docs/Learn_web_development/Core/Structuring_content/Table_accessibility)
- `thead`, `tfoot` e `tbody` servem a estilo e não tornam a tabela mais acessível sozinhos — [UK Home Office Design System](https://design.homeoffice.gov.uk/accessibility/page-structure/tables)
- Adrian Roselli testou `tfoot` com `aria-labelledby` apontando para o cabeçalho "Total" e relata que JAWS e VoiceOver anunciam cabeçalhos de linha de forma inconsistente — [Adrian Roselli, Accessible Cart Tables](https://adrianroselli.com/2022/01/accessible-cart-tables.html)
- Célula vazia na área de totais pode precisar de texto só para leitor de tela, porque vazia não dá contexto — [WSU Digital Accessibility](https://wsu.edu/digital-accessibility/core-concepts/tables/tables-and-accessibility/)
- Dar à tabela legenda única ou `aria-labelledby` para o título anterior — [Mass.gov](https://www.mass.gov/info-details/creating-html-tables-for-websites-and-applications)

### Inferences
- A célula do totalizador deve ter nome acessível completo ("Soma de Valor: R$ 12.300,00"), não só o número, porque o rótulo visual ("Soma") e o cabeçalho da coluna ficam longe.
- Na coluna sem totalizador, a célula do rodapé fica vazia; se for focável, precisa de texto como "sem totalizador".
- No kanban não há `tfoot`; o agregado no topo da coluna deve fazer parte do nome do grupo ou ter rótulo próprio.
- Total que muda com filtro pode usar região `aria-live="polite"` (inferência; nenhuma fonte lida trata isso).

### Gaps
- MUI e AG Grid não trazem nota de acessibilidade na página de agregação.
- Não achei guia de grid com `role="grid"` específico para a linha de agregados.

## 7. Armadilhas: moeda, percentual, vazio, arredondamento, datas e únicos

### Takeaway
Média que ignora vazio (em vez de contar como zero) é a regra do Airtable; somar moedas diferentes é tratado como total sem sentido e se resolve com subtotal por moeda, conversão para moeda base ou escondendo o total; datas usam mais antiga, mais recente e intervalo, nunca soma.

### Cited Findings
- Airtable: a Média divide pela quantidade de células preenchidas, não pelo total de registros; vazio fica fora de Média, Mediana e Desvio padrão; `0` entra e puxa o resultado, então quem quer contar como zero precisa gravar 0 — [Airtable summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- MUI: o exemplo nativo de `min` descarta `null` antes de calcular; função customizada devolve `null` sem valores — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)
- NocoDB: sem valor, Mín/Máx/Média em branco e Soma = `0` — [NocoDB Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- MUI: `avg` é "non-rounded average"; o arredondamento sai do formatador da coluna — [MUI X Aggregation](https://mui.com/x/react-data-grid/aggregation/)
- Moeda: Gainsight trata como limitação conhecida a soma de campo multimoeda, para evitar total sem sentido — [Gainsight Community](https://communities.gainsight.com/customer-success-cs-15/report-builder-column-calculation-doesn-t-appear-to-support-currency-6944)
- Moeda, contornos citados em fóruns: 1 subtotal por moeda (colunas auxiliares ocultas) — [Infragistics forum](https://es.infragistics.com/community/forums/f/ultimate-ui-for-windows-forms/105367/custom-summary-rows); tabela cruzada por moeda no rodapé do relatório — [SAP Community](https://answers.sap.com/questions/6780154/counter-issue.html); suprimir o total quando o grupo mistura moedas — [SAP Community](https://answers.sap.com/questions/12043712/index.html); converter para 1 moeda no back-end antes de somar — [Infragistics Angular forum](https://es.infragistics.com/community/forums/f/ignite-ui-for-angular/123724/igx-data-grid---summaries---how-to-display-sum-for-a-column-using-the-response-from-backend-request-instead-of-igxnumbersummaryoperand); Workfront tem relato de "currency mismatch" em agregado de relatório — [Adobe Experience League](https://experienceleaguecommunities.adobe.com/adobe-workfront-general-23/report-aggregate-currency-mismatch-126943) (contornos vistos só no resumo de busca)
- Datas: Mais antiga, Mais recente e Intervalo (em dias e meses) aparecem em Airtable, NocoDB e Baserow; MUI e AG Grid aceitam `min`/`max` em data — [Airtable](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views); [NocoDB](https://nocodb.com/docs/product-docs/fields/field-summary-footer); [Baserow](https://baserow.io/user-docs/footer-aggregation); [AG Grid](https://www.ag-grid.com/javascript-data-grid/aggregation/)
- Únicos: Baserow não dá Únicos nem Distribuição para link entre tabelas, seleção múltipla e arquivo; Duration não tem Média, Mediana, Variância nem Desvio — [Baserow Field summaries](https://baserow.io/user-docs/footer-aggregation)
- Percentual: Airtable oferece Soma e Média também para campo percentual (a lista numérica inclui percentual) — [Airtable summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- Checkbox: Notion (fonte de terceiros) não conta caixa desmarcada como vazia — [Sarah Brennan, Notion](https://sarah-brennan-jrzp.squarespace.com/notion/2020/11/10/notion-boardview-calculate-data-grouped-by-select-property)

### Inferences
- Para o ENSPACE, a regra mais defensável é: Média, Mín, Máx e Mediana ignoram vazio; Soma de conjunto sem valor = 0; Média/Mín/Máx sem valor = "sem valor"; o rótulo pode deixar claro o N usado ("Média de 12 preenchidos").
- Somar percentual raramente faz sentido (5% + 10% não é 15% de algo); oferecer Média, Mín e Máx para percentual e esconder Soma evita erro.
- Campo moeda com moeda fixa por campo pode somar direto; se o valor guardar a moeda por item, a soma precisa agrupar por moeda ou sumir quando houver mais de 1.
- Arredondamento: calcular sem arredondar no back-end e formatar na exibição, com as casas do campo (modelo MUI).

### Gaps
- Não achei como ClickUp, monday ou Notion tratam moeda mista no rodapé.
- Não achei fonte sobre "contar únicos" em campo de seleção múltipla (conta valores ou combinações).
