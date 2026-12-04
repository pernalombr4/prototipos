# 1. A origem no detalhe da tarefa

**Objetivo:** quem abre a tarefa criada por fluxo vê na sidebar do detalhe o fluxo, a execução e a etapa que a criaram, chega ao fluxo e à execução em 1 clique e sabe se o fluxo espera a tarefa.

**Onde vale:** Tarefas › Rápidas, detalhe da tarefa: a sidebar aberta e recolhida e o cabeçalho da aba Tarefa.

**Protótipo:** https://pernalombr4.github.io/prototipos/origem-da-tarefa/. Em "Abrir o caso": "A do develop" abre a tarefa com a execução em andamento; "Execução com erro", a da execução que parou; "Sidebar recolhida", o outro estado da sidebar; "Criada à mão", a tarefa sem origem.

## Fluxo, Execução e Etapa do Fluxo na sidebar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | Quando um fluxo criou a tarefa (RN901, RN902), a lista DETALHES da sidebar deve mostrar, logo depois de Ticket, os itens "Fluxo", "Execução" e "Etapa do Fluxo", com os ícones de fluxo, de executar e de camadas. | Tarefa "Entrar em contato com o cliente": Fluxo "Retorno ao cliente", Execução com a data e hora de início, Etapa do Fluxo "Ligar para o cliente". | Essencial | Obrigatório |
| RF002 | O nome do fluxo deve ser link para a página do fluxo (RN903). | O clique abre Spaceflows › Retorno ao cliente. O nome acessível do link é "Abrir o fluxo Retorno ao cliente". | Essencial | Obrigatório |
| RF003 | A Execução deve mostrar a data e hora de início da execução e o selo do status dela: "Em andamento", "Concluída" ou "Com erro". | Execução que espera a tarefa: data e hora e o selo "Em andamento". | Essencial | Obrigatório |
| RF004 | A data e hora da execução deve ser link para a execução (RN903). | O clique abre a execução, na aba Fluxo de Execução. O nome acessível do link é "Ver execução". | Essencial | Obrigatório |
| RF005 | O botão de copiar da Execução deve copiar o código da execução, que a aba Execuções do fluxo lista em Referência. | Copiar e colar dá "MKHmJOPChceuAxzBKK" no exemplo do protótipo, e o toast de cópia de hoje aparece. | Importante | Desejável |
| RF006 | O nome do fluxo e o da etapa que não cabem devem cortar em 1 linha, como os outros valores da lista, e mostrar o valor inteiro ao passar o mouse. | Fluxo "Onboarding de novo colaborador com checklist de acessos, equipamentos e treinamentos obrigatórios" corta na sidebar e aparece inteiro no passar do mouse. | Importante | Desejável |
| RF007 | Na tarefa criada à mão, a sidebar deve ficar como hoje, sem os 3 itens (RN901). | Tarefa "Atualizar a planilha de metas do trimestre": a lista vai de Ticket a Responsável. | Essencial | Obrigatório |

## Sidebar recolhida e cabeçalho (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF011 | Com a sidebar recolhida, a coluna de ícones deve mostrar os 3 ícones da origem, na cor da marca e na ordem da sidebar aberta, com o rótulo e o valor de cada um ao passar o mouse. | Passar o mouse no ícone de fluxo mostra "Fluxo: Retorno ao cliente". | Importante | Obrigatório |
| RF012 | Com a sidebar recolhida, o cabeçalho da aba Tarefa deve mostrar a linha "Fluxo", com o ícone de fluxo e o nome do fluxo como link para a página dele (RN903), depois de Vencimento e Reference. | Sidebar recolhida: o cabeçalho mostra "Fluxo Retorno ao cliente"; o clique abre a página do fluxo. Com a sidebar aberta, o cabeçalho não aparece, como hoje. | Importante | Obrigatório |

## Aviso embaixo da lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF021 | Enquanto a tarefa não está concluída e a execução está em andamento, a sidebar deve mostrar embaixo da lista DETALHES o aviso "O fluxo espera esta tarefa. Ao concluir, ele segue para a próxima etapa." | Tarefa pendente com a execução em andamento: o aviso aparece. Tarefa concluída: o aviso some. | Importante | Obrigatório |
| RF022 | Quando a execução parou com erro, a sidebar deve mostrar embaixo da lista DETALHES o aviso "O fluxo parou com erro numa etapa depois desta. A tarefa não muda." | Tarefa "Pedir ao cliente a avaliação do atendimento", concluída, com a execução "Com erro": o aviso de erro aparece. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI001 | `GET /workflows/nodes/:id`, com o id do `node_execution` da tarefa | Devolve o nó executado, com a etapa (`node.data.label`) e a execução (`workflow_execution`: status, reference, created_at e o id do fluxo). A tarefa com `node_execution` vazio é a criada à mão (RN901). | Obrigatório |
| RI002 | Leitura do fluxo pelo id que a execução devolve | Devolve o nome e o ícone do fluxo para a sidebar e o cabeçalho. | Obrigatório |
