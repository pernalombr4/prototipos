# Totalizadores em tabelas e kanbans: Twenty, Attio, HubSpot e Smartsheet

Pesquisa feita em 2026-12-10, só por busca na web, leitura de páginas públicas e leitura do código público do Twenty pelo `gh` (branch `main` do `twentyhq/twenty` nessa data). Nenhuma conta criada, nenhum navegador usado. O que vem de fórum ou de trecho de busca está marcado como tal.

## 1. Onde o total aparece (tabela e kanban)

### Takeaway
Na tabela, Twenty e Attio põem o totalizador no rodapé da coluna; HubSpot o põe fora da grade, num cartão de métricas acima da visão; Smartsheet o põe em "Sheet summary" ou no relatório. No kanban, o padrão é o número no topo da coluna (Twenty, HubSpot clássico) ou no pé da raia (Attio, HubSpot novo, que deixa escolher o lugar).

### Cited Findings
**Twenty, tabela**
- O rodapé de agregação é uma linha fixa (`position: sticky; bottom: 0`) com 1 célula por coluna visível, o componente `RecordTableAggregateFooter`; no celular o rodapé não é renderizado (`if (isMobile) return null`) — [código RecordTableAggregateFooter.tsx](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-table/record-table-footer/components/RecordTableAggregateFooter.tsx)
- A célula vazia só aparece ao passar o mouse: mostra o texto "Calculate" e uma seta para baixo; com cálculo escolhido, mostra o rótulo curto e o valor alinhados à direita (ex.: rótulo "Sum" + valor). A primeira coluna mostra o valor mesmo sem hover quando a tabela não está agrupada — [código RecordTableColumnAggregateFooterValueCell.tsx](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-table/record-table-footer/components/RecordTableColumnAggregateFooterValueCell.tsx); [código RecordTableColumnAggregateFooterValue.tsx](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-table/record-table-footer/components/RecordTableColumnAggregateFooterValue.tsx)
- O rodapé recebe `currentRecordGroupId`: numa tabela agrupada, cada grupo tem o próprio rodapé (subtotal do grupo) — [código RecordTableAggregateFooter.tsx](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-table/record-table-footer/components/RecordTableAggregateFooter.tsx)

