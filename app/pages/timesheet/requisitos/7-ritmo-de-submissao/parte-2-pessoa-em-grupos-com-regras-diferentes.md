# 2. Pessoa em grupos com regras diferentes

**Objetivo:** o owner vê cada pessoa que está em 2 ou mais grupos com regras diferentes, de ritmo ou de aprovador,
escolhe o grupo que vale para ela, e até a escolha a pessoa segue a regra sem escolha.

**Depende de:** 1. Ritmo nas Configurações.

**Onde vale:** Tarefas > Timesheet > "Configurações" (só o owner), abas Envio e Aprovação.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet, clique em
"Configurações" e abra a aba Envio; a seção fica no fim da aba, com Caio Mendes.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN770 | A pessoa está em conflito de ritmo quando não tem exceção de ritmo e está em 2 ou mais grupos com regras de ritmo diferentes (ritmo ou intervalo livre). | Caio, no Financeiro (Semanal) e no Comercial (Diário), sem exceção de ritmo, está em conflito de ritmo. | Obrigatório |
| RN771 | A pessoa está em conflito de aprovador quando não tem exceção de aprovador e está em 2 ou mais grupos com aprovadores diferentes. | Caio, no Financeiro (Bruna) e no Comercial (Eduardo), está em conflito de aprovador. | Obrigatório |
| RN772 | O "Grupo que vale" é 1 dos grupos da pessoa em conflito. | Para Caio, as opções são Financeiro e Comercial. | Obrigatório |
| RN773 | A escolha que deixa de apontar para um grupo em conflito da pessoa (a pessoa saiu do grupo, a regra do grupo foi removida) é descartada, e a pessoa volta ao conflito sem escolha. | Caio sai do Comercial em Gestão de Membros: a escolha "Comercial" é descartada, e Caio deixa de estar em conflito. | Obrigatório |
| RN774 | O conflito é recalculado quando a pessoa entra ou sai de um grupo em Gestão de Membros e quando uma regra de ritmo ou de aprovação é salva. | Caio entra no Jurídico (Mensal): a linha dele passa a citar Financeiro, Comercial e Jurídico. | Obrigatório |

## Seção de conflitos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF770 | Com 1 ou mais pessoas em conflito (RN770, RN771), a aba Envio deve mostrar a seção "Pessoas em grupos com regras diferentes (<n>)", com "Escolha o grupo que vale para cada pessoa. A escolha vale para o ritmo de envio e para o aprovador."; sem conflito, a seção não aparece. | Com Caio em conflito, a seção mostra "(1)". | Essencial | Obrigatório |
| RF771 | Cada linha deve mostrar avatar, nome, "Está em <grupos>", o selo "Ritmo" no conflito de ritmo, o selo "Aprovador" no conflito de aprovador e o seletor "Grupo que vale", com os grupos em conflito da pessoa (RN772). | A linha de Caio mostra os selos "Ritmo" e "Aprovador" e o seletor com Financeiro e Comercial. | Essencial | Obrigatório |
| RF772 | Com 1 ou mais pessoas sem escolha, a seção deve mostrar "Enquanto não houver escolha, vale o ritmo mais curto, e qualquer um dos aprovadores dos grupos pode aprovar.". | Escolher o grupo de Caio tira o texto. | Importante | Obrigatório |
| RF773 | O título da aba Envio deve mostrar o número de pessoas em conflito sem escolha; sem pessoa nessa situação, o número some. | Com Caio sem escolha, a aba mostra "Envio" com "1". | Desejável | Desejável |
| RF774 | Adicionar a exceção de ritmo e a de aprovador de uma pessoa em conflito deve tirar a pessoa da seção; com só 1 das 2 exceções, a linha fica só com o selo do conflito que sobra. | Caio com exceção de ritmo e sem exceção de aprovador fica na seção só com o selo "Aprovador". | Importante | Obrigatório |
| RF775 | O "Grupo que vale" salvo deve definir o ritmo e o aprovador da pessoa (RN897) para os envios feitos depois de salvar. | Comercial escolhido e salvo para Caio: o envio seguinte dele é diário e vai a Eduardo. | Essencial | Obrigatório |

## Conferir quem aprova (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF776 | Na aba Aprovação, "Conferir quem aprova" de uma pessoa em conflito de aprovador sem escolha deve mostrar "Qualquer um entre <aprovadores> pode aprovar, até o owner escolher entre <grupos>."; com escolha, "Aprovada por <nome>, pela regra do grupo <grupo>.". | Caio sem escolha mostra "Qualquer um entre Bruna Tavares ou Eduardo Prado pode aprovar, até o owner escolher entre Financeiro e Comercial.". | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI770 | Gravação das Configurações do timesheet (a rota do épico "6. Envio semanal e aprovação") | Deve receber o grupo que vale de cada pessoa e recusar, com status <a definir>, o grupo que não é grupo em conflito da pessoa. | Obrigatório |
| RI771 | Saída e entrada de membro em grupo (Gestão de Membros) | Deve recalcular o conflito da pessoa (RN774) e descartar a escolha que deixou de valer (RN773). | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P770 | O "Grupo que vale" também espera o próximo período (RN896), ou vale na hora? | produto | Esperando, a pessoa segue a regra sem escolha até o fim do período |
| P771 | O owner recebe aviso quando uma pessoa entra em conflito? O protótipo só mostra o contador na aba Envio. | produto | Entra a notificação ao owner |
| P772 | Com 100 ou mais pessoas em conflito, a seção pagina ou tem busca? | produto | Entra a busca ou a paginação na seção |
