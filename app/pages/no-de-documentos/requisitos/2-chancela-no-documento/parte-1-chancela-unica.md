# 1. Chancela única

**Objetivo:** quem monta o fluxo liga a chancela no nó, envia a imagem da empresa e escolhe o canto e o tamanho; o PDF
gerado sai com a imagem em cada página.

**Onde vale:** seção Chancela do modal "Gerar documento"; o card do nó no canvas; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## A seção Chancela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | Com o Formato PDF, o modal deve mostrar a seção Chancela por último, com a chave "Inserir chancela", desligada no nó novo. | O nó novo com o Formato PDF mostra a seção com a chave desligada. | Essencial | Obrigatório |
| RF602 | Enquanto o Formato não é PDF, o modal não deve mostrar a seção Chancela (RN931). | Exemplo: com o Formato XLSX, a seção não aparece. | Essencial | Obrigatório |
| RF603 | Com a chave ligada, o formulário deve mostrar os campos "Tipo de chancela", "Posição da chancela" e "Tamanho da chancela". | Os 3 campos aparecem abaixo da chave. | Essencial | Obrigatório |
| RF604 | O campo "Tipo de chancela" deve oferecer "Chancela única", com a ajuda "A mesma imagem em todas as páginas.". | A opção aparece na lista, com o "?". | Essencial | Obrigatório |
| RF605 | O campo "Posição da chancela" deve oferecer os 4 cantos, Inferior esquerdo, Inferior direito, Superior esquerdo e Superior direito, com Inferior direito marcado no nó novo. | O nó novo mostra "Inferior direito". | Essencial | Obrigatório |
| RF606 | Ao lado da posição, o formulário deve mostrar a miniatura de uma página com a chancela no canto escolhido. | Exemplo: trocar para Superior esquerdo move a chancela da miniatura para esse canto. | Desejável | Desejável |
| RF607 | O campo "Tamanho da chancela" deve oferecer "Automático (tamanho da imagem, até 80×80)", marcado no nó novo, e "Personalizado", que mostra Largura e Altura com a instrução "De 1 a 80." (RN933). | Exemplo: Personalizado mostra os 2 campos de número. | Essencial | Obrigatório |

## A imagem (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF608 | Com "Chancela única", o formulário deve mostrar o campo "Imagem da chancela", que recebe a imagem por clique ou arrastando, com a instrução "Imagem PNG ou JPEG, até 5 MB". | Exemplo: arrastar `chancela-juridico-aurora.png` mostra a imagem no campo. | Essencial | Obrigatório |
| RF609 | Se o arquivo enviado não é PNG nem JPEG ou passa de 5 MB, o campo deve recusar o arquivo e dizer o motivo. | Exemplo: um GIF é recusado. | Importante | Obrigatório |
| RF610 | Se a chancela única está ligada sem imagem, "Salvar e fechar" deve mostrar "Envie a imagem da chancela." e não salvar. | O modal continua aberto com a mensagem. | Essencial | Obrigatório |

## A aplicação no PDF (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF611 | Quando o nó executa com a chancela única, a execução deve aplicar a imagem no canto escolhido de cada página do PDF (RN932), no tamanho configurado (RN933). | Exemplo: PDF de 3 páginas com a chancela no canto inferior esquerdo das 3. | Essencial | Obrigatório |
| RF612 | Se a imagem da chancela não pode ser lida na execução, a execução do nó deve parar e dizer o motivo (RN934). | Exemplo: imagem apagada; a execução mostra o erro e não entrega o PDF. | Essencial | Obrigatório |
| RF613 | Com a chancela única ligada, o resumo do card no canvas deve terminar com "Com chancela única.". | Exemplo: "Contrato de prestação de serviços em PDF. Com chancela única.". | Desejável | Desejável |
