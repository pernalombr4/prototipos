# Totalizadores em tabelas e kanbans: ClickUp, monday.com e Pipefy

Coleta em 2026-12-10, só por busca e leitura na web (sem conta, sem navegador). Os centros de ajuda do ClickUp (help.clickup.com) e do monday (support.monday.com) devolveram HTTP 403 à leitura direta; o conteúdo deles vem dos trechos que a busca devolveu dessas mesmas páginas oficiais. Onde só há fonte secundária ou fórum, a nota diz.

## ClickUp: tabela (List e Table view)

### Takeaway
No ClickUp, o totalizador é o "Calculate" no rodapé de cada coluna, em List e Table view: 1 cálculo por coluna, com resultado por grupo e o total da coluna inteira ao clicar no valor. As opções dependem do tipo do campo (numérico, data, caixa de marcar), e as tarefas tiradas pelo filtro não entram na conta.

### Cited Findings
- Artigo oficial atual: "Calculate columns in List and Table view"; o antigo docs.clickup.com/3186193 redireciona para ele com 301 — [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view); redirecionamento conferido em [docs.clickup.com](https://docs.clickup.com/en/articles/3186193-column-calculations-in-list-table-views)
- Passos: passar o mouse na coluna, rolar até o fim dela, clicar em Calculate, escolher a opção e clicar em Calculate de novo — [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view)
- Campo numérico: Sum, Average, Range, Min, Max e Median — [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-view)
- O artigo agrupa os tipos de cálculo em: Percent not empty, Dates (Range, Earliest date, Latest date) e Numerical (Sum etc.) — [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view)
- Caixa de marcar: Count e Percent; o artigo também lista Percent empty e Percent not empty — [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view)
- Sum vale para a maior parte dos campos padrão e personalizados numéricos: number, money, rating e progress — [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view)
- Time estimate: em List e Table view, o Column Calculations mostra a soma, a média ou o intervalo das estimativas de tempo — [ClickUp Help, See time estimates](https://help.clickup.com/hc/en-us/articles/7257011414807-See-time-estimates-in-tasks-views-and-Dashboard-cards)
- Agrupamento: o resultado aparece para cada grupo da view; o total da coluna inteira aparece ao clicar no valor calculado — [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-view)
- Filtro: "Tasks that are excluded due to a filter will not be included in the column calculation" — [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view)
- Fórmula: o campo de fórmula precisa ter saída para ser calculado; fórmula com TODAY() não entra no cálculo da coluna — [ClickUp Help, Intro to Formula Fields](https://help.clickup.com/hc/en-us/articles/6308656424983-Intro-to-Formula-Fields)
- Fórmula, versão antiga: vídeo de terceiro com mais de 2.000 dias dizia que campo de fórmula não somava; o artigo oficial atual contradiz — [Process Driven](https://processdriven.co/hub/how-to-use-clickup-formula-custom-fields-advanced-examples); contradito por [ClickUp Help](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view)
- Rollup: a coluna de rollup também calcula soma, média ou intervalo quando o campo aceita — [ClickUp Help, Add rollup fields](https://help.clickup.com/hc/en-us/articles/11816472778775-Add-rollup-fields-to-List-view)
- Subtarefas: por padrão, o ClickUp não leva valores de campo personalizado (number, money) das subtarefas para a tarefa mãe; precisa de rollup ou automação (fonte secundária) — [IT Visionists](https://itvisionists.com/clickup-rollups-explained/)
- Celular: pedido de usuário diz que a soma das colunas da List view não aparece no app de celular nem no iPad, só no desktop — [ClickUp Feedback](https://feedback.clickup.com/new-mobile-app/p/column-calculations-mobile-list-view)
- Pedido em aberto: caixa de marcar não mostra contagem de marcadas contra desmarcadas — [ClickUp Feedback](https://feedback.clickup.com/feature-requests/p/checkbox-summary-for-column)
- Pedido em aberto: estatística rápida das células selecionadas, no estilo do Google Sheets — [ClickUp Feedback](https://feedback.clickup.com/feature-requests/p/quick-inline-calculations-on-selected-cells-in-table-list-view-google-sheets-sty)
- Pedido de cálculo por grupo aparece no fórum de ideias — [ClickUp Feedback](https://feedback.clickup.com/feature-requests/p/calculation-per-groups)
- Fonte secundária (Consultevo, 2026, sem data exata, texto com cara de gerado) afirma: chave "Show calculation row" nas configurações da view; cada view guarda o próprio cálculo; menu de intervalo do cálculo com "Filtered tasks only", "Selected tasks" e "Include subtasks"; Text e Dropdown não calculam. Nada disso foi confirmado na fonte oficial, e o texto contradiz o oficial em parte (o oficial mostra resultado por grupo) — [Consultevo](https://consultevo.com/clickup-calculate-columns-list-table-view/)

### Inferences
- O cálculo fica salvo na view (configuração da coluna da view, não do usuário). A fonte secundária diz isso; o fluxo oficial não menciona "só para mim".
- Sem cálculo escolhido, o rodapé mostra só o rótulo "Calculate": não há cálculo padrão ligado.
- O modelo é "1 cálculo por coluna, aplicado a todos os grupos", com o total geral atrás de 1 clique.

### Gaps
- O artigo oficial não abriu inteiro (403). Ficam sem confirmação: a lista exata por tipo (people, dropdown, labels, date, time tracked), símbolo de moeda e casas decimais no rodapé, grupo recolhido, tarefas fechadas, paginação e o plano exigido.
- Sem confirmação oficial se o cálculo vale para todos na view ou é pessoal.

## ClickUp: kanban (Board view) e Sprint Points

### Takeaway
Nenhuma fonte oficial encontrada descreve soma de campo no cabeçalho ou no rodapé da coluna do Board view. A soma de Sprint Points e de time estimate aparece em outros lugares: cabeçalho do sprint, painel de informações da List e cartões de Dashboard.

### Cited Findings
- Board view é descrito só como layout de cartões no estilo kanban; a Team view do sprint acompanha o progresso por status, time estimate, Sprint Points ou campo de esforço — [ClickUp Help, Sprint management and reporting](https://help.clickup.com/hc/en-us/articles/6310087298327-Sprint-management-and-reporting)
- O cabeçalho do local do sprint mostra "The total number of Sprint Points or Time Estimated assigned to the tasks in the Sprint" — [ClickUp Help, Sprint management and reporting](https://help.clickup.com/hc/en-us/articles/6310087298327-Sprint-management-and-reporting)
- Soma de Sprint Points no painel de informações da List: pedido marcado como concluído ("Sprint Points total will now show in the List info Sidebar!") — [ClickUp Feedback (Canny)](https://clickup.canny.io/feature-requests/p/list-info-panel-please-add-sum-of-sprint-points-for-quick-view)
- Portfolio cards do Dashboard mostram, por List, o total de time estimated e o total de Sprint Points — [ClickUp Help, Portfolio cards](https://help.clickup.com/hc/en-us/articles/6312200675991-Portfolio-cards)
- Calculation cards do Dashboard são o caminho oficial para conta fora da view — [ClickUp Help, Calculation cards](https://help.clickup.com/hc/en-us/articles/21928345433879-Calculation-cards)

### Inferences
- No ClickUp, o total de pontos aparece no nível do sprint ou da lista, não por coluna do kanban. Se a falta se confirmar, somar pontos por coluna no kanban de tarefas do ENSPACE é diferencial frente ao ClickUp.

### Gaps
- Não confirmado se o Board view mostra contagem ou soma (Sprint Points, time estimate) no cabeçalho da coluna em dezembro de 2026: as buscas não acharam artigo oficial. Fecha com teste numa conta.
- Não confirmado se Sprint Points (ClickApp) entra no Calculate da List view como campo numérico.

## monday.com: tabela (board padrão, Main Table)

### Takeaway
No monday, o totalizador é o "Column summary" no rodapé de cada grupo, ligado pelas configurações da coluna. Numbers soma por padrão e troca função e unidade pelo próprio rodapé; Status e People mostram resumo visual. Não há total geral nativo de todos os grupos: a comunidade aponta o "Board Footer" do monday labs.

### Cited Findings
- Status, People, Numbers e outros tipos mostram um resumo dos dados no fim de cada grupo; para ligar, clicar em "Show Column Summary" nas configurações da coluna — [monday Support, The basics of columns](https://support.monday.com/hc/en-us/articles/115005466609-The-basics-of-columns)
- Numbers: clicar na caixa Sum no fim do grupo troca a unidade, troca o cálculo ou mostra a soma geral da coluna; dá para digitar a própria unidade em "Type your own" — [monday Support, The Numbers Column](https://support.monday.com/hc/en-us/articles/115005310565-The-Numbers-Column)
- Numbers: as configurações da coluna mudam unidade, casas decimais, separadores, separador de milhar e lado do símbolo — [monday Support, The Numbers Column](https://support.monday.com/hc/en-us/articles/115005310565-The-Numbers-Column)
- Numbers: o cálculo é por grupo, no rodapé do grupo — [monday Support, The Numbers Column](https://support.monday.com/hc/en-us/articles/115005310565-The-Numbers-Column)
- Formula: mostra o cálculo de cada grupo e deixa trocar unidade e função; com número e texto misturados, o resumo conta só os numéricos — [monday Support, The Formula Column](https://support.monday.com/hc/en-us/articles/360001235445-The-Formula-Column)
- Funções de agregação (API e widgets): SUM, AVERAGE e MEDIAN para Numbers; widgets e gráficos oferecem sum, average, median, min e max — [monday API, Aggregating board data](https://developer.monday.com/api-reference/docs/aggregation-api-guide); [monday Support, The Chart Widget](https://support.monday.com/hc/en-us/articles/360001262665-The-Chart-Widget)
- Orçamento: o Column Summary mostra a soma dos custos de cada grupo no fim da coluna — [monday Support, Manage your budget](https://support.monday.com/hc/en-us/articles/115005311969-Manage-your-budget-with-monday-com)
- Total geral entre grupos: resposta de comunidade diz que não existe nativo e indica o "Board Footer" do monday labs; fonte de comunidade, pode estar datada — [monday Community, Total row adding up all group](https://community.monday.com/t/total-row-adding-up-all-group/7891); [monday Community, Show a total of all group totals](https://community.monday.com/t/show-a-total-of-all-group-totals/105505)
- Nem toda coluna resume (texto, por exemplo); em board agrupado, algumas colunas não mostram a opção — [monday Community](https://community.monday.com/t/unable-to-see-show-column-summary-option-to-display-a-column-in-group/60442)
- Subitens: "Show Summary on Parent Item" leva contagem, total ou média para a linha do item pai (tutorial de terceiro) — [Guideflow](https://www.guideflow.com/tutorial/how-to-get-a-summary-of-subitem-data-in-mondaycom)
- Coluna espelhada (mirror): usuários relatam resumo e relatório sem funcionar (tópico antigo) — [monday Community](https://community.monday.com/t/no-summaries-reporting-working-in-mirrored-column/16637)
- Fora da view: o Numbers Widget do dashboard dá a soma total de colunas Numbers; o Pivot Board troca o cálculo entre sum, average e median — [monday Support, The Numbers Widget](https://support.monday.com/hc/en-us/articles/360002195819-The-Numbers-Widget); [monday Support, Pivot Board](https://support.monday.com/hc/en-us/articles/360012808539-Pivot-Board)

### Inferences
- O resumo de Status (barra de distribuição de cores, a "battery") e o de People usam o mesmo rodapé do grupo: é o modelo de totalizador para campo não numérico mais conhecido do mercado.
- Unidade e função são configuração da coluna do board, então valem para todos que veem o board, não por usuário.
- O modelo é "subtotal por grupo primeiro; total geral escondido ou ausente".

### Gaps
- Sem confirmação da lista completa de funções do Numbers no rodapé (Count, Min, Max além de Sum, Average, Median) nem de abreviação tipo 1,2K: o artigo oficial deu 403.
- Sem confirmação se o resumo respeita filtro e busca da view: nenhuma fonte oficial lida trata disso.
- Sem confirmação de limite por plano para o Column summary.

## monday.com: kanban (Kanban view e Sales Pipeline do monday CRM)

### Takeaway
Nenhuma fonte oficial encontrada descreve soma de campo por coluna na Kanban view padrão. O monday CRM tem a Sales Pipeline View, um kanban em que se escolhe a coluna do resumo e se vê o valor total dos negócios de cada etapa.

### Cited Findings
- Sales Pipeline View (monday CRM): visão estilo kanban; nas configurações dela se escolhe a coluna do resumo, os campos que o cartão mostra, e se vê o valor total dos negócios em cada etapa — [monday Support, Unique features found only in monday CRM](https://support.monday.com/hc/en-us/articles/8675571451282-Unique-features-found-only-in-monday-CRM)
- A busca pelo artigo da Kanban view padrão não trouxe menção a soma por coluna; o artigo oficial não abriu à leitura direta (403) — [monday Support, The Kanban View](https://support.monday.com/hc/en-us/articles/360001267945-The-Kanban-View)

### Inferences
- O caso mais próximo do ENSPACE é a Sales Pipeline: 1 coluna de resumo escolhida para a visualização inteira, o mesmo cálculo em todas as etapas, com o total em cada etapa.

### Gaps
- Não confirmado se a Kanban view padrão do monday mostra contagem ou soma por coluna, nem se cada coluna aceita cálculo diferente. Fecha com teste numa conta.
- Não confirmado se a Sales Pipeline mostra o total do quadro inteiro.

## Pipefy: kanban (fases do pipe), tabelas de banco e relatórios

### Takeaway
O kanban do Pipefy mostra a quantidade de cartões por fase, mas não soma campo (moeda ou número) por fase: o pedido "Total values" está "Under Consideration" desde 2021. O total sai dos relatórios (Formula: soma, média, mínimo e máximo, só em campo de número ou moeda) e dos dashboards.

### Cited Findings
- O kanban mostra o volume de cartões por fase; dashboards mostram essa e outras métricas em tempo real — [Pipefy Help, What are dashboards](https://help.pipefy.com/en/articles/5610976-what-are-dashboards)
- Pedido "Total values": indicador da soma de um campo (ex.: vendas) ao lado do nome da fase. Aberto em 2021-09-01, "Under Consideration" desde 2021-09-22, 17 votos. Em 2023-10-10, um usuário disse que é "the main reason we still use Bitrix24". Em 2023-10-13, a equipe apontou relatórios e dashboards e prometeu novidade de cálculo; em 2023-11-13, um "Good news on this topic" sem detalhe visível — [Pipefy Community, Total values](https://community.pipefy.com/ideas/total-values-1234)
- Contorno da comunidade: relatório com condição de fase ("is in") e fórmula de soma do campo — [Pipefy Community, Total values](https://community.pipefy.com/ideas/total-values-1234)
- Relatório do pipe: a opção Formula calcula soma, média, mínimo ou máximo, e "works only in number or currency fields"; disponível em todos os planos; exportação limitada a 30 mil linhas; artigo datado de 2026-08-13 — [Pipefy Help, How to create pipe reports](https://help.pipefy.com/en/articles/619297-how-to-create-pipe-reports)
- Dashboards: métricas de soma, total acumulado, média, mínimo e máximo de campos numéricos de cartões e registros de banco ligados ao pipe; formato de tabela para várias dimensões — [Pipefy Help, What are dashboards](https://help.pipefy.com/en/articles/5610976-what-are-dashboards)
- Recursos numéricos: condicionais de campo funcionam com número e moeda e têm função SUM — [Pipefy Help, Numeric features](https://help.pipefy.com/en/articles/8451892-numeric-features-transform-data-in-results-with-pipefy)
- Campo de moeda: o administrador escolhe a moeda de cada campo — [Pipefy Community, product updates](https://community.pipefy.com/product-updates/28); usuário relata que o símbolo do dólar não aparecia em campo USD — [Pipefy Community, Currency field improvement](https://community.pipefy.com/product-updates/currency-field-improvement-2861)
- API (posts antigos da comunidade): a consulta de fase devolve `cards_count`; limite de 30 cartões por fase e 50 por pipe na listagem — [Pipefy Community, API Reference Phases](https://community.pipefy.com/api-76/api-reference-phases-3152); [Pipefy Community, How to get all cards from phase](https://community.pipefy.com/ask-the-community-43/how-to-get-all-cards-from-phase-1291)

### Inferences
- A falta de soma por fase no kanban é dor declarada de cliente do Pipefy, concorrente direto do ENSPACE no Brasil. Somar moeda por coluna no kanban de itens é argumento de venda.

### Gaps
- Não achei artigo do Pipefy sobre linha de total nas tabelas de banco (database): não dá para afirmar que existe nem que não existe.
- A novidade de cálculo prometida em 2023 não ficou visível no tópico; não achei se virou soma por fase.

## Comparação rápida

### Takeaway
Dos 3, só o ClickUp e o monday têm totalizador dentro da tabela, ambos por coluna e com subtotal por grupo. No kanban, nenhum dos 3 tem soma por coluna documentada na visão padrão; o único caso oficial é a Sales Pipeline do monday CRM.

### Cited Findings
| | ClickUp | monday.com | Pipefy |
|---|---|---|---|
| Tabela: onde | rodapé da coluna, por grupo; total geral ao clicar — [fonte](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-view) | rodapé de cada grupo — [fonte](https://support.monday.com/hc/en-us/articles/115005466609-The-basics-of-columns) | só em relatório — [fonte](https://help.pipefy.com/en/articles/619297-how-to-create-pipe-reports) |
| Tabela: número | Sum, Average, Range, Min, Max, Median — [fonte](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-view) | Sum, com troca de função e unidade no rodapé — [fonte](https://support.monday.com/hc/en-us/articles/115005310565-The-Numbers-Column) | soma, média, mín. e máx. em número e moeda — [fonte](https://help.pipefy.com/en/articles/619297-how-to-create-pipe-reports) |
| Tabela: não numérico | data (Range, Earliest, Latest), caixa (Count, Percent), Percent empty e not empty — [fonte](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view) | Status e People com resumo — [fonte](https://support.monday.com/hc/en-us/articles/115005466609-The-basics-of-columns) | não |
| Total geral | sim, ao clicar | não nativo (labs) — [fonte](https://community.monday.com/t/total-row-adding-up-all-group/7891) | não se aplica |
| Filtro | respeita — [fonte](https://help.clickup.com/hc/en-us/articles/6310124537751-Calculate-columns-in-List-and-Table-view) | sem fonte | filtro do relatório |
| Kanban | sem soma documentada | Sales Pipeline (CRM) com total por etapa — [fonte](https://support.monday.com/hc/en-us/articles/8675571451282-Unique-features-found-only-in-monday-CRM) | só contagem por fase; soma pedida desde 2021 — [fonte](https://community.pipefy.com/ideas/total-values-1234) |

### Inferences
- Modelo de mercado para a tabela: cálculo escolhido por coluna, salvo na visualização, subtotal por grupo, opções que mudam pelo tipo do campo, filtro respeitado.
- Modelo para o kanban: contagem de cartões por coluna é o mínimo; soma de 1 campo escolhido para o quadro inteiro (modelo Sales Pipeline) é o mais próximo de totalizador que se achou.

### Gaps
- Kanban do ClickUp e Kanban view padrão do monday seguem sem confirmação oficial; o teste numa conta de cada produto fecha a dúvida.
- Paginação, carregamento sob demanda, itens arquivados e grupo recolhido não aparecem em nenhuma fonte lida dos 3 produtos.
