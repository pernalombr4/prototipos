# 8. Timer esquecido e sobreposição

**Objetivo:** o timer do topo avisa quando ficou ligado por mais de 8 h, com as opções de ajustar o fim, manter ou
descartar, e o formulário de lançamento avisa quando o horário cruza outro lançamento da pessoa.

**Onde vale:** o painel "Registrar tempo" do timer do topo e o formulário de lançamento do épico "MVP", em cada porta:
o timer do topo, o campo "Tempo registrado" da tarefa, a célula da grade e a visualização Lançamentos.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, Fase "Fase 2". Timer esquecido: na barra de revisão,
Cenário "Timer esquecido desde ontem", e clique no relógio do topo. Sobreposição: abra "Registrar tempo" no topo e
digite "2h".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN320 | Um timer é considerado esquecido quando roda há mais de 8 h. | O timer ligado ontem às 17:20 e ainda rodando hoje às 10:40 está esquecido. | Obrigatório |
| RN321 | 2 lançamentos da mesma pessoa se sobrepõem quando o início de um é anterior ao fim do outro e o fim de um é posterior ao início do outro. | 08:30-09:10 e 08:40-10:40 se sobrepõem; 08:30-09:10 e 09:10-10:00 não. | Obrigatório |
| RN322 | A sobreposição de horário não impede gravar o lançamento. | O lançamento de 08:40-10:40 grava com o aviso à mostra. | Obrigatório |

## Timer esquecido (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF320 | Enquanto o timer da pessoa está esquecido (RN320), o painel "Registrar tempo" deve mostrar o alerta "O timer está rodando há 17h 20m." com o texto "Confira se ele ficou ligado sem querer antes de gravar." | Timer ligado ontem às 17:20; às 10:40, o painel abre com o alerta e "17h 20m". | Importante | Obrigatório |
| RF321 | O alerta deve ter os botões "Ajustar o fim", "Manter" e "Descartar". | Os 3 botões aparecem no alerta. | Importante | Obrigatório |
| RF322 | "Ajustar o fim" deve mostrar o campo "Termina às", com a sugestão 18:00, e os botões "Aplicar" e "Cancelar". | O clique em "Ajustar o fim" troca os 3 botões pelo campo e por "Aplicar" e "Cancelar". | Importante | Obrigatório |
| RF323 | "Aplicar" deve gravar o lançamento do timer com o fim no dia em que o timer começou, no horário de "Termina às", e mostrar o toast "<duração> registrados em "<tarefa>"." | Timer de ontem, 17:20, com fim às 18:00, grava 40m ontem e mostra "40m registrados em "Revisar contrato de fornecimento da Alfa Embalagens"." | Importante | Obrigatório |
| RF324 | "Manter" deve esconder o alerta, com o timer rodando. | Depois de "Manter", o relógio do topo continua contando, e o painel abre sem o alerta. | Importante | Obrigatório |
| RF325 | "Descartar" deve apagar o timer sem gravar lançamento e mostrar o toast "Timer descartado sem registro." | O relógio do topo volta ao botão parado, e a grade fica sem o tempo do timer. | Importante | Obrigatório |

## Sobreposição (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF326 | Quando o início e o fim do formulário de lançamento se sobrepõem a outro lançamento da mesma pessoa (RN321), o formulário deve mostrar o aviso "O intervalo coincide com outro lançamento (08:30-09:10). O registro pode ser salvo mesmo assim." | Exemplo: com o lançamento de hoje das 08:30 às 09:10, digitar "2h" às 10:40 (08:40-10:40) mostra o aviso. | Importante | Obrigatório |
| RF327 | O aviso deve listar o horário de cada lançamento que se sobrepõe, separados por vírgula. | Com 2 lançamentos no intervalo, o aviso mostra "(08:30-09:10, 09:30-10:00)". | Desejável | Desejável |
| RF328 | Com o aviso de sobreposição, "Salvar" deve continuar habilitado e gravar o lançamento (RN322). | O lançamento de 08:40-10:40 grava, e o toast de registro aparece. | Importante | Obrigatório |
| RF329 | Na edição de um lançamento, o formulário deve comparar o horário só com os outros lançamentos da pessoa, sem o lançamento editado. | Editar o lançamento de 08:30-09:10 sem mudar o horário não mostra o aviso. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P320 | O alerta só aparece ao abrir o painel do timer. O relógio do topo ou uma notificação também avisa do timer esquecido? | produto | Avisando, o relógio do topo ganha a marca do alerta ou o sino ganha a notificação |
| P321 | "Manter" vale até o timer parar ou até recarregar a página? No protótipo, recarregar mostra o alerta de novo. | produto | Até o timer parar, o back guarda a escolha no timer |
| P322 | "Descartar" apaga as horas do timer sem "Desfazer" e sem confirmar, como no protótipo? | produto | Com confirmação ou "Desfazer", RF325 muda |
| P323 | "Aplicar" com o horário anterior ao início do timer: o protótipo grava 1 min. O certo é recusar com "O fim precisa ser depois do início.", como o formulário de lançamento? | produto | Recusando, RF323 ganha a linha do erro |
| P324 | O timer rodando conta como sobreposição para o lançamento digitado? No protótipo, só o lançamento gravado conta. | produto | Contando, RN321 inclui o timer rodando |
