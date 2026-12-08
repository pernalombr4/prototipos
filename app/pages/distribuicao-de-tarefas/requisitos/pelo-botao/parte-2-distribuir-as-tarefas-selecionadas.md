# 2. Distribuir as tarefas selecionadas

**Objetivo:** o membro seleciona tarefas na tabela e as divide entre os membros ativos de um grupo, escolhendo se as selecionadas que já têm responsável mantêm o responsável ou entram no sorteio.

**Depende de:** 1. Distribuir as tarefas sem responsável.

**Onde vale:** Tarefas › Rápidas, nas visualizações em tabela, na barra de seleção; a janela Distribuir.

**Protótipo:** https://pernalombr4.github.io/prototipos/distribuicao-de-tarefas/, aba "Tabela". Marcar linhas mostra a barra de seleção com "Distribuir".

## A barra de seleção (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | Enquanto há tarefas selecionadas na tabela, a barra de seleção deve mostrar "Distribuir" antes de "Excluir selecionados". | Exemplo: 6 linhas marcadas; a barra mostra "6 registros selecionados", "Distribuir" e "Excluir selecionados". | Essencial | Obrigatório |
| RF102 | Enquanto há tarefas selecionadas na tabela, o sistema deve esconder o botão "Distribuir" da barra das Tarefas Rápidas, ao lado de "Todo o período". | Com 1 linha marcada, a barra tem 1 "Distribuir" só, o da seleção. | Importante | Obrigatório |
| RF103 | Quando o membro clica em "Distribuir" na barra de seleção, o sistema deve abrir a janela "Distribuir <n> tarefas" só com as tarefas selecionadas, com a descrição "<n> tarefas selecionadas entram na distribuição.". | Exemplo: 6 selecionadas; título "Distribuir 6 tarefas". | Essencial | Obrigatório |
| RF104 | Depois de distribuir, o sistema deve limpar a seleção da tabela. | A barra volta a mostrar o "Distribuir" ao lado de "Todo o período". | Importante | Desejável |

## Selecionadas que já têm responsável (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF110 | Se alguma tarefa selecionada já tem responsável, a janela deve mostrar o campo "<n> tarefas selecionadas já têm responsável", com "Manter o responsável atual" e "Distribuir também", e "Manter o responsável atual" escolhido ao abrir. | Exemplo: 6 selecionadas, 2 com responsável: "2 tarefas selecionadas já têm responsável". Sem tarefa com responsável, o campo não aparece. | Essencial | Obrigatório |
| RF111 | Com "Manter o responsável atual", só as selecionadas sem responsável devem entrar na prévia e no botão de confirmar. | Exemplo: 6 selecionadas, 2 com responsável: "Distribuir 4 tarefas", e as 2 continuam com o responsável que tinham. | Essencial | Obrigatório |
| RF112 | Com "Distribuir também", cada selecionada deve entrar na prévia e no botão de confirmar. | Exemplo: 6 selecionadas: "Distribuir 6 tarefas". | Essencial | Obrigatório |
| RF115 | Com "Distribuir também", a confirmação deve trocar o responsável atual pelo sorteado. | Exemplo: tarefa de Bruno sorteada para Ana fica com Ana. | Essencial | Obrigatório |
| RF113 | Se cada selecionada já tem responsável e "Manter o responsável atual" está escolhido, a prévia deve mostrar "Todas as tarefas selecionadas já têm responsável. Para trocar, escolha "Distribuir também".". | O aviso fica no lugar da lista de membros. | Importante | Obrigatório |
| RF116 | Enquanto 0 selecionadas entram na distribuição, o botão de confirmar deve ficar desabilitado. | Nada se grava até a troca para "Distribuir também". | Importante | Obrigatório |
| RF114 | O "Desfazer" do aviso de sucesso deve devolver a cada tarefa o responsável que a tarefa tinha antes, inclusive a que tinha responsável. | Exemplo: tarefa de Bruno redistribuída para Ana; depois de "Desfazer", a tarefa volta para Bruno. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | A seleção pode levar tarefa Concluída ou Bloqueada para a distribuição? O protótipo aceita qualquer status. | Produtos | RF103 ganha o filtro de status |
