# 2. Outros campos no pé do quadro de Tarefas Rápidas

**Objetivo:** quem acompanha o quadro de Tarefas Rápidas conta, no pé de cada coluna, quantas tarefas têm ou não
responsável e vencimento, junto com os cálculos sobre Pontos.

**Depende de:** a tarefa "2. Totalizador no pé da coluna" do card "Pontos nas Tarefas Rápidas e totalizador no quadro" (https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE28D2535D28D84AB6815003B5C6736): o pé, o menu de cada cálculo, "Adicionar cálculo", "Aplicar a todas as colunas" e a configuração guardada
por coluna.

**Onde vale:** Tarefas › Rápidas, visualização em quadro (kanban): o pé de cada coluna, o menu de cada cálculo e o menu
"Adicionar cálculo".

**Protótipo:** https://pernalombr4.github.io/prototipos/totalizadores/. Na barra do protótipo, "Ir para › Tarefas
Rápidas (kanban)"; clicar num cálculo do pé ou em "Adicionar cálculo" abre a lista de campos.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | Só quem pode configurar as Tarefas Rápidas edita os cálculos do pé. Enquanto o papel não tem a permissão Configurar das Tarefas Rápidas, quem configura é o Proprietário do workspace. | O membro sem a permissão vê os totais, sem menu e sem "Adicionar cálculo". | Obrigatório |
| RN102 | Preenchidos é o número de tarefas da coluna com o campo preenchido. Vazios é o número de tarefas da coluna sem valor no campo. | Coluna com 6 tarefas, 2 sem responsável: "Preenchidos · Responsável 4" e "Vazios · Responsável 2". | Obrigatório |
| RN103 | A contagem cobre todas as tarefas da coluna que passam no filtro e na pesquisa da tela, e não só os cartões carregados. | Coluna com 120 tarefas e 50 carregadas: Vazios conta sobre as 120. | Obrigatório |

## Campos do pé (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | A lista de campos de "Adicionar cálculo" e o submenu "Campo" do menu de cada cálculo devem trazer, além de Pontos, cada campo da tarefa que o quadro mostra. | Exemplo: clicar em "Adicionar cálculo" na coluna Pendente mostra Nome, Status, Responsável, Prioridade, Pontos e Vencimento, cada um com as operações dele. | Essencial | Obrigatório |
| RF102 | Cada campo que não é Pontos deve oferecer só as operações do grupo Contagem: Preenchidos e Vazios (RN102). | Exemplo: o submenu de Responsável mostra "Contagem" com Preenchidos e Vazios, sem Soma e sem Média. | Essencial | Obrigatório |
| RF103 | O pé deve mostrar o cálculo de contagem com o rótulo "<Operação> · <Campo>" e o valor em número inteiro. | Exemplo: "Vazios · Responsável" e "2". | Essencial | Obrigatório |
| RF104 | Quando a pessoa troca o campo de um cálculo e a operação atual não vale para o campo novo, o sistema deve usar a 1ª operação do campo novo. | Exemplo: "Soma · Pontos", Campo › Responsável: vira "Preenchidos · Responsável". | Importante | Obrigatório |
| RF105 | Quando uma tarefa da coluna muda (criar, mover, atribuir responsável, mudar o vencimento, filtrar ou pesquisar), o sistema deve recalcular cada contagem do pé. | Exemplo: atribuir responsável à tarefa sem responsável da coluna Pendente: "Vazios · Responsável" cai de 2 para 1. | Essencial | Obrigatório |
| RF106 | Ao passar o mouse ou focar o valor de uma contagem, uma dica deve dizer sobre quantas tarefas a contagem foi feita. | Exemplo: coluna com 6 tarefas: "Contado sobre 6 linhas.". | Desejável | Desejável |
| RF107 | Quem não configura as Tarefas Rápidas (RN101) deve ver as contagens do pé, sem menu. | Exemplo: membro sem a permissão, com "Vazios · Responsável" salvo: vê "Vazios · Responsável 2" e o clique não abre menu. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI101 | a contagem de tarefas que já existe | Preenchidos e Vazios saem dela, com o filtro e a pesquisa da tela, o status da coluna e o filtro de campo vazio, na mesma visibilidade da lista. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | Status e Nome entram na lista? Status é o campo da coluna (Vazios dá sempre 0), e Nome é obrigatório. | redatora | Sim: a lista fica como no protótipo. Não: a lista leva só os campos que podem ficar vazios |
| S101 | A contagem de tarefas aceita o filtro de campo vazio em cada campo da tarefa. Confirmado para Responsável e Vencimento. | o dev, na contagem de tarefas | Campo sem o filtro sai da lista de RF101 até a contagem aceitar |
