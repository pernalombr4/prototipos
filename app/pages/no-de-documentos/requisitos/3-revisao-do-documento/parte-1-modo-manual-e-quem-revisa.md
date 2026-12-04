# 1. Modo Manual e quem revisa

**Objetivo:** quem monta o fluxo escolhe o modo Manual e quem revisa; na execução, o nó gera o documento, cria a tarefa
de revisão e o fluxo segue pela saída da decisão.

**Onde vale:** seção Execução do modal "Gerar documento"; o card do nó no canvas; o painel Variáveis de Saída; a
execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## Modo de execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF701 | O modal deve mostrar a seção Execução depois de "Arquivo gerado" e, com o Formato PDF, de "Juntar documentos", com o campo "Modo de execução": "Automático", marcado no nó novo, e "Manual (tarefa de revisão)". | O nó novo mostra "Automático". | Essencial | Obrigatório |
| RF702 | Cada opção do "Modo de execução" deve ter o "?" com a ajuda do protótipo. | Exemplo: "Manual (tarefa de revisão)" explica que a pessoa escolhe Aprovar ou Rejeitar e que o fluxo segue pela saída da decisão. | Importante | Desejável |
| RF703 | Com o modo Manual, o formulário deve mostrar, abaixo do modo, os campos "Quem revisa" e "Instruções para quem revisa". | Os 2 campos aparecem ao marcar Manual e somem ao voltar para Automático. | Essencial | Obrigatório |

## Quem revisa e as instruções (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF704 | O campo "Quem revisa" deve listar os membros do workspace. | Exemplo: a lista mostra Rafaela Montes, Otávio Prado e Camila Duarte. | Essencial | Obrigatório |
| RF705 | O campo "Quem revisa" deve aceitar, no lugar do membro, uma variável com o e-mail de um membro do workspace arrastada do painel Variáveis de Entrada, mostrada com o nome do campo e o X para tirar a variável. | Exemplo: a variável do campo "Responsável jurídico" aparece com o nome do campo e o X. | Importante | Obrigatório |
| RF706 | Se o modo é Manual sem membro e sem variável em "Quem revisa", "Salvar e fechar" deve mostrar "Selecione quem revisa." e não salvar. | O modal continua aberto com a mensagem. | Essencial | Obrigatório |
| RF707 | O campo "Instruções para quem revisa" deve ser opcional, com o exemplo "Ex.: Confira valor, vigência e CNPJ antes de aprovar.". | O nó salva com o campo vazio. | Importante | Obrigatório |

## Saídas e variáveis (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF708 | Com o modo Manual, o card do nó no canvas deve mostrar as saídas Aprovado e Rejeitado (RN952). | O card mostra os 2 pontos de saída, cada um com o nome. | Essencial | Obrigatório |
| RF715 | Com o modo Manual, a seção Execução deve mostrar a instrução "O nó tem 2 saídas: Aprovado e Rejeitado.". | A instrução aparece abaixo do Modo de execução. | Desejável | Desejável |
| RF709 | Com o modo Manual, o painel Variáveis de Saída deve listar também "Decisão" (Texto), "Motivo da rejeição" (Texto), "Revisado por" (Membro) e "Decidido em" (Data). | As 4 variáveis aparecem só no modo Manual. | Essencial | Obrigatório |
| RF710 | Com o modo Manual, o resumo do card no canvas deve terminar com "<quem revisa> revisa e aprova.". | Exemplo: "Contrato de prestação de serviços em PDF. Rafaela Montes revisa e aprova.". | Desejável | Desejável |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF711 | Quando o nó executa no modo Manual, a execução deve gerar o documento e criar uma tarefa para quem revisa, ligada ao item do gatilho, com as instruções na Descrição. | Exemplo: Rafaela Montes recebe a tarefa em Tarefas › Rápidas, na coluna Pendente. | Essencial | Obrigatório |
| RF712 | Quando "Quem revisa" é uma variável, a execução deve atribuir a tarefa ao membro do workspace com o e-mail da variável. | Exemplo: o item com "Responsável jurídico" Camila Duarte cria a tarefa para Camila Duarte. | Importante | Obrigatório |
| RF713 | Enquanto a tarefa não é concluída, a execução do fluxo deve esperar no nó. | A execução mostra o nó em andamento até a conclusão da tarefa. | Essencial | Obrigatório |
| RF714 | Quando quem revisa conclui a tarefa, a execução deve seguir pela saída da decisão (RN951) e preencher as variáveis de saída da revisão. | Exemplo: Rejeitado com o motivo "Valor errado" segue pela saída Rejeitado, e "Motivo da rejeição" vale "Valor errado". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P701 | Se a variável de "Quem revisa" chega vazia ou com o e-mail de quem não é membro do workspace, a execução para com erro e diz o motivo? | produto | Uma linha de erro na execução. |
