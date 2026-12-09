# 4. Chancela por variável

**Objetivo:** quem monta o fluxo escolhe a chancela pelo valor de um campo do item, e o mesmo fluxo aplica a chancela de cada filial, idioma ou área sem 1 ramo por valor.

**Onde vale:** seção Chancela do modal "Gerar documento"; o card do nó no canvas; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, cenário "Automático, modelo e chancela por variável".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN938 | Na chancela por variável, o valor da variável é comparado com o nome das chancelas do workspace do cadastro, sem as dos membros (RN939), sem diferenciar maiúscula de minúscula. | O valor "filial bogotá" aplica a chancela Filial Bogotá. | Obrigatório |

## A variável (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF671 | O campo "Tipo de chancela" deve oferecer também "Chancela por variável", com a ajuda "O valor de uma variável indica qual chancela do cadastro usar.". | A opção aparece na lista, com o "?". | Essencial | Obrigatório |
| RF672 | Com "Chancela por variável", o formulário deve mostrar o campo "Variável com o nome da chancela", que recebe a variável arrastada do painel Variáveis de Entrada, com a instrução "O valor precisa ser o nome de uma chancela do cadastro, como as opções de um campo de lista.". | Exemplo: arrastar o campo Chancela do contrato mostra `{{nodes.trig.chancela_do_contrato}}` e o nome do campo ao lado. | Essencial | Obrigatório |
| RF673 | Abaixo do campo, o formulário deve mostrar o aviso "Se o valor não for o nome de uma chancela do cadastro, a execução para e informa o motivo.". | O aviso aparece abaixo do campo. | Importante | Obrigatório |
| RF674 | Com a variável preenchida, o formulário deve mostrar o quadro "Exemplo com os itens da categoria", com a referência dos 3 primeiros itens e o valor da variável em cada um. | Exemplo: CT-0142 → Jurídico Aurora; CT-0143 → Filial Buenos Aires; CT-0144 → Filial Bogotá. | Importante | Desejável |
| RF675 | No exemplo, o valor que não é o nome de uma chancela do cadastro deve aparecer com o ícone de alerta e "(Nenhuma chancela com esse nome)" (RN938). | Exemplo: um item com "Filial Lima" mostra o alerta. | Importante | Desejável |
| RF676 | Se a chancela por variável está ligada sem variável, "Salvar e fechar" deve mostrar "Arraste a variável com o nome da chancela." e não salvar. | O modal continua aberto com a mensagem no campo. | Essencial | Obrigatório |
| RF677 | Com a chancela por variável ligada, o resumo do card no canvas deve terminar com "Chancela pelo campo <campo>.", e com "Chancela somente na última página." quando as páginas são só a última. | Exemplo: "Modelo pelo campo Modelo do contrato, em PDF. Chancela pelo campo Chancela do contrato. Chancela somente na última página.". | Desejável | Desejável |

## A aplicação no PDF (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF678 | Quando o nó executa com a chancela por variável, a execução deve aplicar a chancela do cadastro cujo nome é o valor da variável no item (RN938), na posição, no tamanho e nas páginas do nó. | Exemplo: o item CT-0144, com Filial Bogotá, gera o PDF com a chancela Filial Bogotá. | Essencial | Obrigatório |
| RF679 | Se o valor da variável está vazio ou não é o nome de uma chancela do cadastro, a execução do nó deve parar e dizer o motivo (RN934). | Exemplo: o item traz Filial Lima; a execução mostra o erro e não entrega o PDF. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P933 | A chancela por variável casa pelo nome exato da chancela. Vale ter, no lugar, uma tabela "valor do campo → chancela", que aceita rótulos diferentes dos nomes? | produto | A RN938 e o RF678. |
