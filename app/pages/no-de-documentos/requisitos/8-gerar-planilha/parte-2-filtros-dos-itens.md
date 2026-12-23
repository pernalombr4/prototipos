# 2. Filtros dos itens

**Objetivo:** quem monta o fluxo gera a planilha só com os itens que atendem a filtros, montados como na tela de itens.

**Depende de:** 1. O nó com o relatório da categoria.

**Onde vale:** campo Itens da seção "Dados da planilha" do modal do nó Gerar planilha; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Gerar planilha, com a origem "Relatório da categoria" e Itens em "Alguns itens".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN631 | Um item entra na planilha só se atende a cada filtro. | Status "Ativo" e Valor mensal maior que 10.000: entra só o item que atende aos 2. | Obrigatório |
| RN632 | A tabela a seguir define os operadores de cada tipo de campo, com os rótulos da tela de itens. Política: Única. | O campo de data tem "Maior ou igual" e "Menor ou igual". | Obrigatório |

| Linha | Tipo de campo | Operadores |
|---|---|---|
| 1 | Texto | Igual, Diferente, Contém, Não contém |
| 2 | Número e moeda | Igual, Maior, Maior ou igual, Menor, Menor ou igual |
| 3 | Data | Maior ou igual, Menor ou igual |
| 4 | Lista e membro | Inclui um dos, Não inclui nenhum dos |

## Os filtros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF631 | O campo Itens deve oferecer "Todos os itens", marcado no nó novo, e "Alguns itens", que mostra os filtros. | Trocar para "Alguns itens" mostra a área de filtros. | Essencial | Obrigatório |
| RF632 | Cada filtro deve ter campo, operador e valor, com "Adicionar filtro" e a lixeira por linha. | Exemplo: 2 filtros aparecem ligados por "E". | Essencial | Obrigatório |
| RF633 | O campo do filtro deve listar os campos da categoria, menos os de anexo, e o operador, os do tipo do campo (RN632). | Exemplo: Status oferece "Inclui um dos". | Essencial | Obrigatório |
| RF634 | Quando o campo do filtro muda, o filtro deve marcar o 1º operador do tipo e limpar o valor. | Exemplo: trocar Status por Valor mensal limpa o valor. | Importante | Obrigatório |
| RF635 | O valor deve aceitar texto, número ou data, conforme o campo, a seleção de opções nos campos de lista e de membro, e variável arrastada. | Exemplo: Cliente igual à variável Cliente do Start. | Essencial | Obrigatório |
| RF636 | Abaixo dos filtros, o nó deve mostrar quantos itens atendem hoje e, com variável no valor, que a quantidade só se sabe na execução. | Exemplo: "Hoje, 3 de 6 itens atendem aos filtros.". | Desejável | Desejável |
| RF637 | Se "Alguns itens" não tem filtro completo, "Salvar e fechar" deve mostrar "Adicione ao menos 1 filtro completo: campo, operador e valor." e manter o modal aberto. | Exemplo: 1 filtro sem valor. | Essencial | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF638 | A execução deve trocar cada variável dos filtros pelo valor dela e gerar 1 linha por item que atende aos filtros (RN631). | Exemplo: 3 de 6 itens atendem, e a planilha tem 3 linhas de itens. | Essencial | Obrigatório |
