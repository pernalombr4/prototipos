# 3. Planilha montada no nó

**Objetivo:** quem monta o fluxo cria as colunas no próprio nó, com dados de qualquer nó anterior.

**Depende de:** 1. O nó com o relatório da categoria.

**Onde vale:** seção "Dados da planilha" do modal do nó Gerar planilha; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Gerar planilha, com a origem "Planilha montada neste nó".

## A origem e as linhas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF661 | A seção deve começar pelo campo obrigatório "Origem da planilha", com "Relatório da categoria" e "Planilha montada neste nó", cada opção com a ajuda dela. | O nó novo mostra o campo vazio. | Essencial | Obrigatório |
| RF662 | Com "Planilha montada neste nó", o modal deve mostrar o campo "Linhas da planilha", com "1 linha por execução" marcada, e o campo Colunas. | Trocar a origem troca os campos. | Essencial | Obrigatório |

## As colunas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF663 | Cada coluna deve ter um nome e um valor, que aceita texto, variáveis arrastadas de nós anteriores ou os 2 juntos. | Exemplo: "Cliente" com a variável Razão social do Operações CRUD. | Essencial | Obrigatório |
| RF664 | Quando uma variável é solta na área do fim da lista, o nó deve criar 1 coluna com o nome e o valor da variável. | Exemplo: soltar "Mês de referência" cria a coluna de mesmo nome. | Essencial | Obrigatório |
| RF665 | "Adicionar coluna" deve criar 1 coluna vazia. | A coluna aparece no fim da lista. | Importante | Obrigatório |
| RF666 | Quando a variável é solta no valor de uma coluna sem nome, a coluna deve receber o nome da variável. | Exemplo: soltar "CNPJ" nomeia a coluna "CNPJ". | Desejável | Desejável |
| RF667 | O menu ⋮ de cada coluna, à esquerda, deve oferecer "Mover para cima", "Mover para baixo" e "Remover coluna". | Na 1ª coluna, "Mover para cima" fica desligado. | Importante | Obrigatório |
| RF668 | Se a variável é arquivo, item ou lista, a coluna deve recusar a variável e mostrar "Este campo não aceita arquivo, item nem lista.". | Exemplo: soltar "Documentos anexos" mostra o aviso. | Importante | Obrigatório |
| RF669 | Se não há coluna, ou se há coluna sem nome ou sem valor, "Salvar e fechar" deve mostrar o erro e manter o modal aberto. | Exemplo: "Informe o nome e o valor de todas as colunas.". | Essencial | Obrigatório |
| RF670 | O card do nó deve mostrar a quantidade de colunas e o que cada linha representa. | Exemplo: "6 colunas, 1 linha por execução.". | Desejável | Desejável |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF671 | Com "1 linha por execução", a planilha deve ter o nome das colunas na 1ª linha e 1 linha com os valores da execução. | Exemplo: contrato, cliente e mês de referência, de 3 nós, na mesma linha. | Essencial | Obrigatório |
