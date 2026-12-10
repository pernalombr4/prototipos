# 2. Totalizador no pé da coluna

**Objetivo:** quem acompanha o quadro vê a carga de cada coluna em pontos, sem somar cartão por cartão.

**Onde vale:** Tarefas › Rápidas, quadro: o pé de cada coluna e a engrenagem "Mais opções" da barra.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. No pé de cada coluna, "Adicionar cálculo" e o clique num cálculo configuram a coluna; "Mais opções › Mostrar cálculos" liga e desliga todos. No andaime, "Cálculos" mostra o quadro com cálculos, ligado sem cálculo e desligado. É o mesmo totalizador do protótipo https://pernalombr4.github.io/prototipos/totalizadores/, que leva o recurso às tabelas e ao kanban de itens.

**Depende de:** 2 tarefas do card "[G10] Totalizadores nas tabelas e no kanban de itens" (https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE640FBDEA2BCF4EB592DA7E278AEF1):

- "1. Linha de totais na tabela de itens", que cria a chave `totais` na configuração da visualização: sem ela, os cálculos de cada coluna e "Mostrar cálculos" não ficam guardados (RF116);
- "3. Linha de totais na tabela de Tarefas Rápidas", que cria o Mínimo e o Máximo de Pontos na análise de tarefas. Soma e Média não dependem dela: a análise já devolve a contagem e a soma dos pontos.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | Só quem pode configurar as Tarefas Rápidas configura os cálculos. Enquanto o papel não tem a permissão Configurar das Tarefas Rápidas, quem configura é o Proprietário do workspace. | O membro sem a permissão vê os totais, sem menu no pé e sem a engrenagem. | Obrigatório |
| RN102 | Cada coluna tem os seus cálculos, até 3, e eles valem para todas as pessoas que usam a visualização. Uma coluna pode ter cálculo e a vizinha não. | Soma de Pontos só na coluna Bloqueada: as outras 3 colunas sem total. | Obrigatório |
| RN103 | O total cobre todas as tarefas da coluna que passam no filtro e na pesquisa da tela, e não só os cartões carregados. O número vem da análise de tarefas, com o mesmo filtro e a mesma visibilidade da lista. O quadro inteiro pede os números numa chamada só, com a união dos cálculos das colunas. | Coluna com 120 tarefas e 50 carregadas: a soma conta as 120. | Obrigatório |
| RN104 | "Mostrar cálculos" desligado esconde os cálculos de todas as colunas sem apagá-los. Desligado, nenhuma coluna guarda espaço para o pé. | Desligar e ligar de novo: os mesmos cálculos voltam. | Obrigatório |

