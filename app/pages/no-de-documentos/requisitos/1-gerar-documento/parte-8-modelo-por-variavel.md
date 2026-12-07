# 8. Modelo por variável

**Objetivo:** quem monta o fluxo escolhe o modelo de documento pelo valor de um campo do item, e o mesmo fluxo gera o documento de cada idioma, filial ou produto sem 1 ramo por valor.

**Onde vale:** seção "De onde vem o documento" do modal "Gerar documento", com a Origem "Modelo de documento da categoria"; o card do nó no canvas; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, cenário "Automático, modelo e chancela por variável".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN231 | No modelo por variável, o valor da variável é comparado com o nome dos Templates de Documentos da categoria, sem diferenciar maiúscula de minúscula. | O valor "contrato de prestação de serviços em espanhol" usa o modelo Contrato de prestação de serviços em espanhol. | Obrigatório |
| RN232 | Um valor vazio ou que não é o nome de um modelo da categoria interrompe a execução do nó com o motivo, e o arquivo não sai. | O campo do item traz "Contrato de locação", que não é modelo da categoria: a execução para e diz o motivo. | Obrigatório |

## Como escolher o modelo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF231 | Com a Origem "Modelo de documento da categoria", o formulário deve mostrar o campo "Como escolher o modelo" acima do modelo, com "Modelo fixo" marcado no nó novo. | O nó novo mostra "Modelo fixo". | Essencial | Obrigatório |
| RF232 | O campo deve oferecer "Modelo fixo", com a ajuda "O mesmo modelo em toda execução.", e "Modelo por variável", com a ajuda "O valor de uma variável indica o modelo. Serve para ter 1 modelo por idioma, filial, produto ou qualquer outro critério.". | As 2 opções aparecem, cada uma com o "?". | Essencial | Obrigatório |
| RF233 | Com "Modelo fixo", o formulário deve mostrar o campo Modelo, com a lista dos Templates de Documentos da categoria e o botão "Abrir o modelo". | O campo Modelo aparece como no nó sem a escolha. | Essencial | Obrigatório |

## A variável (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF234 | Com "Modelo por variável", o formulário deve mostrar o campo "Variável com o nome do modelo" no lugar do campo Modelo, que recebe a variável arrastada do painel Variáveis de Entrada, com a instrução "O valor precisa ser o nome de um modelo da categoria, como as opções de um campo de lista.". | Exemplo: arrastar o campo Modelo do contrato mostra `{{nodes.trig.modelo_do_contrato}}` e o nome do campo ao lado. | Essencial | Obrigatório |
| RF235 | Abaixo do campo, o formulário deve mostrar o aviso "Se o valor não for o nome de um modelo da categoria, a execução para e informa o motivo. As variáveis são conferidas em cada modelo na execução.". | O aviso aparece abaixo do campo. | Importante | Obrigatório |
| RF236 | Com a variável preenchida, o formulário deve mostrar o quadro "Exemplo com os itens da categoria", com a referência dos 3 primeiros itens e o valor da variável em cada um. | Exemplo: CT-0142 → Contrato de prestação de serviços; CT-0143 → Contrato de prestação de serviços em espanhol. | Importante | Desejável |
| RF237 | No exemplo, o valor que não é o nome de um modelo da categoria deve aparecer com o ícone de alerta e "(Nenhum modelo com esse nome)" (RN231). | Exemplo: um item com "Contrato de locação" mostra o alerta. | Importante | Desejável |
| RF238 | Se o modelo por variável está escolhido sem variável, "Salvar e fechar" deve mostrar "Arraste a variável com o nome do modelo." e não salvar. | O modal continua aberto com a mensagem no campo. | Essencial | Obrigatório |
| RF239 | Com o modelo por variável, o resumo do card no canvas deve começar com "Modelo pelo campo <campo>, em <formato>.". | Exemplo: "Modelo pelo campo Modelo do contrato, em PDF.". | Desejável | Desejável |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF240 | Quando o nó executa com o modelo por variável, a execução deve gerar o documento com o modelo da categoria cujo nome é o valor da variável no item (RN231), preenchido com os campos do item como no modelo fixo. | Exemplo: o item CT-0143, com Contrato de prestação de serviços em espanhol, gera o contrato em espanhol. | Essencial | Obrigatório |
| RF241 | Se o valor da variável está vazio ou não é o nome de um modelo da categoria, a execução do nó deve parar e dizer o motivo (RN232). | Exemplo: o item traz Contrato de locação; a execução mostra o erro e não entrega o arquivo. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P231 | O modelo por variável casa pelo nome exato do modelo. Vale ter, no lugar, uma tabela "valor do campo → modelo", que aceita rótulos diferentes dos nomes? | produto | A RN231 e o RF240. |
