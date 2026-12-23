# 12. Carimbar arquivos: imagem sem relação com chancela

**Objetivo:** quem monta o fluxo aplica um logotipo ou um selo que não é chancela, mesmo sem a opção de carimbo personalizado.

**Depende de:** 6. Carimbar arquivos: o nó e a chancela do workspace.

**Onde vale:** seção "Carimbo" do modal do nó Carimbar arquivos; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Carimbar arquivos, campo "Origem da imagem".

## A origem da imagem (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF281 | A seção "Carimbo" deve ter o campo "Origem da imagem", com "Chancela" e "Imagem", cada opção com a ajuda dela. | Escolher Imagem troca o campo Chancela pelo campo Imagem. | Essencial | Obrigatório |
| RF282 | O nó novo deve começar em Chancela com a opção "Habilitar carimbo personalizado em documentos" ligada, e em Imagem com a opção desligada. | Exemplo: com a opção desligada, o nó novo mostra o campo Imagem. | Importante | Obrigatório |
| RF283 | Enquanto a opção está desligada, Chancela deve aparecer na lista com cadeado, sem poder ser escolhida, e com a dica de onde ativar a opção. | A dica cita Configurações, na seção Sistema. | Importante | Obrigatório |

## O campo Imagem (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF284 | O campo "Imagem" deve aceitar 1 imagem PNG ou JPEG de até 5 MB, enviada do computador, ou 1 variável de arquivo. | Exemplo: enviar o logotipo esconde a área de envio. | Essencial | Obrigatório |
| RF285 | Se o arquivo não é PNG nem JPEG ou passa de 5 MB, o campo deve recusar o arquivo e mostrar "Envie uma imagem PNG ou JPEG de até 5 MB.". | Exemplo: um GIF é recusado. | Importante | Obrigatório |
| RF286 | Se o campo está vazio, "Salvar e fechar" deve mostrar "Envie a imagem ou arraste a variável com ela." e manter o modal aberto. | O erro aparece no campo Imagem. | Essencial | Obrigatório |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF287 | A execução deve aplicar a imagem do campo em cada arquivo, como aplica a chancela. | Exemplo: o logotipo sai no canto escolhido de cada página. | Essencial | Obrigatório |
| RF288 | Se a variável chega vazia ou com um arquivo que não é PNG nem JPEG, a execução deve parar no nó e mostrar o motivo (RN905). | Exemplo: a variável traz um PDF. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P281 | Se a variável traz mais de 1 imagem, a execução usa a 1ª ou para? | produto | O RF287. |
