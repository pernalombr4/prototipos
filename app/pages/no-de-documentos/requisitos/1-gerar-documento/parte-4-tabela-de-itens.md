# 4. Tabela de itens

**Objetivo:** quem monta o fluxo gera um arquivo com 1 linha por item de uma categoria, nas colunas e na ordem
escolhidas.

**Depende de:** 1. O nó e o formulário; 2. Arquivo gerado.

**Onde vale:** seção "De onde vem o documento" do modal "Gerar documento", com a Origem "Tabela de itens da categoria";
a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN303 | Um arquivo da tabela de itens tem até 5.000 linhas. | Uma categoria com 6.000 itens não cabe num arquivo. | Obrigatório |

## Categoria e itens (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | Com a Origem "Tabela de itens da categoria", o formulário deve mostrar os campos Categoria, Itens, Colunas e "Ordenar por". | Os 4 campos aparecem abaixo da Origem. | Essencial | Obrigatório |
| RF302 | O campo Itens deve ter 2 opções, "Todos os itens" e "Alguns itens", com "Todos os itens" marcado no nó novo. | O nó novo com essa origem mostra "Todos os itens". | Essencial | Obrigatório |

## Colunas e ordem (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF311 | O campo Colunas deve listar os campos da categoria sem os de anexo, com seleção de 1 ou mais campos, na ordem em que são escolhidos. | Exemplo: escolher Cliente e depois Número do contrato põe Cliente na 1ª coluna. | Essencial | Obrigatório |
| RF312 | O rodapé da lista de Colunas deve mostrar a contagem "<n> de <total> selecionadas" e os botões "Limpar" e "Selecionar todos". | Exemplo: "Selecionar todos" marca as 8 colunas, e a contagem mostra "8 de 8 selecionadas". | Importante | Obrigatório |
| RF313 | Se a lista de Colunas está vazia, "Salvar e fechar" deve mostrar "Selecione ao menos 1 coluna." e não salvar. | O modal continua aberto com a mensagem. | Essencial | Obrigatório |
| RF314 | O campo "Ordenar por" deve listar os campos da categoria. | Exemplo: a lista mostra Número do contrato, Cliente e Valor mensal. | Importante | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF315 | Quando o nó executa, a execução deve gerar 1 linha por item da categoria, com as colunas na ordem escolhida. | Exemplo: 6 itens na categoria; o arquivo tem 6 linhas e as 4 colunas. | Essencial | Obrigatório |
| RF318 | A execução deve pôr as linhas na ordem do campo de "Ordenar por". | Exemplo: "Ordenar por" Número do contrato põe CT-0140 antes de CT-0142. | Importante | Obrigatório |
| RF316 | Em XLSX, a execução deve gerar a planilha com o nome de cada coluna na 1ª linha. | A 1ª linha da planilha tem os nomes dos campos. | Essencial | Obrigatório |
| RF317 | Em PDF e DOCX, a execução deve gerar a tabela com o nome da categoria como título e a contagem de itens abaixo dele. | Exemplo: "Contratos" e "6 itens" acima da tabela. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | O campo Categoria lista todas as categorias do workspace ou só a do gatilho? | produto | O RF301. |
| P302 | "Ordenar por" é sempre crescente, ou o campo ganha a escolha de crescente e decrescente? | produto | O RF318. |
| P303 | Quando a categoria passa de 5.000 itens, a execução corta nas 5.000 primeiras linhas ou para com erro? | produto | A RN303. |
