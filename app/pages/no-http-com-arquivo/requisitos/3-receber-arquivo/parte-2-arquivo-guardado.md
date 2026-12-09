# 2. Arquivo guardado no workspace

**Objetivo:** quando a resposta da API é um arquivo, o nó Requisição HTTP guarda o arquivo no workspace, com o nome escolhido, e os nós seguintes o usam. Na execução, quem acompanha o fluxo vê o arquivo e abre.

**Depende de:** 1. Formato da resposta e saída.

**Onde vale:** a aba Resposta do modal do nó Requisição HTTP, com o Formato da resposta "Automático" ou "Arquivo"; o painel do nó na execução.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-http-com-arquivo/, "Proposta" e "Abrir: receber arquivo" na barra de baixo; "Execução" e a lista de cenários para o arquivo e os erros.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN601 | O nome do arquivo guardado é, nesta ordem: o "Nome do arquivo" do nó; o nome que a API envia; "resposta" e a data. A extensão vem do tipo do arquivo. | "Nome do arquivo" vazio e a API envia `certidao.pdf`: o arquivo se chama `certidao.pdf`. | Obrigatório |
| RN602 | Um arquivo da resposta só pode ser guardado se tiver até 50 MB. | Um PDF de 72,4 MB não é guardado. | Obrigatório |

## Configuração no nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | Com "Automático", a aba Resposta deve mostrar abaixo da frase da saída o título "Quando a resposta for um arquivo" e o campo "Nome do arquivo". | Exemplo: "Automático" mostra o título e o campo; "Dados" não mostra. | Essencial | Obrigatório |
| RF602 | Com "Arquivo", a aba Resposta deve mostrar os campos "Nome do arquivo" e "Tipos aceitos". | Exemplo: "Arquivo" mostra os 2 campos. | Essencial | Obrigatório |
| RF603 | O "Nome do arquivo" deve aceitar texto e variável, sem a extensão, e mostrar a ajuda com o texto do protótipo e o limite de RN602. | Exemplo: `certidao-{{nodes.trig.numero_do_processo}}` guarda `certidao-0004512-33.2026.8.26.0100.pdf`. | Essencial | Obrigatório |
| RF604 | "Tipos aceitos" deve ser uma lista de escolha múltipla com "PDF", "Imagem (PNG, JPEG)", "Word (DOCX)" e "Qualquer arquivo". | Exemplo: PDF e Imagem escolhidos ao mesmo tempo. | Essencial | Obrigatório |
| RF605 | "Qualquer arquivo" não pode ficar marcado junto de outro tipo: o último escolhido desmarca o outro lado. | Exemplo: com PDF marcado, escolher "Qualquer arquivo" deixa só "Qualquer arquivo"; escolher PDF depois deixa só PDF. | Importante | Desejável |

## Na execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF606 | Quando a resposta é um arquivo (RN901), o nó deve guardar o arquivo no workspace com o nome de RN601 e terminar com o status concluído. | Exemplo: a API responde um PDF; o arquivo `certidao-0004512-33.2026.8.26.0100.pdf` fica guardado no workspace. | Essencial | Obrigatório |
| RF607 | A saída do nó deve trazer o arquivo guardado em `response_data`, com id, nome, endereço, tipo, extensão e tamanho, como a variável "Arquivo da resposta". | Exemplo: `response_data` traz `name: certidao-0004512-33.2026.8.26.0100.pdf`, `mime: application/pdf` e o tamanho em bytes. | Essencial | Obrigatório |
| RF608 | O nó CRUD deve aceitar o "Arquivo da resposta" como valor de um campo de arquivo do item. | Exemplo: o CRUD seguinte grava a certidão no campo "Certidão" do item. | Essencial | Obrigatório |
| RF612 | O nó E-mail deve aceitar o "Arquivo da resposta" como anexo. | Exemplo: o e-mail seguinte sai com a certidão em PDF anexada. | Importante | Obrigatório |
| RF609 | O painel do nó na execução deve mostrar a seção "ARQUIVO DA RESPOSTA", com o nome, o tipo, o tamanho e o botão "Abrir". | Exemplo: a seção mostra `certidao-0004512-33.2026.8.26.0100.pdf`, `application/pdf` e o tamanho, e "Abrir" abre o arquivo. | Importante | Obrigatório |

## Erros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF610 | Se o formato é "Arquivo" e a resposta tem um tipo fora dos "Tipos aceitos", o nó deve parar com erro, não guardar nada e mostrar "A resposta não é um arquivo", com o tipo recebido e o tipo esperado. | Exemplo: "Tipos aceitos" PDF e a API responde `application/json`; o aviso diz "A API respondeu com application/json, e este nó espera um arquivo PDF. Nada foi guardado no workspace." | Essencial | Obrigatório |
| RF611 | Se o arquivo da resposta passa do limite de RN602, o nó deve parar com erro, não guardar nada e mostrar "Arquivo acima do limite", com o tamanho e o limite. | Exemplo: PDF de 72,4 MB; o aviso diz "O arquivo da resposta tem 72,4 MB, e o limite é 50 MB. Nada foi guardado no workspace." | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P601 | O limite é 50 MB, o valor da configuração do admin, que hoje não é aplicado no nó? Hoje o servidor tem 2 limites diferentes, 30 MB e 200 MB. | produto e time técnico | RN602 muda o número. |
| P602 | A execução mostra a prévia do PDF e da imagem, além de "Abrir"? | produto | Novo RF na seção "ARQUIVO DA RESPOSTA". |
| P603 | O arquivo guardado fica ligado ao item do fluxo ou solto no workspace até um nó gravá-lo num campo? | time técnico | RF606 diz onde o arquivo fica. |
