# 5. Alguns itens: os filtros

**Objetivo:** quem monta o fluxo gera a tabela só com os itens que atendem a filtros, montados como na tela de itens da
categoria.

**Depende de:** 4. Tabela de itens.

**Onde vale:** campo Itens da Origem "Tabela de itens da categoria", no modal "Gerar documento"; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN301 | Um item entra na tabela só se atende a cada filtro. | Status "Ativo" e Valor mensal maior que 10.000: entra só o item que atende aos 2. | Obrigatório |
| RN302 | A tabela a seguir define os operadores de cada tipo de campo, com os rótulos da tela de itens da categoria. Política: Única. | Linha 3: o campo de data tem "A partir de" e "Até". | Obrigatório |

| Linha | Tipo de campo | Operadores |
|---|---|---|
| 1 | Texto | Igual, Diferente, Contém, Não contém |
| 2 | Número e moeda | Igual, Maior, Maior ou igual, Menor, Menor ou igual |
| 3 | Data | A partir de, Até |
| 4 | Lista e membro | Inclui um dos, Não inclui nenhum dos |

## Os filtros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF303 | Com "Alguns itens", o formulário deve mostrar os filtros, cada um com campo, operador e valor, o botão "Adicionar filtro" e a lixeira em cada linha. | Exemplo: 2 filtros aparecem ligados por "E". | Essencial | Obrigatório |
| RF304 | O campo do filtro deve listar os campos da categoria que a tela de itens deixa filtrar, sem os campos de anexo. | Exemplo: o campo "Documentos anexos" não aparece na lista. | Essencial | Obrigatório |
| RF305 | O operador deve listar os operadores do tipo do campo escolhido (RN302). | Exemplo: o campo Status lista "Inclui um dos" e "Não inclui nenhum dos". | Essencial | Obrigatório |
| RF306 | Quando o campo do filtro muda, o formulário deve marcar o 1º operador do tipo e limpar o valor. | Exemplo: trocar Status por Valor mensal marca "Igual" e limpa o valor. | Importante | Obrigatório |
| RF307 | O valor deve receber texto, número ou data conforme o tipo do campo e, nos campos de lista e de membro, a seleção de 1 ou mais opções. | Exemplo: o campo Status abre a lista de opções com seleção múltipla. | Essencial | Obrigatório |
| RF308 | O valor deve aceitar variável arrastada do painel Variáveis de Entrada, mostrada com o nome do campo e o X para tirar a variável. | Exemplo: a variável do responsável jurídico aparece com o nome e o X. | Importante | Obrigatório |
| RF309 | Abaixo dos filtros, o formulário deve mostrar "Hoje, <n> de <total> itens atendem aos filtros." e, quando algum valor é variável, "Com variável no valor, a quantidade de itens só se sabe na execução.". | Exemplo: "Hoje, 3 de 6 itens atendem aos filtros.". | Desejável | Desejável |
| RF310 | Se "Alguns itens" está marcado sem filtro completo, "Salvar e fechar" deve mostrar "Adicione ao menos 1 filtro completo: campo, operador e valor." e não salvar. | Exemplo: 1 filtro só com o campo escolhido mostra a mensagem. | Essencial | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF319 | Quando o nó executa com "Alguns itens", a execução deve trocar cada variável dos filtros pelo valor da execução e gerar 1 linha só por item que atende aos filtros (RN301). | Exemplo: 3 de 6 itens atendem; o arquivo tem 3 linhas. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI301 | Configuração do nó | Os filtros devem ser gravados no formato `{ field, op, value }` dos filtros por campo da visualização e dos parâmetros do nó CRUD, que o back-end já lê na consulta de itens. | Desejável |
