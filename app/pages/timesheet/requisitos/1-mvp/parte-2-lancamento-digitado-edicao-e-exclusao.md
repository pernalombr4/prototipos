# 2. Lançamento digitado, edição e exclusão

**Objetivo:** a pessoa registra o tempo que não marcou no timer, digitando a duração ou o horário, e corrige ou exclui
o próprio lançamento.

**Depende de:** 1. Timer na tarefa.

**Onde vale:** o painel "Tempo registrado" do campo da tarefa rápida, para quem registra tempo na tarefa (RN134).

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de baixo, "Fase" em "MVP" e "Abrir exemplo"
em "Sem nenhum tempo registrado"; clique no texto "Nenhum tempo registrado" do campo para abrir o painel. Para editar,
abra "Com tempo de 2 pessoas", o grupo "Bruna Tavares" e o menu ⋮ de um lançamento.

## O formulário (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF031 | O painel "Tempo registrado" deve ter o formulário de lançamento com a duração, o botão "Iniciar timer", "Data", "Início", "Fim", a nota, a chave "Faturável" e "Salvar". | O campo de duração mostra "Digite o tempo (ex.: 3h 20m) ou inicie o timer"; a Data vem com o dia de hoje. | Essencial | Obrigatório |
| RF032 | A nota do formulário deve ser opcional. | Lançamento salvo só com "1h": a linha fica sem nota. | Importante | Obrigatório |
| RF050 | A chave "Faturável" do formulário deve vir desligada. | Lançamento salvo só com "1h": a linha fica sem a marca de Faturável. | Importante | Obrigatório |
| RF033 | Enquanto a duração digitada é válida, o sistema deve mostrar embaixo do campo a leitura "Será registrado como <duração>.", conforme RN143. | "1,5" mostra "Será registrado como 1h 30m."; "1:30" mostra o mesmo. | Essencial | Obrigatório |
| RF034 | Se a duração passa de 24 horas, o sistema deve mostrar "Mais de 24 horas. Confira o valor antes de salvar." e manter "Salvar" habilitado. | "90" mostra o aviso, e o lançamento de 90h pode ser salvo. | Essencial | Obrigatório |
| RF035 | Se a duração digitada não segue a RN143, o sistema deve mostrar "Formato não reconhecido. Use 3h 20m, 1:30 ou 45m." e desabilitar "Salvar". | "abc" mostra o erro, e "Salvar" fica desabilitado. | Essencial | Obrigatório |
| RF036 | Enquanto a pessoa não altera "Início" nem "Fim", o sistema deve calcular o horário pela duração, com o fim no momento atual quando a Data é hoje. | Às 10h40 de hoje, "1h 30m" preenche Início 09:10 e Fim 10:40. | Essencial | Obrigatório |
| RF037 | Quando a pessoa altera "Início" ou "Fim", o sistema deve calcular a duração pelo horário. | Início 08:00 e Fim 09:45: a duração passa a "1h 45m". | Essencial | Obrigatório |
| RF038 | Quando a pessoa digita a duração depois de alterar o horário, o sistema deve manter o "Início" e mover o "Fim". | Início 08:00 e Fim 09:45; a pessoa digita "2h": o Fim passa a 10:00. | Importante | Obrigatório |
| RF039 | Se o "Fim" fica antes do "Início" (RN145), o sistema deve mostrar "O fim precisa ser depois do início." e desabilitar "Salvar". | Início 11:00 e Fim 10:00 mostram o erro. | Essencial | Obrigatório |
| RF040 | O sistema deve aceitar lançamento com Data futura, conforme RN144. | Na quinta, 03/12, "2h" com Data 04/12 é salvo sem erro. | Importante | Obrigatório |
| RF041 | Quando a pessoa clica em "Salvar", o sistema deve gravar o lançamento com a origem "Digitado" (RN139), mostrar "<duração> registrados em "<tarefa>"." e limpar o formulário. | "1h 30m" salvo em "Preencher dados do novo fornecedor": o aviso aparece, o total passa a 1h 30m, e a duração e a nota ficam vazias. | Essencial | Obrigatório |
| RF042 | Quando a pessoa clica em "Iniciar timer" no formulário, o sistema deve iniciar o timer dela na tarefa com a nota e o "Faturável" preenchidos. | Nota "Ligação com o fornecedor" e Faturável ligado; o lançamento gravado ao parar traz a nota e a marca. | Importante | Obrigatório |
| RF043 | Enquanto há duração digitada, o botão "Iniciar timer" do formulário deve ficar desabilitado. | "1h" digitado: o botão fica desabilitado; campo vazio: habilitado. | Importante | Obrigatório |

## Editar e excluir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF044 | O sistema deve mostrar o menu "Ações do lançamento", com "Editar" e "Excluir", só no lançamento da própria pessoa (RN135). | No grupo de Bruna, cada linha tem o ⋮; no grupo de Débora, nenhuma linha tem. | Essencial | Obrigatório |
| RF045 | Quando a pessoa clica em "Editar", o sistema deve abrir "Editando lançamento" com os valores do lançamento, o campo "Tarefa", "Cancelar" e "Salvar alterações". | O formulário abre com "1h 35m", 09:00 a 10:35 e a nota "Leitura das cláusulas 1 a 8". | Essencial | Obrigatório |
| RF046 | Quando a pessoa clica em "Salvar alterações", o sistema deve gravar a alteração, mostrar "Lançamento atualizado." e marcar a origem conforme RN139. | Duração de 1h 35m alterada para 1h 50m: o total da tarefa sobe 15m, e o ícone diz "Editado depois de gravado". | Essencial | Obrigatório |
| RF047 | O campo "Tarefa" da edição deve listar "Sem tarefa" e as tarefas em que a pessoa registra (RN134, RN146). | Lançamento movido para "Sem tarefa": sai da lista desta tarefa, e o total cai. | Importante | Obrigatório |
| RF048 | Quando a pessoa clica em "Excluir", o sistema deve apagar o lançamento e mostrar "Lançamento de <duração> excluído." com "Desfazer". | Lançamento de 1h 35m excluído: o total cai 1h 35m. | Essencial | Obrigatório |
| RF049 | Quando a pessoa clica em "Desfazer" no aviso da exclusão, o sistema deve devolver o lançamento como estava. | O lançamento volta à lista, com a mesma origem, e o total volta ao valor anterior. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P31 | Com Data diferente de hoje e sem horário, que fim o lançamento ganha? O protótipo usa 18h00. | Produtos | RF036 |
