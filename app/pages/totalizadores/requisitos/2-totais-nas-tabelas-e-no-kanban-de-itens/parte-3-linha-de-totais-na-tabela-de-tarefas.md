# 3. Linha de totais na tabela de Tarefas Rápidas

**Objetivo:** quem acompanha as Tarefas Rápidas em tabela vê a soma, a média, o mínimo e o máximo de Pontos e quantas
tarefas têm ou não responsável e vencimento, sobre todas as tarefas do filtro.

**Depende de:** 1. Linha de totais na tabela de itens.

**Onde vale:** Tarefas › Rápidas, visualização em tabela (aba Lista): a linha de totais abaixo da última linha, o botão
de calculadora na coluna dos checkboxes e a engrenagem "Mais opções" da barra.

**Protótipo:** https://pernalombr4.github.io/prototipos/totalizadores/. Na barra do protótipo, "Ir para › Tarefas
Rápidas · Lista (tabela)"; "Papel › Só usa" mostra o que vê quem não configura as Tarefas Rápidas.

## Mostrar e esconder os cálculos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | Na visualização em tabela, a barra das Tarefas Rápidas deve mostrar a engrenagem "Mais opções", depois de Lixeira, com a opção de marcar "Mostrar cálculos", só para quem configura as Tarefas Rápidas (RN902). | Exemplo: "Papel › Edita a visualização": a engrenagem com "Mostrar cálculos" marcado; "Papel › Só usa": a barra sem a engrenagem. | Essencial | Obrigatório |
| RF402 | Com "Mostrar cálculos" desmarcado, a tabela deve terminar na última linha, sem linha de totais, para cada pessoa que usa a visualização; marcado de novo, a linha volta com os cálculos salvos. | Exemplo: desmarcar na Lista: o toast "Cálculos ocultos na visualização Lista." e a tabela sem a linha; marcar: a Soma de Pontos volta. | Essencial | Obrigatório |

## A linha de totais (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF403 | Com "Mostrar cálculos" marcado e 1 cálculo ou mais, a tabela deve mostrar a linha de totais abaixo da última linha da página, com 1 cálculo por coluna (a 1ª também), para cada pessoa que usa a visualização (RN908). | Exemplo: Lista com Soma de Pontos: a linha de totais com "Soma" e o total de pontos na coluna Pontos. | Essencial | Obrigatório |
| RF404 | Com "Mostrar cálculos" marcado e nenhum cálculo, quem configura as Tarefas Rápidas deve ver a linha de totais com "Calcular" em cada coluna, sempre visível. | Exemplo: "Cálculos › Ligados, sem cálculo" e "Papel › Edita a visualização": "Calcular" em cada coluna. | Essencial | Obrigatório |
| RF413 | Com "Mostrar cálculos" marcado e nenhum cálculo, quem só usa a visualização não deve ver a linha de totais. | Exemplo: "Cálculos › Ligados, sem cálculo" e "Papel › Só usa": a tabela termina na última linha. | Essencial | Obrigatório |
| RF405 | Com 1 cálculo ou mais, cada coluna sem cálculo deve mostrar "Calcular" ao passar o mouse na linha de totais ou com o foco do teclado, só para quem configura as Tarefas Rápidas. | Exemplo: Lista com Soma de Pontos: passar o mouse na linha mostra "Calcular" em Responsável. | Essencial | Obrigatório |
| RF406 | "Calcular" e a célula com cálculo devem abrir o menu com as operações do campo (RN905), e a célula com cálculo também com "Nenhum", que tira o cálculo. | Exemplo: "Calcular" em Responsável: "Contagem" com Preenchidos e Vazios. | Essencial | Obrigatório |
| RF407 | Pontos deve oferecer Soma, Média, Mínimo e Máximo. | Exemplo: Média de Pontos em 4 tarefas com 10 pontos no total: "2,5" (RN906). | Essencial | Obrigatório |
| RF408 | Na coluna dos checkboxes, quem configura as Tarefas Rápidas deve ter o botão só com o ícone de calculadora e a dica "Cálculos", que abre "Cálculos desta visualização", com cada coluna e "Ocultar cálculos" no fim. | Exemplo: o menu mostra Pontos com "Soma" embaixo; "Ocultar cálculos" desmarca "Mostrar cálculos". | Importante | Obrigatório |
| RF409 | Cada valor deve cobrir todas as tarefas que passam no filtro, no período e na pesquisa, em todas as páginas (RN903, RN904). | Exemplo: Lista com 24 tarefas em 3 páginas: a Soma de Pontos soma as 24. | Essencial | Obrigatório |
| RF414 | Quando a pesquisa, o filtro ou o período mudam, o sistema deve recalcular cada valor da linha de totais. | Exemplo: pesquisar "Revisar" na Lista: a Soma de Pontos passa a somar só as tarefas encontradas. | Essencial | Obrigatório |
| RF410 | Ao passar o mouse ou focar um valor, uma dica deve dizer sobre quantos valores o total foi calculado. | Exemplo: "Soma de 24 valores preenchidos."; "Contado sobre 24 linhas." | Desejável | Desejável |
| RF411 | Cada escolha de cálculo deve ficar salva na visualização, para todas as pessoas que a usam (RN908). | Exemplo: escolher Máximo em Pontos e recarregar a página: o Máximo continua, e o toast "Cálculo salvo na visualização Lista." aparece. | Essencial | Obrigatório |
| RF412 | Quem só usa deve ver os valores (RN907), sem "Calcular", sem o botão de calculadora e sem menu ao clicar no valor. | Exemplo: "Papel › Só usa" com Soma de Pontos salva: o valor à vista e nada para editar. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI401 | a análise de tarefas (`POST /ws/tasks/analytics`) | A Soma de Pontos sai da medida `points`, e a Média é a soma dividida pela contagem (medida `count`), com o `_where` e a visibilidade da lista. | Obrigatório |
| RI402 | a análise de tarefas (`POST /ws/tasks/analytics`) | Deve ganhar 2 medidas: o Mínimo e o Máximo de Pontos, com o `_where` e a visibilidade da lista. A tarefa "2. Totalizador no pé da coluna" do card "Pontos nas Tarefas Rápidas e totalizador no quadro" (https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE28D2535D28D84AB6815003B5C6736) depende das 2 para o Mínimo e o Máximo de Pontos no pé do quadro. | Obrigatório |
| RI403 | a contagem de tarefas que já existe | Preenchidos e Vazios de cada campo saem dela, com o filtro da tela e o filtro de campo vazio. | Obrigatório |
| RI404 | a configuração da visualização das Tarefas Rápidas (`config.totais` de `c_model_views`, modelo `tasks`) | Deve guardar `mostrar` e `tabela`, como na visualização de itens. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P401 | Pontos oferece também Preenchidos e Vazios? O protótipo mostra, mas toda tarefa tem pontos (o padrão é 0), e o épico de Pontos deixou as contagens fora. | redatora | Não: o menu de Pontos fica só com o grupo Número |
| S401 | A contagem de tarefas aceita o filtro de campo vazio em cada campo da tarefa. Confirmado para Responsável e Vencimento. | o dev, na contagem de tarefas | Campo sem o filtro fica só com as operações que a contagem aceita |
