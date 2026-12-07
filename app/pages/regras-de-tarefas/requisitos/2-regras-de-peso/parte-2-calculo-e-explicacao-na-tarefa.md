# 2. Cálculo e explicação na tarefa

**Objetivo:** toda tarefa rápida nova recebe os pontos das regras do workspace, e quem olha o quadro entende de onde saiu o número sem abrir as regras.

**Depende de:** 1. Regras de pontuação do workspace.

**Onde vale:** a criação de tarefa rápida (modal "Nova tarefa", API e Spaceflow), o selo de pontos do cartão e o painel da tarefa.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. Passe o mouse no selo de pontos de um cartão; abra o cartão para ver "Como a pontuação foi calculada"; "Nova tarefa" mostra o cálculo ao trocar a Prioridade.

## Cálculo na criação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | Quando uma tarefa rápida é criada sem número de pontos informado, o sistema deve gravar os pontos calculados pelas regras do workspace (RN951 a RN958). | Tarefa de chamado de cliente VIP 3, Urgente e Bug, com as regras do exemplo: 11 pontos. | Essencial | Obrigatório |
| RF602 | Quando a tarefa é criada com número de pontos informado, o sistema deve gravar esse número, sem o cálculo. | "Nova tarefa" com Pontos 7 digitado: 7 pontos, "Definido à mão.". | Essencial | Obrigatório |
| RF603 | Se uma regra aponta para campo removido, para relação sem item ou para campo vazio, o sistema deve criar a tarefa com as outras regras, sem erro (RN957, RN958). | Tarefa sem item com 9 regras sobre o item: criada com os pontos base. | Essencial | Obrigatório |
| RF604 | O sistema deve gravar na tarefa, junto com os pontos, a explicação do cálculo: a origem, os pontos base, cada regra atendida com o peso e o ajuste de mínimo, máximo ou 0. | A tarefa de 11 pontos guarda base 1, Tier VIP 3 +3, Prioridade validada Urgente +2 e Tipo validado Bug +5. | Essencial | Obrigatório |
| RF605 | Sem regras de pontuação salvas no workspace, a tarefa deve ser criada como hoje, com 0 pontos ou o número informado. | Workspace sem regras: tarefa criada no quadro com 0 pontos. | Essencial | Obrigatório |

## Explicação no selo e no painel (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF611 | A dica do selo de pontos deve mostrar a explicação gravada: o total, a base e cada regra atendida com o peso. | Hover no selo "11": "11 pontos: base 1, Tier: VIP 3 +3, Prioridade validada: Urgente +2, Tipo validado: Bug +5.". | Essencial | Obrigatório |
| RF612 | Com ajuste de limite, a dica deve terminar com o ajuste ("Limitado ao máximo; a conta deu 11.", "Elevado ao mínimo; a conta deu 1." ou "A conta deu -1; o total nunca fica abaixo de 0."). | Máximo 10 e conta 11: "10 pontos: ... Limitado ao máximo; a conta deu 11.". | Importante | Obrigatório |
| RF613 | O painel da tarefa deve mostrar "Como a pontuação foi calculada", com a origem, os pontos base, cada regra atendida com o peso, o ajuste e o Total. | Painel da tarefa de 11 pontos: Pontos base 1, as 3 regras com o peso e "Total 11". | Essencial | Obrigatório |
| RF614 | A origem deve dizer como o número saiu: "Calculado pelas regras do workspace na criação da tarefa.", "Calculado pelas regras do nó, no fluxo <fluxo>, na criação da tarefa.", "Número definido pelo fluxo <fluxo>.", "Definido à mão." ou "Tarefa criada antes das regras de pontuação. Os pontos não foram calculados.". | Tarefa criada antes das regras: a dica diz "Tarefa criada antes das regras de pontuação." | Importante | Obrigatório |
| RF615 | Quando quem pode alterar os pontos muda o número no painel, o sistema deve trocar a explicação por "Definido à mão.". | Mudar 11 para 8: a origem passa a "Definido à mão.", sem a lista das regras. | Importante | Obrigatório |
| RF616 | O painel deve avisar, para quem pode alterar os pontos de uma tarefa calculada, "Alterar o número substitui o cálculo das regras nesta tarefa.". | Tarefa de 11 pontos aberta por quem a criou: o aviso abaixo da explicação. | Desejável | Desejável |

## Cálculo no modal Nova tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF621 | Com regras salvas, o campo Pontos do modal "Nova tarefa" deve começar com o cálculo das regras sobre os campos da tarefa, com a ajuda "Calculado pelas regras de pontuação." e a conta. | Prioridade Normal: 1 ponto (base 1). | Essencial | Obrigatório |
| RF622 | Quando os campos da tarefa mudam no modal, o sistema deve refazer o cálculo do campo Pontos. | Trocar a Prioridade para Urgente: o campo vai de 1 para 2. | Importante | Obrigatório |
| RF623 | Quando quem cria digita outro número, o campo deve passar a "definido à mão", com a ajuda "Número definido à mão. As regras não alteram este valor." e o botão "Usar o cálculo das regras (<n>)". | Digitar 7: a ajuda muda, e o botão "Usar o cálculo das regras (2)" aparece. | Importante | Obrigatório |
| RF624 | "Usar o cálculo das regras (<n>)" deve voltar o campo ao cálculo das regras. | Clicar: o campo volta a 2, com a ajuda do cálculo. | Importante | Desejável |
