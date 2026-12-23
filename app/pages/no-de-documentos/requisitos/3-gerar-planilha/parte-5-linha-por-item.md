# 5. 1 linha por item de uma categoria

**Objetivo:** quem monta o fluxo gera 1 linha por item de uma categoria, com os campos do item e dados do fluxo lado a lado.

**Depende de:** 2. Filtros dos itens; 3. Planilha montada no nó.

**Onde vale:** campo "Linhas da planilha" do modal do nó Gerar planilha; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Gerar planilha, com "1 linha por item de uma categoria".

## Os itens (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF711 | "Linhas da planilha" deve oferecer "1 linha por item de uma categoria", que mostra Categoria, Itens, com os filtros, e "Ordenar por". | Escolher a opção mostra os 3 campos. | Essencial | Obrigatório |
| RF712 | O campo "Campos da categoria" deve listar os campos da categoria, menos os de anexo, com busca, e criar 1 coluna por campo marcado. | Exemplo: marcar Cliente e Status cria as 2 colunas. | Essencial | Obrigatório |
| RF713 | Os campos marcados e as colunas devem mudar juntos: desmarcar o campo remove a coluna, e remover a coluna desmarca o campo. | Exemplo: remover a coluna Status desmarca Status. | Importante | Obrigatório |
| RF714 | O valor da coluna que vem da categoria deve aparecer só para leitura, com "Campo da categoria <categoria>". O nome da coluna pode mudar. | Exemplo: a coluna Cliente vira "Contratante" e mantém o valor. | Importante | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF715 | A planilha deve ter 1 linha por item escolhido, na ordem de "Ordenar por", com as variáveis do fluxo repetidas em cada linha. | Exemplo: 6 contratos geram 6 linhas, com a data da execução em cada uma. | Essencial | Obrigatório |
