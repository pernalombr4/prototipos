# 1. Quem aprova e o prazo

**Objetivo:** o owner define nas Configurações do timesheet quem aprova os envios de cada pessoa, em 3 camadas
(aprovador padrão, por grupo e por pessoa), confere quem aprova uma pessoa e define o prazo do envio semanal.

**Depende de:** épico "5. Jornada de trabalho" (o painel Configurações do timesheet).

**Onde vale:** Tarefas > Timesheet > "Configurações" (só o owner), abas Envio e Aprovação.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet, clique em
"Configurações" e abra a aba Aprovação ou a aba Envio.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN550 | Só o owner e o membro completo podem ser aprovadores. | Débora, membro padrão, fica fora da lista de aprovadores; Eduardo, membro completo, aparece. | Obrigatório |
| RN551 | O grupo de uma regra de aprovação é um grupo de membros de Gestão de Membros. | O grupo Financeiro de Gestão de Membros entra em "Adicionar grupo". | Obrigatório |

## Aprovador padrão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF550 | A aba Aprovação deve ter o campo "Aprovador padrão", com busca "Buscar pessoa", as pessoas que podem aprovar (RN550) e a opção "Sem aprovação". | O campo lista Bruna (owner) e Eduardo (membro completo) e "Sem aprovação"; Débora fica fora. | Essencial | Obrigatório |
| RF551 | Abaixo do campo, a aba deve mostrar "Aprova os envios de quem não está em um grupo com regra nem tem exceção.". | O texto aparece abaixo de "Aprovador padrão". | Importante | Obrigatório |
| RF552 | Quando o aprovador padrão não tem exceção e cairia no próprio padrão (RN739), a aba deve mostrar o aviso "<nome> é o aprovador padrão e não aprova o próprio envio. Adicione uma exceção para <nome>.". | Exemplo: Eduardo como padrão, sem exceção e fora de grupo com regra; o aviso cita Eduardo. Com a exceção de Eduardo, o aviso some. | Importante | Obrigatório |

## Por grupo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF553 | A seção "Por grupo" deve listar 1 linha por grupo com regra: o nome do grupo, "<n> membros", o seletor do aprovador (RN550 e "Sem aprovação") e o X "Remover". | A linha "Financeiro · 184 membros" mostra Bruna no seletor; o X tira a linha. | Essencial | Obrigatório |
| RF554 | "Adicionar grupo" deve listar os grupos de membros sem regra de aprovação (RN551), com o número de membros; a linha nova entra com o aprovador padrão. | Exemplo: com Eduardo como padrão, adicionar Jurídico cria a linha com Eduardo. | Essencial | Obrigatório |
| RF555 | Sem grupo com regra, a seção deve mostrar "Nenhuma regra por grupo.", com "Adicionar grupo" no mesmo lugar. | Remover os 2 grupos mostra o texto. | Desejável | Desejável |

## Exceções por pessoa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF556 | A seção "Exceções por pessoa" deve listar 1 linha por exceção: avatar, nome, o seletor do aprovador e o X "Remover". | A linha de Eduardo mostra Bruna como aprovadora. | Essencial | Obrigatório |
| RF557 | O seletor de aprovador da exceção deve listar as pessoas de RN550 e "Sem aprovação", sem a própria pessoa da linha. | O seletor da linha de Eduardo lista Bruna e "Sem aprovação", sem Eduardo. | Essencial | Obrigatório |
| RF558 | "Adicionar pessoa" deve buscar entre os membros sem exceção; a linha nova entra com o aprovador que a regra da pessoa já dá (RN737). | Adicionar Débora (grupo Financeiro) cria a linha com Bruna. | Importante | Obrigatório |
| RF559 | Sem exceção, a seção deve mostrar "Nenhuma exceção.". | Remover a exceção de Eduardo mostra o texto. | Desejável | Desejável |

## Conferir quem aprova (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF560 | O fim da aba deve mostrar "A exceção por pessoa vale primeiro; depois, a regra do grupo; depois, o aprovador padrão." e o campo "Conferir quem aprova", com busca entre os membros. | O texto e o campo aparecem no fim da aba. | Importante | Obrigatório |
| RF561 | Ao escolher uma pessoa em "Conferir quem aprova", a aba deve mostrar quem aprova e por qual camada (RN737): "Aprovada por <nome>, por exceção.", "Aprovada por <nome>, pela regra do grupo <grupo>.", "Aprovada por <nome>, pelo aprovador padrão." ou "Sem aprovação: o tempo não precisa ser enviado.". | Débora mostra "Aprovada por Bruna Tavares, pela regra do grupo Financeiro."; Eduardo mostra "Aprovada por Bruna Tavares, por exceção.". | Importante | Obrigatório |
| RF562 | "Conferir quem aprova" deve considerar as alterações da aba ainda não salvas. | Trocar o aprovador do Financeiro para Eduardo, sem salvar, faz Débora mostrar Eduardo. | Desejável | Desejável |

## Prazo do envio (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF563 | A aba Envio deve ter o campo "Prazo do envio", com os dias ("No último dia do período", "1 dia útil depois", "2 dias úteis depois", "3 dias úteis depois", "5 dias úteis depois") e a hora, que valem para o prazo de cada semana (RN742). | Exemplo: "1 dia útil depois" e 18:00, salvos, dão à semana de 30/11 o prazo de segunda, 07/12, 18:00. | Essencial | Obrigatório |

## Salvar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF564 | As regras de aprovação e o prazo salvos devem valer para os envios feitos depois de salvar (RN740). | Trocar o aprovador do Financeiro com o envio de Débora aguardando deixa o envio com a aprovadora antiga; o envio seguinte vai ao aprovador novo. | Essencial | Obrigatório |
| RF565 | Se outro owner salvou as Configurações depois que o painel abriu, salvar deve mostrar o aviso de que outra pessoa salvou, com "Recarregar", e manter a gravação do outro owner. | Exemplo: 2 owners abrem o painel; o 1º salva; o 2º salva e vê o aviso, e a regra do 1º continua gravada. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI550 | Gravação das Configurações do timesheet (rota <a definir>) | Deve receber a versão lida e responder 412 quando a versão gravada é outra. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P550 | Qual é o prazo do envio num workspace que nunca salvou as Configurações? | produto | Proposta, sem medição: "1 dia útil depois", 18:00, o valor que o protótipo abre |
| P551 | Com "Sem aprovação" no padrão e nenhuma outra regra, o workspace fica sem aprovação: a aba Aprovações e o botão de envio somem? | produto | Some o envio para todo o workspace |
| P552 | O texto do aviso de RF565 ainda não existe no protótipo. | redatora | Entra no arquivo de textos, nos 3 idiomas |
| P553 | Membro que deixa de ser completo continua como aprovador nas regras salvas? | produto | A regra fica sem aprovador ativo, e o envio segue para o aprovador da regra atual ou para o owner |
