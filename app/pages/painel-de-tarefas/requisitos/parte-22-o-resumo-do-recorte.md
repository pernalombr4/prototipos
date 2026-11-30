# 22. O resumo do recorte

**Objetivo:** o gestor vê, ao lado da tabela, de onde a lista saiu, com o número, o período, os filtros e a regra da conta.

**Depende de:** 21. A lista do recorte em tabela.

**Onde vale:** a coluna à esquerda da tabela da lista lateral.

**Já existe:** a lista lateral não tem resumo.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## O resumo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF053 | À esquerda da tabela, a lista deve mostrar o resumo do recorte: o nome do painel, o número do recorte, o selo "Agora" ou "No período" e as linhas de detalhe do painel clicado. | Exemplo: Vencidas mostra o selo "Agora" e as linhas "Das abertas", "Há mais de 7 dias" e "Há até 7 dias". As linhas de cada painel estão no protótipo. | Essencial | Obrigatório |
| RF054 | O selo "No período" do resumo deve vir com o nome do período escolhido. | Exemplo: "No período" e "Últimos 30 dias". | Importante | Obrigatório |
| RF055 | O resumo deve mostrar os filtros ligados no painel quando a lista abriu. | Exemplo: com "Últimos 30 dias" e "Carla Nunes", o resumo mostra os 2 em "Filtros". | Importante | Obrigatório |
| RF056 | O resumo deve ter o (i) "Como calculamos" do painel de onde a lista saiu. | O texto é o mesmo do (i) do painel. | Importante | Obrigatório |
| RF057 | O clique no limite entre o resumo e a tabela deve recolher o resumo num trilho de ícones. | Recolhido, cada ícone mostra o rótulo e o valor ao passar o mouse. | Importante | Desejável |
| RF058 | Com o resumo recolhido, o clique no limite deve expandir o resumo de novo. | O trilho de ícones sai, e o resumo volta ao lado da tabela. | Importante | Desejável |
| RF059 | Arrastar o limite entre o resumo e a tabela deve mudar a largura do resumo. | O resumo alarga e estreita junto com o ponteiro. | Desejável | Opcional |
| RF060 | A largura do resumo escolhida pelo membro deve valer na próxima lista que o membro abrir. | Exemplo: o resumo alargado continua largo ao abrir a lista de A vencer. | Desejável | Opcional |
