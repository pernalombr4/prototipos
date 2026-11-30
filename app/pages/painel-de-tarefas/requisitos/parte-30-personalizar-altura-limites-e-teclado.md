# 30. Personalizar: altura, limites e teclado

**Objetivo:** o membro ajusta a altura do painel dentro dos limites de cada um, muda o tamanho pelo teclado e desfaz o arraste com Esc.

**Onde vale:** a grade de painéis de Tarefas › Painel, no modo "Personalizar".

**Já existe:** o modo "Personalizar", com arrastar o painel, mudar a largura pelo canto e mover o painel em foco pelas setas.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN653 | Cada painel tem a largura e a altura mínima e máxima dele, em colunas e linhas da grade de 12 colunas. | Um número vai de 2 a 4 colunas; Tempo médio de duração, de 5 a 12. Os limites de cada painel estão no protótipo. | Obrigatório |

## Tamanho e teclado (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF669 | O membro deve poder mudar a altura de um painel pelo canto inferior direito, dentro da altura mínima e máxima do painel (RN653). | Exemplo: puxar o canto para baixo deixa Tarefas por responsável mais alto, até o limite dele. | Desejável | Desejável |
| RF670 | A largura de cada painel deve ficar dentro da largura mínima e máxima do painel (RN653). | Exemplo: um número não passa de 4 colunas. | Desejável | Desejável |
| RF656 | Com o canto de tamanho em foco, as setas devem mudar o tamanho do painel, dentro dos limites dele (RN653). | Exemplo: a seta para a direita alarga o painel em 1 coluna, e o leitor de tela anuncia "<painel>: <w> colunas por <h> linhas". | Desejável | Desejável |
| RF657 | A tecla Esc durante o arraste deve devolver o painel para onde estava. | O painel volta à posição de antes do arraste. | Desejável | Opcional |