## Configurar os cálculos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF105 | O quadro deve vir sem cálculo em cada visualização, com "Mostrar cálculos" ligado. | Abrir o quadro pela 1ª vez como quem configura: cada coluna termina em "+ Adicionar cálculo". | Essencial | Obrigatório |
| RF106 | No quadro, a barra deve ter a engrenagem "Mais opções" para quem configura as Tarefas Rápidas (RN101), com o item "Mostrar cálculos", marcado. A barra das Tarefas Rápidas não tem engrenagem hoje; ela entra igual à da tela de itens. | "Papel › Membro": a barra sem a engrenagem. | Essencial | Obrigatório |
| RF107 | Na coluna sem cálculo, quem configura deve ver "+ Adicionar cálculo" no pé, numa linha de texto pequeno. O clique abre o menu com o título "Coluna <nome>", a opção "Aplicar a todas as colunas" (desligada a cada vez que o menu abre) e as operações. | Clicar em "+ Adicionar cálculo" na coluna Bloqueada: "Coluna Bloqueada", "Aplicar a todas as colunas" desligado, Soma, Média, Mínimo e Máximo. | Essencial | Obrigatório |
| RF111 | O clique num cálculo do pé deve abrir o menu com "Coluna <nome>", "Aplicar a todas as colunas", as operações com a atual marcada, "Adicionar cálculo" (enquanto a coluna tem menos de 3) e "Remover cálculo". | Clicar em "Média · Pontos" na coluna Pendente: Média marcada, "Adicionar cálculo" e "Remover cálculo". | Essencial | Obrigatório |
| RF112 | A Operação deve oferecer Soma, Média, Mínimo e Máximo, sobre o campo Pontos. A mesma operação não se repete na coluna. | Média numa coluna com 4 tarefas e 10 pontos: "2,5". | Essencial | Obrigatório |
| RF108 | Com "Aplicar a todas as colunas" desligado, adicionar, trocar a operação e remover devem valer só para a coluna do menu. | Remover na coluna Pendente: só ela perde o cálculo, com o toast "Cálculo removido da coluna Pendente."; adicionar Soma na Bloqueada: "Cálculo salvo na coluna Bloqueada.". | Essencial | Obrigatório |
| RF118 | Com "Aplicar a todas as colunas" ligado, a ação deve valer para o quadro: adicionar põe o cálculo em toda coluna que ainda não o tem e tem espaço; trocar substitui aquele cálculo em todas as colunas e o põe nas que não o tinham; remover tira aquele cálculo de todas. | Ligar a opção e adicionar Média: as 4 colunas com "Média · Pontos" e o toast "Cálculo salvo em todas as colunas.". | Essencial | Obrigatório |
| RF109 | Desmarcar "Mostrar cálculos" deve tirar o pé de todas as colunas, sem espaço vazio; marcar de novo traz os mesmos cálculos (RN104). | Desmarcar: nenhuma coluna com pé e o toast "Cálculos ocultos na visualização Tarefas Rápidas."; marcar: "Cálculos visíveis na visualização Tarefas Rápidas.". | Importante | Obrigatório |
| RF110 | Quem não configura as Tarefas Rápidas (RN101) deve ver os totais das colunas que têm cálculo, sem menu, e nenhum pé nas colunas sem cálculo. | "Papel › Membro" com Soma só na Bloqueada: só a Bloqueada com total, sem "Adicionar cálculo" nem engrenagem. | Essencial | Obrigatório |
| RF116 | Os cálculos de cada coluna e "Mostrar cálculos" devem ficar guardados na visualização do quadro e valer ao abrir a tela de novo. Coluna nova (status novo) nasce sem cálculo. | Salvar Média na coluna Concluída e recarregar a página: a coluna continua com Média. | Essencial | Obrigatório |

## Total da coluna (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O pé de cada coluna deve mostrar, para cada cálculo, o rótulo e o valor, calculado sobre todas as tarefas da coluna que passam no filtro e na pesquisa (RN103). | Coluna com tarefas de 10, 5 e 2 pontos: "Soma · Pontos 17". | Essencial | Obrigatório |
| RF102 | Quando os cartões da coluna mudam (criar, mover, filtrar, pesquisar ou alterar os pontos), o sistema deve atualizar o valor. | Mover a tarefa de 10 pontos de Pendente para Em andamento: Pendente cai 10, e Em andamento sobe 10. | Essencial | Obrigatório |
| RF103 | Na coluna sem tarefas, a Soma deve mostrar 0, e a Média, o Mínimo e o Máximo devem mostrar "--". | Coluna sem tarefas, com Soma e Média: "0" e "--". | Importante | Obrigatório |
| RF113 | O rótulo de cada linha deve ser "<Operação> · Pontos". | Média na coluna: "Média · Pontos". | Importante | Obrigatório |
| RF114 | O valor deve sair sem símbolo de moeda e sem casas decimais, salvo a Média, com até 2 casas. | Média de 7 pontos em 3 tarefas: "2,33". | Importante | Obrigatório |
| RF117 | Ao passar o mouse ou focar o valor, uma dica deve dizer sobre quantas tarefas ele foi calculado. | Coluna com 6 tarefas, Soma: "Soma de 6 valores preenchidos.". | Desejável | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI101 | a análise de tarefas (`POST /ws/tasks/analytics`) | A Soma sai da medida `points` e a Média é a soma dividida pela medida `count`, agrupadas pelo status da coluna, com o filtro e a visibilidade da lista. O Mínimo e o Máximo de Pontos usam as 2 medidas novas da tarefa "3. Linha de totais na tabela de Tarefas Rápidas" do card "[G10] Totalizadores nas tabelas e no kanban de itens". | Obrigatório |
| RI102 | a configuração da visualização das Tarefas Rápidas (`config.totais` de `c_model_views`, modelo `tasks`) | Deve guardar `mostrar` e `quadro` (a lista de cálculos de cada coluna, com o status como chave: `{ "pending": [{ "campo": "points", "operacao": "soma" }] }`), na chave `totais` que a tarefa "1. Linha de totais na tabela de itens" do card "[G10] Totalizadores nas tabelas e no kanban de itens" cria. Hoje o schema da visualização descarta chave que não conhece. | Obrigatório |
