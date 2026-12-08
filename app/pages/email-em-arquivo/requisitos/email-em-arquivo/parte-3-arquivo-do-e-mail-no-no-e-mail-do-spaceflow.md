# 3. Arquivo do e-mail no nó E-mail do Spaceflow

**Objetivo:** o nó E-mail gera o arquivo do e-mail enviado e o grava numa variável de saída, que os próximos nós do fluxo usam.

**Depende de:** 1. Exportar pela tela E-mails Enviados.

**Onde vale:** editor do Spaceflow, modal do nó E-mail e card do nó no canvas; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/email-em-arquivo/. Na barra de baixo, "Nó E-mail no Spaceflow": o modal abre na seção Arquivo do e-mail.

## A seção Arquivo do e-mail (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | O modal do nó E-mail deve ter a seção "Arquivo do e-mail" depois de Anexos, com o texto "Gera o arquivo do e-mail enviado e o grava na variável de saída arquivo do nó, no formato {id, name, url, mime}.". | O modal mostra a seção abaixo de Anexos. | Essencial | Obrigatório |
| RF202 | A seção deve ter o campo "Gerar arquivo do e-mail", com Não gerar, PDF, PNG e JPEG, e "Não gerar" escolhido no nó novo e em cada nó que já existe. | Fluxo antigo aberto depois da entrega: o nó E-mail mostra "Não gerar". | Essencial | Obrigatório |
| RF203 | Cada opção de "Gerar arquivo do e-mail" deve ter o "?" com o texto de ajuda do protótipo. | Passar o mouse no "?" de PDF mostra a ajuda do PDF. | Desejável | Desejável |
| RF204 | Com um formato escolhido, a seção deve mostrar o campo "Nome do arquivo", que aceita texto e variável, com a extensão do formato ao lado. | Exemplo: "Comprovante {{ trigger.item.reference }}" em PDF; o campo mostra ".pdf" ao lado. | Essencial | Obrigatório |
| RF205 | Quando o Nome do arquivo fica vazio, o arquivo deve sair com o nome padrão, conforme RN912. | Campo vazio, assunto "Notificação de vencimento", envio em 2026-12-08: "Notificação de vencimento_2026-12-08.pdf". | Essencial | Obrigatório |
| RF206 | Com um formato escolhido, a seção deve listar "Na saída do nó" as variáveis do arquivo, do nome do arquivo, do link do arquivo e do status do envio, em ordem fixa, cada uma com a chave da variável. | A lista mostra as 4 variáveis, sem controle de ordenar. | Importante | Obrigatório |
| RF207 | O botão "Ver exemplo do arquivo" deve abrir a prévia do arquivo no formato escolhido, com o cabeçalho e o corpo de um envio deste fluxo. | Clique em "Ver exemplo do arquivo": abre a prévia em PDF com um envio do fluxo. | Desejável | Opcional |
| RF208 | Com "Não gerar", a seção deve mostrar só o campo "Gerar arquivo do e-mail". | Nó com "Não gerar": nenhum campo novo aparece abaixo. | Essencial | Obrigatório |
| RF217 | Com "Não gerar", a execução do nó deve concluir quando o e-mail entra na fila, como hoje. | Nó com "Não gerar": a execução conclui sem esperar o envio sair. | Essencial | Obrigatório |

## A execução do nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF209 | Quando o nó tem um formato escolhido, a execução deve esperar o e-mail chegar ao status Enviado antes de gerar o arquivo e concluir o nó. | Exemplo: nó em PDF; a execução mostra o nó em andamento até o e-mail sair, e o arquivo mostra Status "Enviado". | Essencial | Obrigatório |
| RF210 | Quando o e-mail chega ao status Enviado, o sistema deve gerar o arquivo e gravar na variável de saída arquivo do nó o objeto {id, name, url, mime}, no formato do documento assinado do nó Assinatura. | Exemplo: a execução mostra em arquivo o name "Notificação de vencimento_2026-12-08.pdf" e o mime "application/pdf". | Essencial | Obrigatório |
| RF211 | Se o envio do e-mail falha, o nó deve terminar com erro, sem gerar o arquivo, como o nó termina hoje com erro de envio. | E-mail com destinatário recusado: o nó fica com erro, e a variável arquivo fica vazia. | Essencial | Obrigatório |
| RF213 | O rodapé do arquivo gerado pelo nó deve dizer "por fluxo <nome do fluxo>", conforme RN909. | Fluxo "Aviso de vencimento de contrato": "por fluxo Aviso de vencimento de contrato". | Importante | Obrigatório |

## Onde a variável de saída entra (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF214 | A variável arquivo do nó E-mail deve ser aceita em cada lugar que hoje aceita o documento assinado do nó Assinatura: Anexos de outro nó E-mail, campo de arquivo no nó CRUD e documento do nó Assinatura. | Exemplo: nó CRUD grava {{ nodes.email_1.arquivo }} no campo Comprovantes de envio; o item mostra o PDF no campo. | Essencial | Obrigatório |

## O card do nó no canvas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF216 | Com um formato escolhido, o card do nó E-mail no canvas deve mostrar o selo do formato (PDF, PNG ou JPEG) e o rótulo "Arquivo do e-mail" na saída. | Nó em PDF: o card mostra o selo "PDF", e a saída diz "Arquivo do e-mail". | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Quanto tempo o nó espera o e-mail sair antes de terminar com erro? | Dev e produtos | RF209 ganha o limite de espera |
| S1 | As chaves nodes.email_1.arquivo e nodes.email_1.status do protótipo são sugestão; o dev escolhe a chave, desde que siga o padrão das saídas dos outros nós. | Dev | Só o nome da chave |
| P2 | Se a geração do arquivo falha depois de o e-mail sair, o nó termina com erro (e o e-mail continua enviado) ou conclui com a variável arquivo vazia? | Produtos | Novo requisito na execução do nó |
| S2 | A variável arquivo aparece no seletor de variáveis dos nós seguintes, como as saídas dos outros nós. | Dev | RF214 depende do seletor |
