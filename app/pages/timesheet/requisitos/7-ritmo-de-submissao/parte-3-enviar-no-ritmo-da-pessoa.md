# 3. Enviar no ritmo da pessoa

**Objetivo:** a pessoa vê o próprio ritmo e a regra que o definiu, e envia o tempo no ritmo dela: 1 envio por dia,
semana ou mês, 1 envio por lançamento salvo, ou o intervalo que escolher.

**Depende de:** 1. Ritmo nas Configurações.

**Onde vale:** Tarefas > Timesheet: Meu timesheet (a linha do ritmo e o modal "Enviar para aprovação"), Timesheet da
equipe e o painel Meus envios.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet; troque o ritmo pelo
seletor "Ritmo de submissão" da barra do pé da tela e clique em "Enviar para aprovação".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN790 | Um período por enviar é o período do ritmo da pessoa (RN891) que já começou e tem lançamento Não enviado dela; no ritmo A cada lançamento, cada lançamento Não enviado. | Helena, diária, com lançamento não enviado na quarta, 02/12, tem a quarta por enviar. | Obrigatório |
| RN791 | Com ritmo e sem intervalo livre, cada período por enviar vai em 1 envio, com cada lançamento Não enviado da pessoa no período. | Helena envia quarta e quinta: 2 envios. | Obrigatório |
| RN792 | O tipo do envio sai do intervalo: 1 dia, Dia; de segunda a domingo, Semana; do dia 1 ao último dia do mês, Mês; envio do ritmo A cada lançamento, Lançamento; outro intervalo, Intervalo. | Envio de 01/12 a 10/12 é do tipo Intervalo. | Obrigatório |

## O ritmo na tela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF790 | A 1ª linha do conteúdo de Meu timesheet deve mostrar o ritmo da pessoa: "Envio diário", "Envio semanal", "Envio mensal", "Envio a cada lançamento", "Intervalo livre, prazo <ritmo>" ou, sem ritmo, "Intervalo livre"; com período por enviar no período da tela, " · Prazo: <dia>, <data>, <hora>" do prazo mais próximo (RN893). | Fernanda vê "Intervalo livre, prazo mensal"; Helena, na quinta, vê "Envio diário · Prazo: sex., 04/12, 18:00". | Essencial | Obrigatório |
| RF791 | O tooltip do ritmo deve mostrar a regra que o definiu: "Regra: exceção definida pelo owner para você.", "Regra do grupo <grupo>.", "Regra: padrão do workspace.", "Nenhuma regra se aplica: escolha o intervalo de envio. Não há prazo." ou, em conflito sem escolha (RN890, linha 4), "Você está em <grupos>, com regras diferentes. Até o owner escolher o grupo que vale, aplica-se o ritmo mais curto.", com o ícone de alerta. | Caio vê o ícone de alerta e o texto do conflito; Helena vê "Regra do grupo Comercial.". | Importante | Obrigatório |
| RF792 | A tabela do Timesheet da equipe deve mostrar o ritmo de cada pessoa abaixo do nome, com os rótulos de RF790. | Helena mostra "Envio diário"; Fernanda, "Intervalo livre, prazo mensal". | Importante | Desejável |
| RF793 | Em Meus envios, a linha deve começar o detalhe pelo tipo do envio (RN792): "Dia · ", "Semana · ", "Mês · ", "Lançamento · " ou "Intervalo · ". | Um envio diário de Helena mostra "Dia · " antes do último passo. | Importante | Obrigatório |

