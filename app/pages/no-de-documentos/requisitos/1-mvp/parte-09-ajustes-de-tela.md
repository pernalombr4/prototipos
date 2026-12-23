# 9. Aprovação: ajustes de tela

**Objetivo:** quem aprova sabe o que conferir e o que acontece depois da decisão, e quem monta o fluxo acha o item vinculado junto da definição da tarefa. Só tela, com o que o produto já tem.

**Onde vale:** o modal do nó Aprovação (Configurações › Estrutura › Spaceflow › um fluxo); a tarefa que o nó cria, na seção Ação.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Aprovação e, na barra da base, "Tarefa de quem aprova" com "Sem arquivo".

## O aviso na Ação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF351 | A seção Ação da tarefa de aprovação deve mostrar, acima da decisão, o aviso "Confira a descrição da tarefa", com o texto "Em seguida, informe se você aprova ou rejeita. Ao concluir a tarefa, o fluxo segue pela saída da opção escolhida.". | O aviso aparece na tarefa pendente e na tarefa em andamento. | Importante | Obrigatório |
| RF352 | Quando a tarefa é concluída, o aviso deve sair da tela. | A tarefa aprovada mostra só a decisão e o resultado. | Importante | Obrigatório |

## O nó Aprovação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF353 | O campo "Vincular um item a esta tarefa?" deve ficar em "Definição da Tarefa", antes de "Tempo de conclusão da tarefa", e sair de "Permissões e Responsabilidade da Tarefa". | O campo aparece 1 vez no modal. | Importante | Obrigatório |
| RF354 | O campo deve manter o nome, a ajuda, as opções e o valor já salvo. | Exemplo: um nó salvo com o item do gatilho abre com o mesmo item. | Essencial | Obrigatório |
| RF355 | O painel "Dados de Saída" da Aprovação deve mostrar "Concluído por" na lista do nó, com o valor que hoje fica dentro do grupo Tarefa. | A variável se arrasta sem abrir o grupo. | Desejável | Opcional |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P351 | Os nós Formulário, Tarefa, Operações CRUD, Start e Assinatura usam o mesmo formulário de tarefa. O campo muda de lugar também neles, para as telas ficarem iguais? | produto | O RF353. |
| P352 | O aviso aparece também na tarefa externa, aberta por quem não é membro? | produto | O RF351. |
