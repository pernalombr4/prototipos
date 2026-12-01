# 1. Ritmo nas Configurações

**Objetivo:** o owner define na aba Envio o ritmo do padrão do workspace, de cada grupo e de cada exceção por pessoa,
com o intervalo livre, e vê a partir de quando a regra nova vale.

**Depende de:** épico "6. Envio semanal e aprovação", parte "1. Quem aprova e o prazo" (a aba Envio, com o prazo).

**Onde vale:** Tarefas > Timesheet > "Configurações" (só o owner), aba Envio.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet, clique em
"Configurações" e abra a aba Envio.

## Padrão do workspace (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF750 | A aba Envio deve mostrar "Defina de quanto em quanto tempo cada pessoa envia o tempo para aprovação. A exceção por pessoa vale primeiro, depois a regra do grupo, depois o padrão." e o campo "Padrão do workspace", com "Não definido", "Diário", "Semanal", "Mensal" e "A cada lançamento". | O campo abre com o padrão salvo e lista as 5 opções. | Essencial | Obrigatório |
| RF751 | Cada opção do campo deve ter o "?" com a explicação: "Quem não tiver regra escolhe o intervalo de envio, sem prazo.", "Cada dia é enviado separadamente.", "A semana, de segunda a domingo, é enviada de uma vez.", "O mês inteiro é enviado de uma vez." e "Cada lançamento é enviado para aprovação assim que é salvo.". | Passar o mouse no "?" de "Mensal" mostra "O mês inteiro é enviado de uma vez.". | Desejável | Desejável |
| RF752 | A aba deve ter o interruptor "Intervalo livre" do padrão, com a explicação embaixo: "A pessoa envia o intervalo que quiser: 1 dia, alguns dias ou 1 lançamento. O ritmo passa a ser o prazo: o período inteiro precisa estar enviado até o fim do prazo.". | O interruptor aparece com o texto embaixo. | Essencial | Obrigatório |
| RF753 | Abaixo do padrão, a aba deve mostrar "Vale para quem não está em um grupo com regra nem tem exceção. Contado a partir do último dia de cada período. Não se aplica ao ritmo A cada lançamento.". | O texto aparece abaixo do interruptor. | Importante | Obrigatório |
| RF754 | Com o padrão "Não definido", a aba deve mostrar o aviso "Sem padrão, quem não estiver em um grupo com regra escolhe o intervalo de envio e não tem prazo: não recebe lembrete nem aparece como atrasado.". | Escolher "Não definido" mostra o aviso; voltar a "Semanal" tira o aviso. | Importante | Obrigatório |
| RF755 | Com o padrão alterado e ainda não salvo, a aba deve mostrar "Vale a partir de <data>. Os envios feitos antes não mudam.", com a data de RN896; com "Não definido", a data de hoje. | Na quinta, 03/12/2026, trocar Semanal por Mensal mostra "Vale a partir de 01/01/2027."; por Diário, "Vale a partir de 04/12/2026.". | Importante | Obrigatório |

## Intervalo livre com A cada lançamento (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF756 | Com o ritmo "A cada lançamento" (RN895), o interruptor "Intervalo livre" do padrão, do grupo ou da exceção deve ficar desligado e desabilitado, com "O ritmo A cada lançamento já envia cada lançamento sozinho." embaixo (padrão) ou no tooltip (linha de grupo ou de exceção). | Grupo com "Intervalo livre" ligado que passa a "A cada lançamento" fica com o interruptor desligado e desabilitado. | Essencial | Obrigatório |

## Por grupo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF757 | A seção "Por grupo" ("A regra do grupo substitui o padrão para os membros dele.") deve listar 1 linha por grupo com regra de ritmo: o nome do grupo, "<n> membros", o interruptor "Intervalo livre" (explicação de RF752 no tooltip), o seletor "Ritmo" com os 4 ritmos e o X "Remover". | A linha "Jurídico · 62 membros" mostra "Mensal" e o intervalo livre ligado. | Essencial | Obrigatório |
| RF758 | "Adicionar grupo" deve listar os grupos de membros sem regra de ritmo; a linha nova entra com o ritmo do padrão (Semanal, com o padrão "Não definido") e o intervalo livre desligado. | Com o padrão Semanal, adicionar Diretoria cria a linha com "Semanal" e o interruptor desligado. | Essencial | Obrigatório |
| RF759 | Sem grupo com regra de ritmo, a seção deve mostrar "Nenhum grupo com regra própria.". | Remover os 3 grupos mostra o texto. | Desejável | Desejável |

## Exceções por pessoa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF760 | A seção "Exceções por pessoa" ("A exceção vale acima do grupo e do padrão.") deve listar 1 linha por exceção de ritmo: avatar, nome, o interruptor "Intervalo livre", o seletor "Ritmo" e o X "Remover". | Adicionar Débora mostra a linha dela com o seletor e o interruptor. | Essencial | Obrigatório |
| RF761 | "Adicionar pessoa" deve buscar entre os membros sem exceção de ritmo; a linha nova entra com o ritmo e o intervalo livre que a regra da pessoa já dá (RN890); sem ritmo, com Semanal e o intervalo livre desligado. | Adicionar Fernanda (Jurídico) cria a linha com "Mensal" e o intervalo livre ligado. | Importante | Obrigatório |
| RF762 | Sem exceção de ritmo, a seção deve mostrar "Nenhuma exceção.". | A aba sem exceção mostra o texto. | Desejável | Desejável |

## Salvar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF763 | As regras de ritmo salvas devem valer a partir da data de RN896, e o envio feito antes não muda. | Salvar o padrão Mensal na quinta, 03/12/2026, deixa a semana de 30/11 no ritmo semanal; janeiro de 2027 já segue o mensal. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI750 | Gravação das Configurações do timesheet (a rota do épico "6. Envio semanal e aprovação") | Deve receber o ritmo e o intervalo livre do padrão, de cada grupo e de cada exceção, e recusar, com status <a definir>, o intervalo livre ligado com o ritmo A cada lançamento (RN895). | Obrigatório |
| RI751 | Leitura do ritmo de uma pessoa (rota <a definir>) | Deve devolver o ritmo, o intervalo livre, a camada que decidiu (exceção, grupo, padrão, sem regra ou conflito) e o grupo, pela RN890. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P750 | "Vale a partir de" aparece também ao mudar a regra de um grupo ou de uma exceção? O protótipo mostra só no padrão. | produto | Entra a data em cada linha alterada |
| P751 | A regra de um grupo ou de uma exceção também espera o próximo período (RN896), ou vale na hora? | produto | Valendo na hora, a pessoa pode ganhar 2 ritmos no mesmo período |
| P752 | Qual é o padrão de um workspace que nunca salvou o ritmo: Não definido ou Semanal? | produto | Com Não definido, cada pessoa começa sem prazo |
