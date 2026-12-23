# 17. Modelo no nó: tabela de itens

**Objetivo:** quem monta o fluxo põe no texto uma tabela com os itens de uma categoria, 1 linha por item.

**Depende de:** 14. Modelo no nó: o texto com variáveis.

**Onde vale:** campo "Texto do documento" do nó Gerar PDF, botão "Inserir tabela de itens"; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Gerar PDF, com "Modelo montado neste nó", botão "Inserir tabela de itens".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN571 | Um item entra na tabela só se atende a cada filtro. | Status "Ativo" e Valor mensal maior que 10.000: entra só o item que atende aos 2. | Obrigatório |
| RN572 | Uma tabela tem até 5.000 linhas. | Uma categoria com 6.000 itens não cabe na tabela. | Obrigatório |
| RN573 | A tabela a seguir define os operadores de cada tipo de campo, com os rótulos da tela de itens. Política: Única. | O campo de data tem "Maior ou igual" e "Menor ou igual". | Obrigatório |

| Linha | Tipo de campo | Operadores |
|---|---|---|
| 1 | Texto | Igual, Diferente, Contém, Não contém |
| 2 | Número e moeda | Igual, Maior, Maior ou igual, Menor, Menor ou igual |
| 3 | Data | Maior ou igual, Menor ou igual |
| 4 | Lista e membro | Inclui um dos, Não inclui nenhum dos |

## Montar a tabela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF571 | O botão "Inserir tabela de itens" deve abrir um modal com Categoria, Itens, Colunas e "Ordenar por". | O modal abre por cima do nó. | Essencial | Obrigatório |
| RF572 | O campo Itens deve oferecer "Todos os itens", marcado no início, e "Alguns itens", que mostra filtros com campo, operador e valor (RN571, RN573). | Exemplo: "Alguns itens" mostra a linha de campo, operador e valor. | Essencial | Obrigatório |
| RF573 | O valor de um filtro deve aceitar variável do fluxo. | Exemplo: Cliente igual ao cliente do item do gatilho. | Importante | Obrigatório |
| RF574 | O campo Colunas deve listar os campos da categoria, menos os de anexo, e criar 1 coluna por campo, na ordem da escolha. | Exemplo: escolher Cliente e depois Status põe Cliente na 1ª coluna. | Essencial | Obrigatório |
| RF575 | Se falta coluna, ou se "Alguns itens" não tem filtro completo, "Salvar tabela" deve mostrar o erro do campo e manter o modal aberto. | Exemplo: "Selecione ao menos 1 coluna.". | Essencial | Obrigatório |
| RF576 | No texto, a tabela deve aparecer com as colunas, 2 linhas de exemplo e os botões para configurar e remover. | Exemplo: "Contratos, 4 colunas, 1 filtro". | Importante | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF577 | O documento deve trazer a tabela com o nome dos campos na 1ª linha e 1 linha por item, na ordem do campo de "Ordenar por". | Exemplo: 6 contratos geram 6 linhas, por número do contrato. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P571 | Com mais de 5.000 itens, a tabela corta nas 5.000 primeiras linhas ou a execução para com o motivo? | produto | A RN572. |
| P572 | A ordem é só crescente, ou o campo ganha a escolha entre crescente e decrescente? | produto | O RF577. |
