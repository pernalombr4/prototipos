# 3. A tarefa de revisão

**Objetivo:** quem revisa abre a tarefa, confere o documento gerado, escolhe Aprovado ou Rejeitado e conclui; a tarefa
mostra o resultado.

**Depende de:** 1. Modo Manual e quem revisa.

**Onde vale:** a gaveta de tarefa, aba Tarefa, seção "Ação", aberta em Tarefas › Rápidas e em cada lugar que abre a
gaveta.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, botão "Tarefa de quem revisa" da barra
inferior.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN801 | Uma tarefa de revisão só pode ser concluída com uma decisão e, quando a decisão é Rejeitado, com o motivo. | Rejeitado sem motivo não conclui. | Obrigatório |

## O documento na seção Ação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF801 | A seção "Ação" da aba Tarefa deve mostrar o aviso "Revise o documento", com o texto "Confira o documento gerado. Ao concluir, o fluxo segue pela saída da opção escolhida.". | O aviso aparece no topo da seção "Ação". | Importante | Obrigatório |
| RF802 | Abaixo do aviso, a seção deve mostrar "Documento gerado" com a linha do arquivo: o nome, "Gerado em <data e hora> · <n> páginas" e os botões Visualizar e Baixar. | Exemplo: "Contrato CT-0142 Aurora Logística.pdf", "Gerado em 03/12/2026, 14:07 · 3 páginas". | Essencial | Obrigatório |
| RF803 | Quando o nó junta documentos, a linha do arquivo deve mostrar abaixo "Inclui no fim: <nome do arquivo juntado>". | Exemplo: "Inclui no fim: Proposta comercial aprovada.pdf". | Desejável | Desejável |
| RF804 | O botão Visualizar deve abrir o documento num modal por cima da gaveta, com as páginas em sequência e o nome do arquivo no título. | Exemplo: o modal mostra as 3 páginas do contrato. | Essencial | Obrigatório |
| RF805 | O botão Baixar deve baixar o arquivo gerado. | O arquivo baixado é o mesmo da linha. | Essencial | Obrigatório |

## A decisão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF806 | A seção deve mostrar o campo obrigatório "Aprovação", com as opções Aprovado e Rejeitado e o "?" com "Avalie o documento e selecione a opção desejada.". | As 2 opções aparecem desmarcadas na tarefa nova. | Essencial | Obrigatório |
| RF807 | Quando Rejeitado é marcado, a seção deve mostrar o campo obrigatório "Motivo", no editor de texto da descrição. | Marcar Rejeitado mostra o Motivo; marcar Aprovado esconde. | Essencial | Obrigatório |
| RF808 | Enquanto Rejeitado está marcado com o Motivo vazio, o campo Motivo deve mostrar "Motivo é obrigatório." (RN801). | A mensagem aparece abaixo do Motivo vazio. | Essencial | Obrigatório |
| RF809 | Se quem revisa clica em "Concluir tarefa" sem marcar a Aprovação, a tarefa deve mostrar "Aprovação é obrigatório." e não concluir (RN801). | A tarefa continua Pendente. | Essencial | Obrigatório |

## O resultado (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF810 | Quando quem revisa conclui a tarefa, a seção deve mostrar o aviso do resultado: "Aprovado por <nome> em <data e hora>. O fluxo seguiu pela saída Aprovado." ou "Rejeitado por <nome> em <data e hora>. O fluxo seguiu pela saída Rejeitado.". | Exemplo: Rejeitado mostra o aviso em vermelho, com o nome de quem revisou. | Importante | Obrigatório |
| RF811 | Depois da conclusão, a seção deve mostrar a Aprovação e o Motivo só para leitura, sem o rodapé de ações da gaveta. | Reabrir a tarefa concluída mostra a decisão sem permitir trocar. | Essencial | Obrigatório |
