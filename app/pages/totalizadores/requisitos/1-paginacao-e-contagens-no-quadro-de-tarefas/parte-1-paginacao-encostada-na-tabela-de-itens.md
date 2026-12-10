# 1. Paginação encostada na tabela de itens

**Objetivo:** a tabela de itens termina na última linha, e a paginação começa logo abaixo, sem a tira vazia de 8 px
entre as 2.

**Onde vale:** Categorias › <categoria>, visualização em tabela da tela nova de itens: a paginação de baixo
("Mostrando 1 a 10 de N resultados").

**Protótipo:** https://pernalombr4.github.io/prototipos/totalizadores/. Abre na tabela Carteira; na barra do protótipo,
"Cálculos › Desligados" mostra a tabela como ela é hoje, sem a linha de totais.

## Paginação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | Na tabela de itens, a paginação deve encostar na última linha da tabela, sem a margem de cima. | Exemplo: categoria com 32 itens, página 1: a borda de cima da paginação fica colada à borda de baixo da 10ª linha, sem tira vazia. O mesmo com 1 página só. | Importante | Obrigatório |
| RF002 | Entre a última linha da tabela e a paginação, a tela deve mostrar 1 borda só. | Exemplo: entre a 10ª linha e "Mostrando 1 a 10 de 32 resultados" aparece 1 linha de borda, no tema claro e no escuro. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | A tabela de Tarefas Rápidas tem a mesma margem acima da paginação? | o dev, na tela de Tarefas › Rápidas em tabela | Se tiver, RF001 e RF002 valem também para ela |
