# Totalizadores em tabelas e kanbans: Notion, Airtable, SmartSuite, Baserow e NocoDB

Pesquisa feita em 2026-12-10, só pela documentação pública (WebSearch e WebFetch, sem navegador e sem conta). Datas de página entre parênteses quando a página mostra uma. Notion, Airtable e Baserow não mostram data absoluta na página de ajuda; o conteúdo pode estar desatualizado.

## 1. Tabela: onde o total aparece e como se configura (cliques)

### Takeaway
Os 5 produtos põem o total numa linha de rodapé da tabela, 1 célula por coluna, configurada clicando na célula sob a coluna e escolhendo a função num menu; "None" desliga. Só o Airtable liga um padrão sozinho (Soma em campo numérico); Baserow, NocoDB e SmartSuite começam sem total.

### Cited Findings
- **Notion (tabela):** o cálculo é por coluna. Passos: clicar na propriedade (coluna) da tabela, passar o mouse em "Calculate" e escolher a opção. A página não diz em que ponto da tela o resultado fica — [Notion Help, Tables](https://www.notion.com/help/tables)
- **Notion (tabela):** um guia de terceiros (Notion VIP) descreve o cálculo na parte de baixo de cada coluna, clicando no valor sob a coluna (exemplo: clicar sob "Priority" e escolher "Average") — [Notion VIP, The Grouping Guide](https://notion.vip/insights/the-grouping-guide)
- **Airtable (grade):** a "summary bar" fica no rodapé de "alguns tipos de visualização". Para mudar a função: clicar na barra sob o campo e escolher no menu. Padrão: campo numérico começa em Sum; campo não numérico começa em branco. Disponível em todos os planos, na web, no app Mac/Windows e em versão básica no iOS/Android (página "Last updated 2 days ago", sem data absoluta) — [Airtable Support, Using the summary bar in Airtable views](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- **SmartSuite (grade):** a linha de rodapé fica sob o último registro. À esquerda mostra a contagem de registros (exemplo: "42 vendors"); cada coluna tem uma célula escrita "Summary". Passos: selecionar a célula "Summary" sob a coluna, um menu abre para cima, escolher a opção; o resultado substitui a palavra "Summary". Para limpar: selecionar de novo e escolher "None". Só existe na Grid View (artigo de 31/10/2026, "Last verified 30 Oct 2026") — [SmartSuite Help, Column totals and the summary footer](http://help.smartsuite.com/en/articles/4772592-column-totals-and-the-summary-footer)
- **Baserow (grade):** "footer row" ao pé de cada coluna da Grid View. Passos: abrir a tabela em Grid View, rolar até o rodapé, passar o mouse na célula sob o campo, clicar para abrir o menu de resumo, escolher a função; o valor aparece na hora. Para trocar, clicar de novo; para tirar, escolher "None". Nenhum resumo vem configurado por padrão — [Baserow User Docs, Field summaries in Grid View](https://baserow.io/user-docs/footer-aggregation)
- **NocoDB (grade):** "Field summary" no rodapé da grid view. Passos: abrir a grid view, clicar na célula do rodapé sob o campo, escolher o tipo no dropdown; "None" desliga. Desligado por padrão em todos os campos (atualizado em 2026-10-17) — [NocoDB Docs, Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)

### Inferences
- O padrão de mercado para a tabela é: rodapé fixo, 1 célula por coluna, menu de funções filtrado pelo tipo do campo, opção "Nenhum". O Airtable é o único que liga Soma sozinho; os outros pedem escolha explícita.
- O SmartSuite põe a contagem de registros no canto esquerdo do rodapé, sem configuração: um padrão possível para a contagem de itens no ENSPACE.

### Gaps
- Notion: a ajuda oficial não diz onde o cálculo aparece na tabela nem se há valor padrão.
- Airtable: a ajuda não diz como esconder a summary bar inteira nem lista as visualizações que a têm.

## 2. Quais cálculos existem e como dependem do tipo de campo

### Takeaway
O conjunto se repete: contagens (vazio, preenchido, únicos e os percentuais) para qualquer campo; Soma, Média, Mediana, Mínimo, Máximo, Intervalo (às vezes Desvio-padrão) para número, moeda e percentual; Data mais antiga, Data mais recente e Intervalo de datas para data; Marcado, Desmarcado e percentuais para caixa de seleção. Moeda é tratada como número em todos os que documentam o tipo.

### Cited Findings
- **Notion:** para qualquer propriedade: "Count all", "Count values", "Count unique values", "Count empty", "Count not empty", "Percent empty", "Percent not empty". Propriedade de data/hora (exemplos citados: "Last edited", "Created time"): "Earliest date", "Latest date", "Date range". Propriedade Number: "Sum", "Average", "Median", "Min", "Max", "Range". A página diz que aparecem "algumas ou todas" conforme o tipo e não mapeia cada tipo; não cita caixa de seleção — [Notion Help, Tables](https://www.notion.com/help/tables)
- **Airtable:** campo não numérico (fora fórmula, rollup e lookup): Empty, Filled, Percent Empty, Percent Filled. Checkbox: Unchecked, Checked, Percent Unchecked, Percent Checked. Numérico (number, currency, percent, autonumber): Sum, Average, Histogram, Min, Max, Range, Median, Standard Deviation. Data: Earliest Date, Latest Date, Date Range (days), Date Range (months). Anexo: tamanho total em bytes. Vários tipos, inclusive linked record: Unique, Percent Unique — [Airtable Support, summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- **Airtable (regras de cálculo):** Average divide pelo número de células não vazias; célula vazia fica fora de Average, Median e Standard Deviation; 0 entra. Percent Unique = valores distintos ÷ total de células (1, 2, 7, 7 dá 3 ÷ 4 = 75%) — [Airtable Support, summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- **SmartSuite:** todo campo (Text, Single Select, Multiple Select, Yes / No, Assigned To, Lookup, Linked Record, Tag, Status, Checklist, Auto Number): "None", "Empty", "Filled", "Percent Filled", "Percent Empty". Number, Currency, Percent: os 5 acima mais "Sum", "Lowest", "Highest", "Average", "Median", "Standard Deviation", "Range". Time Tracking Log: mais "Sum", "Lowest", "Highest", "Average", "Range" (sem Median e Standard Deviation). Date e Due Date: mais "Earliest Date", "Latest Date", "Date Range". Files and Images: mais "Total Number of Attachments", "Total Attachment Size". Formula e Rollup não aparecem na lista. Não há "Unique" nem contagem de marcados para Yes / No — [SmartSuite Help, summary footer](http://help.smartsuite.com/en/articles/4772592-column-totals-and-the-summary-footer)
- **Baserow:** campos elegíveis: "None", "Empty", "Filled", "% Empty", "% Filled", "Unique", "Distribution". Texto, seleção e arquivo: Empty, Filled, % Empty, % Filled, Unique. Number, count, rollup e rating: Sum, Average, Median, Min, Max, Std Deviation, Variance. Data (date, created on, last modified): "Earliest Date", "Latest Date". Boolean: Checked, Unchecked, % Checked, % Unchecked. Lookup não tem resumo (usar rollup); link, seleção múltipla e arquivo não têm Unique nem Distribution; duração não tem Variance, Std Deviation, Average nem Median — [Baserow User Docs, Field summaries](https://baserow.io/user-docs/footer-aggregation)
- **Baserow (código):** o back-end define os tipos `count`, `empty_count`, `not_empty_count`, `unique_count`, `min`, `max`, `sum`, `average`, `std_dev`, `variance`, `median`, `decile`, `range` e `distribution`, cada um com a lista de tipos de campo compatíveis. `sum` vale para number, rating, duration e fórmula numérica; `average` exclui vazios (`Avg(field, filter=~empty_query)`); `median` é `Percentile(field, 0.5)`; `distribution` conta valores agrupados — [GitLab baserow, view_aggregations.py (branch develop)](https://gitlab.com/baserow/baserow/-/raw/develop/backend/src/baserow/contrib/database/views/view_aggregations.py)
- **NocoDB:** geral: Empty, Filled, Unique, Percent Empty, Percent Filled, Percent Unique. Numérico: Sum, Minimum, Maximum, Average, Median, Standard Deviation, Range; sem nenhum valor, Minimum, Maximum e Average ficam em branco e Sum mostra `0`. Data: Earliest Date, Latest Date, Date Range, Month Range; rollup de Mín/Máx sobre data ganha as funções de data. Checkbox: Checked, Unchecked, Percent Checked, Percent Unchecked. Anexo: Attachment Size. Tipos "DB specific field" não têm resumo — [NocoDB Docs, Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)

### Inferences
- Para o ENSPACE: número e moeda recebem o conjunto numérico; data recebe mais antiga, mais recente e intervalo; caixa de seleção recebe marcados e desmarcados; seleção, usuário e texto recebem só contagens. É o recorte comum aos 5.
- Média sem os vazios é o comportamento documentado no Airtable e no código do Baserow; vale fixar isso como regra de negócio.
- Só Baserow (Variance, Distribution) e Airtable (Histogram) vão além do conjunto básico; são extras, não padrão.

### Gaps
- Notion: não achei fonte oficial sobre opções para caixa de seleção, pessoa ou fórmula.
- NocoDB: a página não diz se Currency, Decimal e Percent recebem as funções numéricas, nem o que Select, User, Formula e Lookup recebem.
- SmartSuite: opções para Formula e Rollup não documentadas.

## 3. Kanban: onde fica o total da coluna e se cada coluna pode ter um cálculo diferente

### Takeaway
No kanban, o mercado se divide: Notion e NocoDB deixam escolher um cálculo; Airtable e SmartSuite só mostram a contagem de cartões por coluna; Baserow não documenta nada. Onde a escolha está documentada (NocoDB, 2026), ela vale para o quadro inteiro: 1 configuração aplicada a todas as colunas, cada uma com o próprio valor.

### Cited Findings
- **Notion (board):** cada coluna mostra um número cinza "logo à direita do título da coluna"; o padrão é a contagem de cartões. As opções são as mesmas da tabela: contagens e percentuais sempre; datas com propriedade de data/hora; Sum, Average, Median, Min, Max, Range com propriedade Number. A página não dá os cliques para trocar o cálculo nem diz se a escolha vale para todas as colunas (sem data; rodapé © 2026) — [Notion Help, Board view](https://www.notion.com/help/boards)
- **Notion (board):** sub-grupos existem no board ("second layer of groups"); não achei fonte sobre cálculo por sub-grupo — [Notion Help, Board view](https://www.notion.com/help/boards)
- **Airtable (kanban):** a ajuda oficial do kanban não fala de contagem nem de soma por pilha ("Last updated 2 months ago") — [Airtable Support, Getting started with kanban views](https://support.airtable.com/docs/getting-started-with-airtable-kanban-views)
- **Airtable (kanban):** usuários relatam que a pilha mostra só o número de cartões no pé, e que a summary bar não existe no kanban; pedidos de soma por pilha (por exemplo, valor de vendas por etapa) datam de 2019 a 2021, sem resposta de entrega. Contorno sugerido na comunidade: grade agrupada, que soma por grupo — [Airtable Community, Sum in Kanban View](https://community.airtable.com/t/sum-in-kanban-view/27394); [Airtable Community, Aggregates by stack in Kanban](https://community.airtable.com/t5/product-ideas/aggregates-by-stack-in-kanban/idi-p/65061)
- **Airtable (kanban):** o campo de empilhamento só aceita single select, user e linked record (sem múltiplos); lookup, rollup, count e a maior parte das fórmulas não servem para empilhar — [Airtable Support, kanban](https://support.airtable.com/docs/getting-started-with-airtable-kanban-views)
- **SmartSuite (kanban):** o cabeçalho de cada coluna mostra o valor na cor dele e a contagem de cartões; não há soma nem outro resumo. Coluna pode ser recolhida; "Hide empty columns" vem desligado; coluna longa agrupada por Assigned To termina num link "Show All" (31/10/2026) — [SmartSuite Help, Kanban View](https://help.smartsuite.com/en/articles/4765976-kanban-view)
- **SmartSuite (kanban):** o rodapé de totais é só da Grid View; Kanban, card, bar, pin e chart não têm — [SmartSuite Help, summary footer](http://help.smartsuite.com/en/articles/4772592-column-totals-and-the-summary-footer)
- **SmartSuite (pedido aberto):** "Kanban View: Column Grouping - Summary" (16/05/2024, 2 votos) pede escolher a métrica no topo da coluna, como soma de um campo numérico. Um membro da equipe perguntou se a métrica deveria trocar no quadro inteiro ou ser 1 por coluna; o autor preferiu 1 métrica para o quadro todo, aceitando por coluna. Sem status de entrega — [SmartSuite Feedback](https://feedback.smartsuite.com/feature-requests/p/kanban-view-column-grouping-summary)
- **Baserow (kanban):** a página do kanban não cita contagem nem agregação por coluna; a página de resumos diz que eles são exclusivos da Grid View — [Baserow User Docs, Kanban view](https://baserow.io/user-docs/guide-to-kanban-view); [Baserow User Docs, Field summaries](https://baserow.io/user-docs/footer-aggregation)
- **NocoDB (kanban), passo a passo:** 1) na barra de ferramentas, clicar em **Summarize**; 2) em **Field**, escolher **Record count** ou o campo a calcular; 3) em **Function**, escolher o cálculo (a lista só mostra funções compatíveis com o tipo); 4) opcional: **Label** = **None**, **Function name** ou **Custom** (texto antes do valor); 5) opcional: **Colour** padrão e regras que comparam o resultado com um número, aplicadas em ordem, a primeira que casa define a cor (sem regra para resultado de data). "Each stack then shows its own value in the stack footer"; pilha sem valor (média de pilha vazia) mostra traço. O campo que define as pilhas não aparece em Field. Página atualizada em 2026-12-01 — [NocoDB Docs, Kanban](https://nocodb.com/docs/product-docs/views/view-types/kanban)
- **NocoDB (kanban):** 1 resumo por quadro, aplicado a toda pilha. Campo oculto na visualização só oferece funções de muitos registros (Sum, Average, contagens). Se o campo é apagado ou deixa de servir para a função, o botão Summarize fica vermelho e o painel explica. Link compartilhado mostra o resumo salvo sem deixar trocar. Disponível no NocoDB Cloud (todos os planos) e no Enterprise auto-hospedado; fora da Community Edition — [NocoDB Docs, Kanban](https://nocodb.com/docs/product-docs/views/view-types/kanban)

### Inferences
- Nenhum dos 5 documenta cálculo diferente por coluna do kanban. O NocoDB, o mais recente, escolheu 1 cálculo por quadro, e o pedido do SmartSuite aponta a mesma preferência.
- A posição varia: Notion e SmartSuite no cabeçalho da coluna; Airtable e NocoDB no pé da pilha.
- O NocoDB traz 2 detalhes de UX reaproveitáveis: rótulo configurável antes do valor e o alerta vermelho quando o campo do resumo some.
- Para as tarefas do ENSPACE, "contagem + soma de pontos por coluna" já supera Airtable e SmartSuite, que só contam cartões.

### Gaps
- Notion: não achei fonte oficial com os cliques para trocar o cálculo do board, nem se a escolha vale para todas as colunas. Um glossário de terceiros (noteforms.com, 2024) fala em menu "Summarize" e "badge" em views não tabela; contradiz a ajuda oficial e não foi usado como fato.
- NocoDB: a página não diz se o resumo do kanban segue filtro e busca, nem quem pode configurar.
- Baserow: não confirmei se a coluna do kanban mostra contagem de cartões.

## 4. Tabela agrupada: subtotal por grupo e total geral

### Takeaway
Airtable e SmartSuite mostram subtotal em cada grupo e o total geral no fim; o NocoDB põe o resumo no cabeçalho do grupo, só nas edições pagas; o Baserow mostra só a contagem no cabeçalho do grupo e o total geral no rodapé.

### Cited Findings
- **Airtable:** com agrupamento, a barra mostra 1 resumo por grupo mais o total do campo; grupos aninhados recebem resumo em cada nível. O resumo da busca diz que a barra de cada grupo pode usar função diferente; a página buscada não confirma isso — [Airtable Support, summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views); [Airtable Support, Grouping records](https://support.airtable.com/docs/grouping-records-in-airtable)
- **Airtable (limite):** a grade agrupa por até 3 campos — [Airtable Support, kanban](https://support.airtable.com/docs/getting-started-with-airtable-kanban-views)
- **SmartSuite:** cada grupo ganha um rodapé com as mesmas células Summary, acima do rodapé da visualização, que traz o total geral. A ajuda não fala de grupo recolhido — [SmartSuite Help, summary footer](http://help.smartsuite.com/en/articles/4772592-column-totals-and-the-summary-footer)
- **SmartSuite (pedido):** existe pedido de totais em grupos recolhidos na grade, sem confirmação de entrega — [SmartSuite Feedback, Column Totals for Collapsed Groupings](https://feedback.smartsuite.com/feature-requests/p/column-totals-for-collapsed-groupings-of-records-in-grid-view)
- **Baserow:** o resumo é calculado sobre todas as linhas visíveis, não por grupo; o cabeçalho do grupo mostra a contagem de linhas; o resumo estatístico fica só no rodapé — [Baserow User Docs, Field summaries](https://baserow.io/user-docs/footer-aggregation)
- **NocoDB:** com agrupamento, o cabeçalho do grupo mostra o resumo; selecionar células muda só o cabeçalho do grupo delas, e o rodapé global mostra a seleção somada — [NocoDB Docs, Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- **NocoDB (edição):** a equipe confirmou em 05/11/2024: "Aggregations for GroupBy is available only in Cloud / Enterprise version"; o rodapé simples existe no código aberto — [NocoDB Community, Summary stats not showing on the Group View](https://community.nocodb.com/t/summary-stats-not-showing-on-the-group-view/1458)
- **Notion:** no guia de terceiros, cada grupo da tabela tem o seu cálculo ao pé de cada coluna (exemplo: média de prioridade por grupo); o padrão do grupo é contar itens — [Notion VIP, The Grouping Guide](https://notion.vip/insights/the-grouping-guide)

### Inferences
- O padrão mais completo é subtotal por grupo com a mesma função da coluna e total geral no fim (Airtable, SmartSuite). Para o ENSPACE, a mesma configuração de coluna vale para o grupo e para o total geral.

### Gaps
- Nenhuma fonte diz se grupo recolhido ou oculto conta no total geral (Notion, Airtable, SmartSuite).

## 5. Filtro, busca, seleção, paginação, tabela grande e cálculo no servidor

### Takeaway
Todos os que documentam dizem que o total segue o filtro da visualização. Airtable e NocoDB trocam o total pela seleção de células. Baserow e NocoDB calculam no servidor sobre a consulta da visualização, sem depender das linhas carregadas na tela.

### Cited Findings
- **Baserow:** resumos contam só as linhas visíveis e mudam com filtro, ordenação e busca — [Baserow User Docs, Field summaries](https://baserow.io/user-docs/footer-aggregation)
- **Baserow (bug antigo):** na versão 1.10, a soma não mudava ao filtrar (issue #1006); a página não mostra data nem status. A doc atual diz que o resumo segue o filtro — [GitLab, issue #1006](https://gitlab.com/bramw/baserow/-/issues/1006)
- **Baserow (servidor):** cada agregação é uma expressão do Django ORM (`Sum`, `Avg`, `Percentile`, `Count distinct`) sobre a consulta, ou seja, calculada no banco — [GitLab baserow, view_aggregations.py](https://gitlab.com/baserow/baserow/-/raw/develop/backend/src/baserow/contrib/database/views/view_aggregations.py)
- **NocoDB:** o resumo cobre todas as linhas da grid view e o filtro muda quais linhas contam; a página não cita busca. Seleção de intervalo de células (arrastar ou shift+clique) ou de linhas por caixa troca o rodapé pela seleção; clique numa célula só não troca; marcar todas pela caixa do cabeçalho mantém o total da tabela. Limite: a seleção só soma linhas carregadas; se o intervalo alcança linhas não carregadas, o rodapé volta ao total da tabela inteira em vez de mostrar valor parcial — [NocoDB Docs, Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- **Airtable:** selecionar um intervalo de linhas ou células faz o resumo cobrir só as células selecionadas. A página não diz se o resumo segue filtro — [Airtable Support, summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- **SmartSuite:** o rodapé resume só os registros que a visualização mostra, então segue o filtro — [SmartSuite Help, summary footer](http://help.smartsuite.com/en/articles/4772592-column-totals-and-the-summary-footer)
- **Notion:** a ajuda oficial não fala de filtro; o glossário de terceiros diz que o cálculo respeita o filtro da visualização (fonte não oficial) — [noteforms.com, Aggregation](https://noteforms.com/notion-glossary/aggregation)

### Inferences
- A regra de mercado é: total = itens que passam pelo filtro e pela busca da visualização, nunca só a página carregada. Isso pede cálculo no servidor quando a tabela pagina ou carrega por rolagem, como fazem Baserow e NocoDB.
- O NocoDB documenta o cuidado certo para seleção parcial: não mostrar total parcial quando faltam linhas carregadas.

### Gaps
- Nenhuma fonte dá limite de linhas nem tempo de cálculo.
- Notion, Airtable e SmartSuite não dizem se o cálculo é no servidor.

## 6. Configuração por visualização, compartilhada ou pessoal

### Takeaway
O total pertence à visualização: o mesmo campo pode ter Soma numa visualização e Média em outra. Quem vê a visualização vê o mesmo total; SmartSuite e NocoDB definem quem salva a mudança.

### Cited Findings
- **Baserow:** configuração por visualização (Sum numa Grid View, Average em outra, nada numa terceira); numa Grid View pública, o visitante vê os resumos configurados — [Baserow User Docs, Field summaries](https://baserow.io/user-docs/footer-aggregation)
- **NocoDB:** configuração específica de cada grid view; na grade pública, o visitante vê o resumo e pode trocar, mas a troca não salva e volta ao recarregar. No kanban, link compartilhado mostra o resumo salvo sem deixar trocar — [NocoDB Docs, Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer); [NocoDB Docs, Kanban](https://nocodb.com/docs/product-docs/views/view-types/kanban)
- **SmartSuite:** com "Autosave changes" marcado (padrão no menu da visualização), o resumo salva na visualização na hora. Visualização pública: membros com acesso "full access" ou acima editam e salvam. Visualização privada: só o dono. Visualização travada mantém o rodapé salvo — [SmartSuite Help, summary footer](http://help.smartsuite.com/en/articles/4772592-column-totals-and-the-summary-footer)
- **Notion:** "Each database view has its own settings"; filtro e ordenação podem ser salvos "for everyone" ou só para quem aplicou. A página não fala de cálculo — [Notion Help, Views, filters & sorts](https://www.notion.com/help/views-filters-and-sorts)
- **Airtable:** Owners e Editors podem mudar visualizações; a página do summary bar não diz se a função é salva por visualização para todos — [Airtable Support, summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)

### Inferences
- Para o ENSPACE, cuja visualização é criada por cada usuário: o total entra na configuração salva da visualização, junto com colunas e filtros. Numa visualização compartilhada, a troca de quem só vê não salva (modelo NocoDB) ou exige permissão de edição (modelo SmartSuite).

### Gaps
- Notion e Airtable: não achei fonte que diga se o cálculo é salvo para todos ou é pessoal.

## 7. Formatação do valor

### Takeaway
Nenhuma ajuda descreve formatação própria do total; os produtos herdam o formato do campo. Só o NocoDB (kanban) documenta rótulo e cor.

### Cited Findings
- **SmartSuite:** a ajuda não cobre formatação — [SmartSuite Help, summary footer](http://help.smartsuite.com/en/articles/4772592-column-totals-and-the-summary-footer)
- **NocoDB (grade):** a página não descreve formatação; Sum vazio mostra `0`, Min/Max/Average vazios ficam em branco — [NocoDB Docs, Field summary](https://nocodb.com/docs/product-docs/fields/field-summary-footer)
- **NocoDB (kanban):** rótulo None, Function name ou Custom antes do valor; cor padrão e regras de cor por faixa de valor; traço quando a pilha não tem valor — [NocoDB Docs, Kanban](https://nocodb.com/docs/product-docs/views/view-types/kanban)
- **Airtable:** Date Range sai em dias ou em meses (2 funções separadas); anexo em bytes — [Airtable Support, summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)
- **Baserow:** o valor do resumo não entra em fórmula nem em exportação — [Baserow User Docs, Field summaries](https://baserow.io/user-docs/footer-aggregation)
- **Airtable:** o valor do resumo é metadado e não entra em fórmula de registro — [Airtable Support, summary bar](https://support.airtable.com/docs/using-the-summary-bar-in-airtable-views)

### Inferences
- O total de moeda usa o formato e o símbolo do campo; percentuais (% preenchido) saem como percentual. Nenhum dos 5 documenta abreviação (mil, mi).

### Gaps
- Nenhuma fonte trata casas decimais da média, abreviação ou unidade.

## 8. API e desenho do back-end

### Takeaway
Baserow e NocoDB expõem as agregações pela API e calculam no banco; o Airtable não expõe o valor do resumo (segundo a comunidade). Para Notion e SmartSuite não achei rota de agregação.

### Cited Findings
- **Baserow:** a especificação OpenAPI espelhada no apis.io lista `/api/database/views/grid/{slug}/public/aggregations/` (`get_database_table_public_grid_view_field_aggregations`), que devolve as agregações definidas na grid view e, com filtro na view, calcula só sobre as linhas filtradas. É espelho de terceiros; conferir na doc oficial da API — [apis.io, Baserow grid view API](https://apis.io/apis/baserow/baserow-database-table-grid-view-api/)
- **Baserow:** a configuração mora no back-end como tipos de agregação registrados (`sum`, `average`, `median` etc.), cada um declarando os tipos de campo compatíveis — [GitLab baserow, view_aggregations.py](https://gitlab.com/baserow/baserow/-/raw/develop/backend/src/baserow/contrib/database/views/view_aggregations.py)
- **NocoDB:** um conector de terceiros documenta `GET /api/v2/public/shared-view/{sharedViewUuid}/aggregate` e `/bulkAggregate`, com filtro e um parâmetro `aggregation` que escolhe o que calcular, e `/groupby` para visualização compartilhada. Não confirmado na doc oficial — [withone.ai, NocoDB Read Shared View Aggregated Data](https://www.withone.ai/knowledge/nocodb/conn_mod_def%3A%3AGLTrjesZL6g%3A%3AUenpMEQYSLKMrG20_SEVdA); [withone.ai, Bulk Aggregated Data](https://www.withone.ai/knowledge/nocodb/conn_mod_def%3A%3AGLTrja75-zg%3A%3AZUwkK8K2TJuLtMTjDN7M-Q)
- **Airtable:** resposta de comunidade de 2021 diz que o valor do resumo não sai pela API; o contorno é campo rollup ou fórmula. Pode estar desatualizado — [Airtable Community, grouped record with API](https://community.airtable.com/t5/development-apis/how-can-i-get-a-grouped-record-with-api/td-p/120118)

### Inferences
- O desenho Baserow/NocoDB serve de modelo: a visualização guarda, por campo, o tipo de agregação; uma rota recebe a visualização (com filtro e busca) e devolve todas as agregações de uma vez; o banco faz a conta. A rota "bulk" do NocoDB indica 1 chamada para todas as colunas, e o group-by indica cálculo por grupo no servidor.

### Gaps
- Não achei a página oficial da API do Baserow nem do NocoDB com a rota de agregação autenticada (não pública). Não li o código do NocoDB.
- Notion e SmartSuite: nenhuma fonte sobre agregação via API.
