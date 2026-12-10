# 2. Totalizador no pé da coluna

**Objetivo:** quem acompanha o quadro vê a carga de cada coluna em pontos, sem somar cartão por cartão.

**Onde vale:** Tarefas › Rápidas, quadro: o botão "Totalizador" da barra, o modal "Totalizador do quadro" e o pé de cada coluna.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. O botão "Totalizador" da barra abre o modal; os cálculos salvos aparecem no pé de todas as colunas. É o mesmo totalizador do protótipo https://pernalombr4.github.io/prototipos/totalizadores/, que leva o recurso às tabelas e ao kanban de itens.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | Só quem pode configurar as Tarefas Rápidas configura o totalizador. Enquanto o papel não tem a permissão Configurar das Tarefas Rápidas, quem configura é o Proprietário do workspace. | O membro sem a permissão vê os totais, sem o botão "Totalizador". | Obrigatório |
| RN102 | Os cálculos são do quadro: valem para todas as colunas e para todas as pessoas que usam a visualização. Nenhuma coluna tem configuração própria. | Soma de Pontos salva: as 4 colunas mostram "Soma · Pontos". | Obrigatório |
| RN103 | O total cobre todas as tarefas da coluna que passam no filtro e na pesquisa da tela, e não só os cartões carregados. O número vem da análise de tarefas, com o mesmo filtro e a mesma visibilidade da lista. | Coluna com 120 tarefas e 50 carregadas: a soma conta as 120. | Obrigatório |

## Configurar o totalizador (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF105 | O quadro deve vir sem cálculo em cada visualização. | Abrir o quadro pela 1ª vez: as colunas sem pé. | Essencial | Obrigatório |
| RF106 | No quadro, a barra deve mostrar o botão "Totalizador" para quem configura as Tarefas Rápidas (RN101). | "Papel › Membro": a barra sem o botão. | Essencial | Obrigatório |
| RF107 | O botão "Totalizador" deve abrir o modal "Totalizador do quadro", com a descrição "Os cálculos aparecem no pé de cada coluna, para todas as pessoas que usam esta visualização.", a lista de cálculos (Campo e Operação, com o botão de remover), "Adicionar cálculo", a prévia na coluna Pendente, "Cancelar" e "Salvar". | Clicar em "Totalizador" num quadro sem cálculo: o modal com "Nenhum cálculo. Adicione um para mostrar o total no pé de cada coluna.". | Essencial | Obrigatório |
| RF111 | "Adicionar cálculo" deve incluir uma linha com Campo Pontos e Operação Soma, até 3 linhas; com 3, o botão fica desabilitado e o modal mostra "O quadro aceita até 3 cálculos.". | Adicionar 3 vezes: 3 linhas e o botão desabilitado. | Essencial | Obrigatório |
| RF112 | A Operação deve oferecer Soma, Média, Mínimo e Máximo, sobre o campo Pontos. | Média numa coluna com 4 tarefas e 10 pontos: "2,5". | Essencial | Obrigatório |
| RF108 | Ao salvar com 1 cálculo ou mais, o pé de cada coluna deve mostrar 1 linha por cálculo para cada pessoa que usa a visualização. | Salvar Soma de Pontos: as 4 colunas com "Soma · Pontos" e o valor, e o toast "Totalizador salvo no quadro.". | Essencial | Obrigatório |
| RF109 | Ao salvar sem cálculo, o pé das colunas deve sumir para cada pessoa que usa a visualização. | Remover o último cálculo e salvar: nenhum pé e o toast "Totalizador desligado no quadro.". | Importante | Obrigatório |
| RF110 | Quem não configura as Tarefas Rápidas (RN101) deve ver os totais e nada para configurar. | "Papel › Membro" com Soma de Pontos salva: os 4 totais, sem o botão "Totalizador". | Essencial | Obrigatório |
| RF116 | Os cálculos devem ficar guardados na visualização do quadro e valer ao abrir a tela de novo. | Salvar Média de Pontos e recarregar a página: as colunas continuam com Média. | Essencial | Obrigatório |

## Total da coluna (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O pé de cada coluna deve mostrar, para cada cálculo, o rótulo e o valor, calculado sobre todas as tarefas da coluna que passam no filtro e na pesquisa (RN103). | Coluna com tarefas de 10, 5 e 2 pontos: "Soma · Pontos 17". | Essencial | Obrigatório |
| RF102 | Quando os cartões da coluna mudam (criar, mover, filtrar, pesquisar ou alterar os pontos), o sistema deve atualizar o valor. | Mover a tarefa de 10 pontos de Pendente para Em andamento: Pendente cai 10, e Em andamento sobe 10. | Essencial | Obrigatório |
| RF103 | Na coluna sem tarefas, a Soma deve mostrar 0, e a Média, o Mínimo e o Máximo devem mostrar "--". | Coluna sem tarefas, com Soma e Média: "0" e "--". | Importante | Obrigatório |
| RF113 | O rótulo de cada linha deve ser "<Operação> · Pontos". | Média salva: "Média · Pontos". | Importante | Obrigatório |
| RF114 | O valor deve sair sem símbolo de moeda e sem casas decimais, salvo a Média, com até 2 casas. | Média de 7 pontos em 3 tarefas: "2,33". | Importante | Obrigatório |
| RF117 | Ao passar o mouse ou focar o valor, uma dica deve dizer sobre quantas tarefas ele foi calculado. | Coluna com 6 tarefas, Soma: "Soma de 6 valores preenchidos.". | Desejável | Desejável |
