# 8. Lançamento e saída do código

**Objetivo:** Produtos registra na flag o tipo do lançamento e as datas da trilha, a lista mostra o prazo de tirar a
flag do código, e a flag que saiu do código fica no admin só para leitura.

**Onde vale:** o en-admin, na tela da flag (aba Dados e aba Workspaces) e na lista de flags; o servidor que guarda as
flags.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN601 | Toda flag tem 1 tipo, entre 4: "Lançamento", "Mudança que exige ação", "Teste com usuários" e "Operação". O tipo define as datas da trilha: Lançamento e Teste com usuários têm "Sai do código até"; Mudança que exige ação tem "Aviso ao cliente em", "Obrigatória em" e "Sai do código até"; Operação fica no código, sem prazo. | O timesheet é Lançamento: liga no ambiente em 15/01/2027 e sai do código até 15/02/2027. | Obrigatório |
| RN602 | Na Mudança que exige ação, "Obrigatória em" vem pelo menos 30 dias depois de "Aviso ao cliente em" e depois de a flag ligar no ambiente, e "Sai do código até" vem depois de "Obrigatória em". | Aviso em 02/11/2026, liga em 01/12/2026, obrigatória em 04/01/2027, sai do código até 03/02/2027. | Obrigatório |
| RN603 | A flag cuja chave sai do código fica no admin, marcada "Fora do código" com a data, só para leitura: a configuração, a lista de workspaces, o histórico, as preferências e os feedbacks ficam guardados. A chave não volta a ser usada por outra flag. | `new_login_screen` sai do código em 28/10/2026; a flag continua no admin, e nenhuma flag nova se chama `new_login_screen`. | Obrigatório |

## Tipo e datas, na aba Dados (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF601 | O formulário da flag deve ter a seção "Lançamento e saída do código", com o campo "Tipo" e as 4 opções da RN601. | Bruna marca o timesheet como Lançamento e salva; a tela mostra Lançamento. | Importante | Desejável |
| RF602 | A seção deve mostrar as datas do tipo escolhido, conforme RN601, e, na Operação, a frase de que a flag fica no código. | Com Mudança que exige ação, aparecem "Aviso ao cliente em", "Obrigatória em" e "Sai do código até"; com Operação, nenhuma data. | Importante | Desejável |
| RF603 | A seção deve mostrar a data de ligar no ambiente só para leitura, com a origem "Admin de ambientes": "Liga no ambiente em" antes da data e "Ligou no ambiente em" depois. | O timesheet, que ligou em 15/01/2027, mostra "Ligou no ambiente em 15/01/2027". | Importante | Desejável |
| RF604 | Se uma data está fora da ordem da RN602, o campo deve mostrar o erro da ordem. | "Obrigatória em" 20 dias depois do aviso mostra "Precisa de pelo menos 30 dias depois do aviso.". | Importante | Desejável |
| RF614 | Com uma data fora da ordem da RN602, o formulário não deve salvar. | Com o erro em "Obrigatória em", Salvar não grava nada. | Importante | Desejável |
| RF605 | O campo "Sai do código até" deve sugerir a data 30 dias depois de ligar no ambiente (Lançamento) ou depois de "Obrigatória em" (Mudança que exige ação), com o atalho "Usar esta data". | Com a flag ligando em 15/01/2027, o campo sugere 14/02/2027, e "Usar esta data" preenche o campo. | Desejável | Opcional |
| RF606 | Embaixo das datas, a linha "Trilha" deve mostrar os marcos do tipo na ordem, com a data: o marco que passou com o visto, o próximo em negrito e o prazo de sair do código vencido em amarelo. A linha atualiza antes de salvar. | Depois de ligar no ambiente, a trilha do timesheet mostra "Liga no ambiente" com o visto e "Sai do código" em negrito. | Desejável | Opcional |

## Lista de flags (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF607 | A lista de flags deve ter a coluna "Tipo", antes de "Prazo de remoção", com filtro de 1 ou mais tipos. | O filtro Lançamento e Operação mostra as flags dos 2 tipos. | Desejável | Desejável |
| RF608 | A lista de flags deve ter a coluna "Prazo de remoção": a data do prazo, "Prazo vencido em <data>" em amarelo, "Sem prazo", "Fica no código" (Operação) ou "Fora do código desde <data>". A coluna ordena pela data. | A flag com o prazo em 01/12/2026 e ainda no código mostra, em 04/12/2026, "Prazo vencido em 01/12/2026" em amarelo. | Importante | Desejável |
| RF609 | A coluna "Prazo de remoção" deve filtrar por 1 ou mais situações: "No código", "Prazo vencido" e "Fora do código". O filtro começa com "No código" e "Prazo vencido". | A lista abre sem as flags fora do código; marcar "Fora do código" as mostra. | Importante | Desejável |

## Flag fora do código (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF610 | No deploy em que a chave da flag some do código, o sistema deve marcar a flag "Fora do código", com a data, conforme RN603, e gravar no histórico com o autor "Sistema". | O deploy de 28/10/2026 tira `new_login_screen` do código; a flag passa a "Fora do código desde 28/10/2026". | Importante | Desejável |
| RF611 | Se uma flag nova usa a chave de uma flag fora do código, o sistema deve recusar a flag nova, conforme RN603. | O deploy que traz outra flag `new_login_screen` não cria a flag e registra o erro. | Importante | Desejável |
| RF612 | A flag fora do código deve mostrar o selo "Fora do código" e a data nos detalhes, e o aviso "Esta flag saiu do código" no topo da aba Dados. | A tela de `new_login_screen` mostra o selo e o aviso com a data 28/10/2026. | Importante | Desejável |
| RF613 | Na flag fora do código, o formulário deve ficar só para leitura, sem Salvar, e a aba Workspaces, sem "Incluir workspaces" e sem ações. | Na tela de `new_login_screen`, nenhum campo se edita e a aba Workspaces não tem menu nas linhas. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | O tipo e as datas do lançamento são da flag, iguais em todo ambiente; só a data de ligar vem do admin de ambientes. | Produtos | Com 1 trilha por ambiente, as datas sobem para o admin de ambientes |
| S2 | Quem marca "Fora do código" é o back, no deploy em que a chave some (RF610): marcar à mão deixa flag no código marcada como fora, e o contrário. | Dev do back | Com marcação à mão, o formulário ganha o campo e a confirmação |
| P1 | A flag precisa de um campo "Responsável", para saber a quem avisar do prazo vencido? | Produtos | Com "sim", o formulário ganha o campo, e as notificações futuras o usam |