## Enviar com ritmo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF794 | O botão "Enviar para aprovação (<n>)" deve contar os períodos por enviar do ritmo da pessoa (RN790). | Helena, com quarta e quinta por enviar, vê "Enviar para aprovação (2)". | Essencial | Obrigatório |
| RF795 | O modal "Enviar para aprovação" deve abrir com a descrição do ritmo: "Seu ritmo é diário: cada dia vai em um envio.", "Seu ritmo é semanal: cada semana vai em um envio.", "Seu ritmo é mensal: cada mês vai em um envio." ou "Seu ritmo é a cada lançamento. Estes lançamentos ficaram sem envio.". | No ritmo mensal, o modal mostra "Seu ritmo é mensal: cada mês vai em um envio.". | Essencial | Obrigatório |
| RF796 | Com ritmo, o modal deve listar 1 linha por período por enviar, cada uma marcada, com as datas, "<n> lançamentos", o prazo (RN893) e o total; "Enviar <n> períodos" cria 1 envio por linha marcada (RN791). | No ritmo diário, enviar 2 linhas cria 2 envios do tipo Dia. | Essencial | Obrigatório |
| RF797 | No ritmo A cada lançamento, o lançamento salvo deve ir para aprovação na hora, num envio do tipo Lançamento, com "Enviado para aprovação, conforme o ritmo a cada lançamento." no toast do lançamento. | Salvar 30 min no ritmo A cada lançamento cria o envio, e o lançamento fica "Enviado". | Essencial | Obrigatório |
| RF798 | No ritmo A cada lançamento, o modal deve listar 1 linha por lançamento Não enviado (salvo antes da regra, ou de envio retirado), com "Lançamento de <dia>, <hora>" e sem prazo. | Lançamento de envio retirado aparece como "Lançamento de qui., 03/12, 09:00". | Importante | Obrigatório |

## Enviar com intervalo livre (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF799 | Com intervalo livre, o modal deve abrir com "Escolha o intervalo do envio. Vão os lançamentos ainda não enviados." e, com ritmo, " O prazo segue o ritmo <ritmo>.". | Fernanda vê "Escolha o intervalo do envio. Vão os lançamentos ainda não enviados. O prazo segue o ritmo mensal.". | Essencial | Obrigatório |
| RF800 | Com intervalo livre, o modal deve ter os campos "De" e "Até": "De" abre no dia do lançamento Não enviado mais antigo (hoje, sem lançamento por enviar), e "Até", em hoje. | Com lançamento por enviar desde 01/12, na quinta, 03/12: "De" 01/12 e "Até" 03/12. | Importante | Obrigatório |
| RF801 | Abaixo de "De" e "Até", o modal deve listar cada dia do intervalo com lançamento Não enviado, com "<n> lançamentos" e o total do dia, e a linha do total do intervalo; sem lançamento, "Nenhum lançamento por enviar neste intervalo.". | Intervalo de 01/12 a 03/12 com lançamentos em 2 dias mostra 2 linhas e o total. | Importante | Obrigatório |
| RF802 | Com intervalo livre, a lista do modal deve trazer só os envios devolvidos, para reenviar; o resto entra por "De" e "Até". | Fernanda, com o envio de 30/11 devolvido, vê a linha "Reenvio" acima de "De" e "Até". | Importante | Obrigatório |
| RF803 | Enviar com intervalo livre deve criar 1 envio com os lançamentos Não enviados do intervalo, com o tipo de RN792, e somar os envios devolvidos marcados. | Enviar de 01/12 a 03/12 cria 1 envio do tipo Intervalo. | Essencial | Obrigatório |
| RF804 | Sem ritmo (RN890, linha 6), o modal deve abrir no intervalo livre, e a tela fica sem prazo e sem "Fora do prazo". | Com o padrão "Não definido" e sem grupo, a linha do ritmo mostra só "Intervalo livre". | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI790 | Envio (a rota do épico "6. Envio semanal e aprovação") | Deve receber o intervalo e o lote, gravar o tipo do envio (RN792) e responder 409 quando o lote tem lançamento de outro envio ativo. | Obrigatório |
| RI791 | Criação de lançamento (rota do épico "1. MVP") | No ritmo A cada lançamento, deve criar o envio do lançamento na mesma operação (RF797). | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P790 | A API recusa o envio cujo intervalo não segue o ritmo da pessoa (pessoa semanal que envia 1 dia)? | dev | Com recusa, entra o status do erro em RI790 |
| P791 | No ritmo A cada lançamento, o lançamento editado depois do envio automático volta a ser enviado sozinho? | produto | Entra o reenvio automático do lançamento editado |
| P792 | O lançamento que o owner registra por outra pessoa no ritmo A cada lançamento vai para aprovação na hora? | produto | Com sim, RF797 vale também para o lançamento feito por outra pessoa |