**Twenty, kanban**
- "Each column in a Kanban view can display aggregated values at the top": o número fica ao lado do nome da etapa, no cabeçalho da coluna — [Twenty docs, Kanban views](https://docs.twenty.com/user-guide/views-pipelines/capabilities/kanban-views.md) (página sem data)

**Attio, tabela**
- Os cálculos ficam "at the bottom of each column"; o usuário clica em "+ Add calculation" no pé da coluna — [Attio Help, Create and manage table views](https://attio.com/help/reference/managing-your-data/views/create-and-manage-table-views.md)

**Attio, kanban**
- O cálculo fica no pé de cada etapa: "Scroll to the very bottom of a kanban stage and click + Add calculation". Coluna recolhida mostra só cor, nome e contagem de registros — [Attio Help, Create and manage kanban views](https://attio.com/help/reference/managing-your-data/views/create-and-manage-kanban-views.md)

**HubSpot, tabela**
- A tabela de negócios não tem linha de total. O equivalente é o cartão de métricas da visão ("Show metrics"), acima da lista, com até 6 métricas: Total deal amount, Weighted deal amount, Open deal amount, Closed deal amount, New deal amount e Average deal age, cada uma com uma média por negócio — [HubSpot KB, Review data metrics on deal views](https://knowledge.hubspot.com/records/review-data-insights-on-deal-views) (atualizado em 2026-09-23)
- Pedido antigo de "column totals in deal view" na comunidade indica que a soma por coluna na tabela não é nativa — [HubSpot Community, Column totals in deal view](https://community.hubspot.com/t/column-totals-in-deal-view/47845)

**HubSpot, quadro (board)**
- Clássico: cada etapa mostra "Total" e "Weighted" amount; fóruns antigos põem no pé da coluna, guia mais recente da comunidade põe no topo — [HubSpot Ideas](https://community.hubspot.com/t5/HubSpot-Ideas/Option-to-include-weighted-amount-at-the-bottom-of-deal-stage/idi-p/495788) (fontes divergem quanto à posição; não confirmei na KB oficial)
- Novo (beta "CRM Views: Auto-Save & Collaborative Sharing"): "Lane summary (BETA)" com dropdown "Summary location" (ex.: bottom of lane) — [HubSpot KB, Customize the redesigned board view](https://knowledge.hubspot.com/object-settings/customize-the-redesigned-board-view) (atualizado em 2026-10-02)

**Smartsheet**
- Grade: ao selecionar células de uma coluna, aparece um SUM num pop-up no pé da planilha; ele não é editável nem fica salvo como linha de total — [Smartsheet Community, Accessing data in column summary at bottom of sheet](https://community.smartsheet.com/discussion/112076/accessing-data-in-column-summary-at-bottom-of-sheet)
- Total persistente na planilha sai de campos de "Sheet summary" (fórmulas) ou de linha-pai de hierarquia — [Smartsheet Help, Sheet summary](https://help.smartsheet.com/learning-track/level-3-solutions/sheet-summary)
- Em relatório (Report Builder), o total fica por coluna e por grupo — [Smartsheet Help, Summarize content with report builder](https://help.smartsheet.com/articles/2482083-summarize-content-to-extract-key-information-with-report-builder)
- A documentação oficial do Card view não traz total nem contagem por raia — [Smartsheet Help, Use card view](https://help.smartsheet.com/articles/2302238-using-card-view-to-visualize-your-project)

### Inferences
- Rodapé fixo na tabela e número no cabeçalho do kanban são o padrão mais repetido; o pé da raia (Attio, HubSpot novo) aparece quando o produto quer mais de 1 métrica por raia.
- Mostrar "Calculate" só no hover (Twenty) evita poluir a linha de rodapé quando nenhuma coluna tem cálculo.

### Gaps
- Não encontrei print oficial do Attio com o cálculo no pé da raia do kanban; a informação vem só do texto da ajuda.
- A posição atual (topo ou pé) do total clássico do HubSpot no quadro não foi confirmada na KB.

## 2. Cálculos disponíveis por tipo de campo

### Takeaway
O Twenty tem a lista mais completa e documentada no código: 6 contagens para qualquer campo, soma, média, mínimo e máximo para número e moeda, mínimo, máximo e média para avaliação, data mais antiga e mais recente para data, contagem de verdadeiro e falso para booleano, e só contagem para relação. Attio separa em "numérico" (vários cálculos) e "não numérico" (vazio ou preenchido). Smartsheet (relatório) separa em texto/número e data.

### Cited Findings
**Twenty**
- Operações do enum `AggregateOperations`: MIN, MAX, AVG, SUM, COUNT, COUNT_UNIQUE_VALUES, COUNT_EMPTY, COUNT_NOT_EMPTY, COUNT_TRUE, COUNT_FALSE, PERCENTAGE_EMPTY, PERCENTAGE_NOT_EMPTY; o front acrescenta EARLIEST e LATEST para data — [código twenty-shared AggregateOperations.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-shared/src/types/AggregateOperations.ts); [código getAggregateOperationLabel.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-board/record-board-column/utils/getAggregateOperationLabel.ts)
- Todo campo, exceto relação, tem: Count all, Count empty, Count not empty, Count unique values, Percent empty, Percent not empty — [código getAvailableAggregateOperationsForFieldMetadataType.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-table/record-table-footer/utils/getAvailableAggregateOperationsForFieldMetadataType.ts)
- Relação (RELATION, MORPH_RELATION): só Count — mesmo arquivo acima
- Por tipo, além das contagens: MIN, MAX e AVG para NUMBER, CURRENCY e RATING; SUM só para NUMBER e CURRENCY; COUNT_TRUE e COUNT_FALSE só para BOOLEAN; EARLIEST e LATEST para DATE e DATE_TIME — [código FieldTypesAvailableForNonStandardAggregateOperation.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-table/constants/FieldTypesAvailableForNonStandardAggregateOperation.ts)
- Texto, seleção, seleção múltipla e pessoa ficam só com as 6 contagens: nenhuma operação extra é declarada para esses tipos — mesmo arquivo acima
- Rótulos completos no menu: "Count all", "Count empty", "Count not empty", "Count unique values", "Percent empty", "Percent not empty", "Sum", "Average", "Min", "Max", "Earliest date", "Latest date", "Count true", "Count false". Rótulos curtos no cabeçalho do kanban: "All", "Empty", "Not empty", "Unique", "Sum", "Average", "Min", "Max", "Earliest", "Latest", "True", "False" — [código getAggregateOperationShortLabel.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-board/record-board-column/utils/getAggregateOperationShortLabel.ts)
- A doc do kanban lista as mesmas operações — [Twenty docs, Kanban views](https://docs.twenty.com/user-guide/views-pipelines/capabilities/kanban-views.md)

**Attio**
- Numérico: "a variety of instant calculations on numeric values" (a ajuda não lista; o texto alternativo da imagem cita count e sum). Não numérico: "empty/filled". Número com formato percentual mantém o formato "including in calculations at the bottom of the column" — [Attio Help, table views](https://attio.com/help/reference/managing-your-data/views/create-and-manage-table-views.md)
- O mesmo vale no kanban — [Attio Help, kanban views](https://attio.com/help/reference/managing-your-data/views/create-and-manage-kanban-views.md)

**HubSpot**
- Quadro clássico: só Total (soma de Amount) e Weighted (Amount × probabilidade da etapa); a soma não troca de propriedade (ex.: MRR) — [HubSpot Community, Displaying MRR in total deal board](https://community.hubspot.com/t5/Tips-Tricks-Best-Practices/Displaying-MRR-in-total-deal-board/m-p/457925) (fórum)
- Lane summary (beta): "Add metric" aceita métrica padrão ou personalizada, até 3 por raia; a KB não lista as métricas — [HubSpot KB, Customize the redesigned board view](https://knowledge.hubspot.com/object-settings/customize-the-redesigned-board-view)
- Cartão de métricas da visão de negócios: soma e média por negócio de valores de moeda, e idade média em dias — [HubSpot KB, Review data metrics on deal views](https://knowledge.hubspot.com/records/review-data-insights-on-deal-views)

**Smartsheet**
- Report Builder: colunas texto/número com Sum, Count, Average, Min, Max; colunas de data com First, Last, Count — [Smartsheet Help, report builder](https://help.smartsheet.com/articles/2482083-summarize-content-to-extract-key-information-with-report-builder)

### Inferences
- Para o ENSPACE, o mapa do Twenty serve quase direto: número e moeda (soma, média, mínimo, máximo), data (mais antiga, mais recente), checkbox (verdadeiros, falsos) e as 6 contagens para texto, seleção e usuário.
- Mediana e desvio padrão não aparecem em nenhum dos 4 produtos pesquisados.

### Gaps
- A lista exata de cálculos numéricos do Attio (se há mediana, intervalo, média) não está na ajuda pública.
- As métricas disponíveis no "Add metric" do HubSpot não estão na KB.

## 3. Como se configura (cliques), escopo e padrão

### Takeaway
No Twenty e no Attio o cálculo se escolhe na própria célula do rodapé, coluna a coluna, e fica salvo na visualização. No HubSpot, o total clássico do quadro já vem ligado e não se desliga; o novo resumo de raia e o cartão de métricas se configuram num painel da visão.

### Cited Findings
**Twenty, tabela**
1. Passar o mouse no rodapé da coluna: aparece "Calculate" com seta.
2. Clicar: abre o menu com os submenus "Count", "Percent" (se o campo aceitar), "Date" (só campo de data), "More options" (soma, média, mínimo, máximo) e a opção "None", que tira o cálculo.
— [código RecordTableColumnAggregateFooterMenuContent.tsx](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-table/record-table-footer/components/RecordTableColumnAggregateFooterMenuContent.tsx)
- A escolha grava no campo da visão (`updateViewFieldAggregateOperation`): 1 cálculo por coluna por visualização, o mesmo para quem usa a visão — mesmo arquivo acima
- O submenu "Count" reúne Count all, Count empty, Count not empty, Count unique values, Count true, Count false — [código CountAggregateOperationOptions.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-table/record-table-footer/constants/CountAggregateOperationOptions.ts)

**Twenty, kanban**
1. Clicar no número ao lado do nome da etapa, no topo da coluna.
2. Escolher o tipo de agregação.
3. Escolher o campo (ex.: Sum de Amount para o valor total por etapa).
— [Twenty docs, Kanban views](https://docs.twenty.com/user-guide/views-pipelines/capabilities/kanban-views.md)
- O padrão é "Count all", o número que já aparece ao lado da etapa — mesma página

**Attio**
- Tabela e kanban: clicar em "+ Add calculation" no pé da coluna ou da etapa e escolher a opção — [Attio Help, table views](https://attio.com/help/reference/managing-your-data/views/create-and-manage-table-views.md); [Attio Help, kanban views](https://attio.com/help/reference/managing-your-data/views/create-and-manage-kanban-views.md)

**HubSpot, lane summary (beta)**
1. Abrir uma aba de visão salva em board e escolher o pipeline.
2. Ícone de configuração da visão > "Board settings".
3. Seção "Lane summary (BETA)": ligar "Show lane summaries".
4. "Add metric": até 3 métricas, reordenáveis por arrastar.
5. "Summary location": lugar do resumo (ex.: bottom of lane).
6. "Abbreviate currency": mostra $2K em vez do valor com decimais.
7. "Save".
— [HubSpot KB, Customize the redesigned board view](https://knowledge.hubspot.com/object-settings/customize-the-redesigned-board-view) (2026-10-02)

**HubSpot, cartão de métricas (tabela e quadro de negócios)**
1. CRM > Deals; abrir pipeline e visão.
2. Ícone de configuração (canto superior direito) > View settings.
3. Em Data, "Show metrics" (ou "Hide metrics").
4. Em visão personalizada, o dono da visão ou o Super Admin edita: até 6 métricas, "Apply".
- Requer Sales Hub Starter, Professional ou Enterprise e permissão de Reports Access.
— [HubSpot KB, Review data metrics on deal views](https://knowledge.hubspot.com/records/review-data-insights-on-deal-views) (2026-09-23)

**HubSpot, total clássico**
- Não há opção oficial para esconder Total e Weighted da etapa; usuários pedem isso no Ideas — [HubSpot Ideas](https://community.hubspot.com/t5/HubSpot-Ideas/Option-to-include-weighted-amount-at-the-bottom-of-deal-stage/idc-p/639211/highlight/true) (fórum)
- As opções do quadro (cartões, propriedades) se salvam para o próprio usuário ou "for all users" em Board options — [trecho de busca da HubSpot KB, Customize the updated board cards](https://knowledge.hubspot.com/records/customize-the-updated-board-cards)

**Smartsheet**
- Sheet summary: campo com fórmula (ex.: `=SUM([Valor]:[Valor])`); para somar por raia, fórmula `SUMIF` numa linha de resumo — [Smartsheet Community, Card view summary rows totals](https://community.smartsheet.com/en/discussion/21371/card-view-summary-rows-totals) (fórum)
- Card view: "View by" escolhe a coluna que vira raia, e a escolha vale só para quem mudou — [Smartsheet Help, Use card view](https://help.smartsheet.com/articles/2302238-using-card-view-to-visualize-your-project)

### Inferences
- O modelo "cálculo guardado na visualização" (Twenty, Attio) casa com o ENSPACE, em que o totalizador nasce dentro da visualização criada pelo usuário.
- O HubSpot separa o total fixo e sempre ligado (Total e Weighted) das métricas configuráveis (beta); o fórum mostra frustração com o total fixo.

### Gaps
- Não achei se o cálculo do Attio é por visão ou por usuário.
- Não achei quem edita o lane summary do HubSpot (dono da visão ou todos).

## 4. Kanban: agregado escolhido e cálculo por raia

### Takeaway
No Twenty o kanban tem 1 cálculo por quadro: a mesma operação e o mesmo campo valem para todas as colunas, e cada coluna mostra o seu valor. No Attio o cálculo é posto no pé de uma etapa. O HubSpot novo aceita até 3 métricas por raia, iguais em todas.

### Cited Findings
- No Twenty, a visão guarda 2 propriedades, `kanbanAggregateOperation` e `kanbanAggregateOperationFieldMetadataId` (operação e campo), gravadas pelo hook `useUpdateViewAggregate`; não há propriedade por coluna — [código useUpdateViewAggregate.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/views/hooks/useUpdateViewAggregate.ts)
- O cabeçalho da coluna mostra rótulo curto + valor (ex.: "Sum" do campo Amount) — [Twenty docs, Kanban views](https://docs.twenty.com/user-guide/views-pipelines/capabilities/kanban-views.md); [código getAggregateOperationShortLabel.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-board/record-board-column/utils/getAggregateOperationShortLabel.ts)
- HubSpot lane summary: até 3 métricas, configuradas para o quadro inteiro, com lugar escolhido — [HubSpot KB, Customize the redesigned board view](https://knowledge.hubspot.com/object-settings/customize-the-redesigned-board-view)
- HubSpot clássico: Weighted usa a probabilidade fixa da etapa, não a probabilidade de cada negócio (relato de usuário) — [HubSpot Ideas](https://community.hubspot.com/t5/HubSpot-Ideas/Option-to-include-weighted-amount-at-the-bottom-of-deal-stage/idi-p/495788) (fórum)
- Smartsheet card view: sem total por raia; limite de 64 raias; card view é descontinuado em setembro de 2026 e trocado por board view — [Smartsheet Help, Use card view](https://help.smartsheet.com/articles/2302238-using-card-view-to-visualize-your-project)

### Inferences
- Nenhuma fonte mostra cálculo diferente por raia. O padrão é 1 configuração por quadro.
- O Attio pode permitir cálculo por etapa, já que o botão fica no pé de cada etapa, mas a ajuda não diz se ele se replica nas outras.

### Gaps
- O comportamento do Attio ao adicionar cálculo numa etapa (vale para todas?) não está documentado.
- Os totais do novo board view do Smartsheet (substituto do card view) não foram encontrados.

## 5. Filtros, busca, paginação, permissões, servidor e bugs

### Takeaway
No Twenty o cálculo roda no servidor (GraphQL) sobre o conjunto filtrado, não sobre a página carregada. O HubSpot recalcula com os filtros. O Smartsheet é o contraexemplo: o SUM do pé da planilha não respeitou o filtro no relato de usuário. Os bugs do Twenty mostram os pontos frágeis: colunas ocultas do kanban, permissão de campo e consultas duplicadas.

### Cited Findings
- O Twenty gera, por campo, campos de agregação na API GraphQL (`sumAmount`, `avgX`, `countEmptyX`, `percentageEmptyX`, `minX`, `maxX` etc.) e `totalCount`; o cálculo roda no servidor — [código get-available-aggregations-from-object-fields.util.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-server/src/engine/api/graphql/workspace-schema-builder/utils/get-available-aggregations-from-object-fields.util.ts)
- Issue #11067 (aberta em 2025-03-20, fechada em 2025-03-21): no kanban e na tabela agrupada, o total "does adapt with filters", mas não descontava as colunas de grupo ocultas. Fechada no dia seguinte, sem comentário que descreva a correção — [GitHub twentyhq/twenty #11067](https://github.com/twentyhq/twenty/issues/11067)
- Issue #31045 (fechada em 2026-12-07): group-by numa relação era respondido mesmo quando a permissão de campo do papel negava ler a relação (v2.60.0) — [GitHub twentyhq/twenty #31045](https://github.com/twentyhq/twenty/issues/31045)
- Issue #22460 (fechada em 2026-09-19): editar 1 campo disparava consultas de agregação duplicadas (3 de 8 iguais) — [GitHub twentyhq/twenty #22460](https://github.com/twentyhq/twenty/issues/22460)
- Issue #22934 (fechada em 2026-07-23): o rodapé de agregação no widget de tabela do dashboard dava erro "ViewField not found" — [GitHub twentyhq/twenty #22934](https://github.com/twentyhq/twenty/issues/22934)
- HubSpot: as métricas atualizam em tempo real ao criar, apagar ou editar valor ou etapa, e ao mudar os filtros da visão — [HubSpot KB, Review data metrics on deal views](https://knowledge.hubspot.com/records/review-data-insights-on-deal-views)
- HubSpot: os totais da etapa refletem só os negócios visíveis com os filtros; negócio sem valor conta $0 — [trecho de busca da HubSpot Community, Column totals in deal view](https://community.hubspot.com/t/column-totals-in-deal-view/47845) (fórum)
- HubSpot: as métricas exigem permissão de Reports Access e View de negócios — [HubSpot KB, Review data metrics on deal views](https://knowledge.hubspot.com/records/review-data-insights-on-deal-views)
- Smartsheet: um usuário filtrou linhas e o SUM do pop-up não refletiu só as filtradas; a sugestão foi capturar o valor num campo de Sheet summary — [Smartsheet Community #112076](https://community.smartsheet.com/discussion/112076/accessing-data-in-column-summary-at-bottom-of-sheet) (fórum)
- Smartsheet: agrupar no relatório só muda a apresentação, não os dados — [Smartsheet Help, report builder](https://help.smartsheet.com/articles/2482083-summarize-content-to-extract-key-information-with-report-builder)

### Inferences
- Para não errar com paginação e rolagem infinita, o total precisa vir do servidor sobre o filtro inteiro (modelo Twenty), nunca da soma das linhas carregadas.
- Os bugs do Twenty viram casos de teste para o ENSPACE: coluna oculta do kanban, grupo oculto, permissão de campo, busca ativa e consulta duplicada.

### Gaps
- Não achei documentação do Twenty ou do Attio sobre o efeito da busca textual no total.
- Não achei, no Attio, se o total respeita permissão por registro.

## 6. Moeda: várias moedas, conversão, formato e abreviação

### Takeaway
O HubSpot converte tudo para uma moeda (a da empresa ou a preferida do usuário) antes de somar e abrevia por padrão. O Twenty soma o subcampo `amountMicros` sem conversão aparente e abrevia o valor (ex.: $1.2m), a menos que o formato seja completo.

### Cited Findings
- Twenty: SUM, AVG, MIN e MAX de moeda usam o subcampo `amountMicros` — [código get-available-aggregations-from-object-fields.util.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-server/src/engine/api/graphql/workspace-schema-builder/utils/get-available-aggregations-from-object-fields.util.ts)
- Twenty: o valor de moeda é dividido por 1.000.000 e mostrado abreviado (`formatToShortNumber`), ou completo com 2 casas quando o formato é FULL; percentuais saem com "%"; data sai no formato de data do usuário; resultado vazio mostra "-" — [código transformAggregateRawValueIntoAggregateDisplayValue.ts](https://github.com/twentyhq/twenty/blob/main/packages/twenty-front/src/modules/object-record/record-aggregate/utils/transformAggregateRawValueIntoAggregateDisplayValue.ts)
- Twenty, issue #21525 (fechada em 2026-06-15): o rodapé mostrava a soma abreviada mesmo com a coluna em formato "Full" ($1.2m contra $1,200,000); o pedido era o total seguir o formato curto ou completo do campo — [GitHub twentyhq/twenty #21525](https://github.com/twentyhq/twenty/issues/21525)
- HubSpot quadro: o usuário define uma moeda preferida e Total e Weighted de cada etapa são convertidos para ela; por padrão o total vem arredondado e, acima de 1 milhão, abreviado; com o switch "Show formatted amounts on the board" desligado, aparece o valor exato (Board options > Edit board > Save) — [trecho de busca da HubSpot KB, Customize the redesigned board view](https://knowledge.hubspot.com/object-settings/customize-the-redesigned-board-view?app=1) (o texto não apareceu na versão de 2026-10-02 da página; pode ser de versão anterior)
- HubSpot lane summary: "Abbreviate currency" mostra $2K em vez de decimais — [HubSpot KB, Customize the redesigned board view](https://knowledge.hubspot.com/object-settings/customize-the-redesigned-board-view)
- HubSpot métricas: em conta multimoeda, usa "Amount in company currency" e "Weighted amount in company currency", com a taxa de câmbio da conta — [HubSpot KB, Review data metrics on deal views](https://knowledge.hubspot.com/records/review-data-insights-on-deal-views)
- Attio: o formato de moeda é configuração de exibição (View settings > ⋮ do atributo > Formatting: estilo do rótulo, decimais, agrupamento); a ajuda não diz como o cálculo trata moedas diferentes — [Attio Help, kanban views](https://attio.com/help/reference/managing-your-data/views/create-and-manage-kanban-views.md)

### Inferences
- No código lido do Twenty, nada converte nem separa por `currencyCode` antes de somar `amountMicros`; uma coluna com BRL e USD tende a somar números de moedas diferentes. Não confirmei por teste.
- No ENSPACE, moeda é formato de um campo número; se cada campo tem 1 moeda só, o problema não aparece. O ponto de atenção é abreviar (R$ 1,2 mi) ou não, e seguir o formato do campo, como pediu a issue #21525.

### Gaps
- O comportamento do Twenty com várias moedas na mesma coluna não está em doc nem em issue encontrada.
- O tratamento de várias moedas no cálculo do Attio não está documentado.

## 7. Smartsheet: summary fields, column summary, agrupamento e Card View

### Takeaway
O Smartsheet não tem totalizador configurável no rodapé da grade nem por raia no Card View. O total mora em "Sheet summary" (fórmulas), em linhas-pai de hierarquia e no Report Builder, que agrupa e resume por coluna.

### Cited Findings
- Sheet summary: campos com fórmula que resumem a planilha — [Smartsheet Help, Sheet summary](https://help.smartsheet.com/learning-track/level-3-solutions/sheet-summary); [Smartsheet Help, Calculate key project metrics with sheet summary formulas](https://help.smartsheet.com/articles/2479976-calculate-key-project-metrics-with-sheet-summary-formulas)
- Report Builder: agrupa e resume com SUM, COUNT, MIN, MAX, AVG por coluna e por grupo; data com First, Last, Count; agrupar é só exibição — [Smartsheet Help, report builder](https://help.smartsheet.com/articles/2482083-summarize-content-to-extract-key-information-with-report-builder); [Smartsheet Help, Group data in your report](https://help.smartsheet.com/articles/2482082-group-data-your-report)
- Grade: SUM só num pop-up ao selecionar células, sem respeitar filtro no relato do usuário — [Smartsheet Community #112076](https://community.smartsheet.com/discussion/112076/accessing-data-in-column-summary-at-bottom-of-sheet) (fórum)
- Card View: as raias vêm de coluna de lista suspensa, contato ou símbolo ("View by"); sem soma por raia; fórmulas SUMIF de linha de resumo "dissapear on the card view", segundo usuário — [Smartsheet Help, Use card view](https://help.smartsheet.com/articles/2302238-using-card-view-to-visualize-your-project); [Smartsheet Community #21371](https://community.smartsheet.com/en/discussion/21371/card-view-summary-rows-totals) (fórum)
- Card view é descontinuado em setembro de 2026 e trocado por board view — [Smartsheet Help, Use card view](https://help.smartsheet.com/articles/2302238-using-card-view-to-visualize-your-project)

### Inferences
- O Smartsheet mostra o custo de não ter totalizador nativo: o usuário monta fórmula à mão e perde o total quando troca de visão.

### Gaps
- Não achei artigo oficial sobre totais no novo board view nem sobre agrupamento com resumo direto na grade da planilha (fora do relatório); a informação pode ter mudado com o board view de 2026.
