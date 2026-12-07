# 3. Chancela do usuário

**Objetivo:** quem monta o fluxo escolhe a chancela do usuário, e o PDF gerado sai com a chancela cadastrada em Gestão de Membros para quem disparou o fluxo.

**Onde vale:** seção Chancela do modal "Gerar documento", com o Modo de execução Automático; o card do nó no canvas; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, cenário "Automático, com chancela", Tipo de chancela "Chancela do usuário".

## O tipo Chancela do usuário (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF651 | O campo "Tipo de chancela" deve oferecer também "Chancela do usuário", com a ajuda "A chancela cadastrada em Gestão de Membros para quem disparou o fluxo.". | A opção aparece na lista, com o "?". | Essencial | Obrigatório |
| RF652 | Com "Chancela do usuário", o formulário deve mostrar o aviso "Fluxo disparado por webhook ou agendamento não tem quem disparou. Nesse caso, a execução para com erro e diz o motivo." no lugar do campo "Chancela", e manter os campos Páginas, Posição e Tamanho. | O aviso aparece, e o campo "Chancela" some. | Importante | Obrigatório |
| RF653 | Com a chancela do usuário ligada, o resumo do card no canvas deve terminar com "Com a chancela de quem disparou.", e com "Chancela somente na última página." quando as páginas são só a última. | Exemplo: "Contrato de prestação de serviços em PDF. Com a chancela de quem disparou.". | Desejável | Desejável |

## A aplicação no PDF (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF654 | Quando o nó executa com a chancela do usuário, a execução deve aplicar a chancela que Gestão de Membros guarda para quem disparou o fluxo, no canto, no tamanho e nas páginas do nó (RN932). | Exemplo: Rafaela Montes cria o item; o PDF sai com a chancela dela na última página. | Essencial | Obrigatório |
| RF655 | Se quem disparou o fluxo não tem chancela cadastrada, a execução do nó deve parar e dizer o motivo (RN934). | Exemplo: Otávio Prado, sem chancela, cria o item; a execução mostra o erro e não entrega o PDF. | Essencial | Obrigatório |
| RF656 | Se um webhook ou um agendamento disparou o fluxo, a execução do nó com a chancela do usuário deve parar e dizer o motivo (RN934). | Exemplo: um fluxo agendado mostra o erro na execução. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P651 | No fluxo sem quem disparou (webhook ou agendamento), o nó para com erro, como no nó de Assinatura eletrônica, ou usa uma chancela do cadastro? | produto | O RF652 e o RF656. |
| P652 | O tamanho vem do nó ou do tamanho que Gestão de Membros guarda para o membro, como na tarefa do fluxo antigo? | produto e time técnico | O RF654. |
