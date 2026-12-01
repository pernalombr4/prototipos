# Épico: Envio semanal e aprovação

**O que é:** a pessoa envia o tempo da semana para aprovação, e o aprovador que o owner definiu aprova, devolve com o
ajuste apontado na linha ou reabre. A semana, de segunda a domingo, é a unidade de envio, com prazo. O status de
envio mora em cada lançamento, e só o lançamento enviado ou aprovado trava. Tudo é back-end novo: o envio, o status do
lançamento, as regras de aprovação em 3 camadas, o histórico do envio e os alertas.

**Depende de:** épicos "3. Página Timesheet: Meu timesheet" (a grade por período), "4. Timesheet da equipe e lançar
por outra pessoa" (a aba da equipe) e "5. Jornada de trabalho" (as Configurações do timesheet e a jornada do dia).

**Onde vale:** Tarefas > Timesheet: Meu timesheet, Timesheet da equipe, a aba nova Aprovações e o painel Meus envios;
Configurações do timesheet (só o owner), abas Envio e Aprovação.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, em revisão. Os textos nos 3 idiomas estão no arquivo
de textos da pasta do protótipo: https://github.com/pernalombr4/prototipos/tree/main/app/pages/timesheet. A barra do
pé da tela (Fase, Papel, Cenário, Ritmo de submissão e Abrir exemplo) é ferramenta de revisão e não entra no produto.
O protótipo mostra também o épico "7. Ritmo de submissão configurável": os ritmos diário, mensal e a cada lançamento,
o intervalo livre, o selo Complementar e a seção de conflitos da aba Envio.

**Fora do escopo:** os ritmos diário, mensal e a cada lançamento, o intervalo livre, o ritmo por grupo e por pessoa, a
escolha do grupo que vale e o envio complementar (épico "7. Ritmo de submissão configurável"); o painel Atividade, com
histórico e comentários na revisão; fechamento por data; aprovação automática; envio automático no prazo; aprovar
parte de um envio.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Quem aprova e o prazo](parte-1-quem-aprova-e-o-prazo.md) | Aba Aprovação (aprovador padrão, por grupo, exceção por pessoa, "Conferir quem aprova" e o aviso do próprio envio) e o prazo do envio na aba Envio | | Sem aprovador e sem prazo, o envio não tem destino nem data |
| [2. Enviar a semana](parte-2-enviar-a-semana.md) | "Enviar para aprovação (n)", o modal das semanas por enviar, o status de cada lançamento e de cada período, a trava do enviado e o prazo na tela | 1 | Cria o envio que as outras partes leem |
| [3. Fila de aprovações](parte-3-fila-de-aprovacoes.md) | Aba Aprovações: a fila de envios, os filtros, as colunas, os alertas, aprovar um a um e em lote com Desfazer, e "Solicitar alterações" com o ajuste por linha | 2 | O aprovador decide pela fila antes de a revisão existir |
| [4. Revisão do envio](parte-4-revisao-do-envio.md) | A página de revisão: resumo, alertas, a grade da pessoa em leitura com a tarefa por cima, apontar o ajuste na grade, aprovar e seguir para o próximo, reabrir | 3 | Abre a partir da linha da fila |
| [5. Meus envios e envio devolvido](parte-5-meus-envios-e-envio-devolvido.md) | O painel Meus envios, "Retirar envio", os avisos do envio devolvido, o ajuste na própria linha e o reenvio | 2 e 3 | Fecha o ciclo de quem envia, depois que a devolução existe |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN730 | A semana vai de segunda a domingo. | A semana de quinta, 03/12/2026, vai de 30/11 a 06/12. | Obrigatório |
| RN731 | Cada lançamento conta no dia e na semana do início, também quando termina no dia seguinte. | Lançamento de domingo, 06/12, 23:00, a segunda, 07/12, 01:00 conta na semana de 30/11. | Obrigatório |
| RN732 | O status de um lançamento é o status do envio ativo que o contém; sem envio ativo, é "Não enviado". Envio ativo é o envio Enviado, com Alterações solicitadas ou Aprovado. | Lançamento de um envio retirado volta a "Não enviado". | Obrigatório |
| RN733 | A tabela a seguir define o status de um período (dia, semana, mês ou intervalo) para 1 pessoa, pelos lançamentos dela no período. Política: Única. | Linha 7: semana com 3 lançamentos aprovados e 1 não enviado fica "Enviado em parte". | Obrigatório |
| RN734 | Só o lançamento Enviado ou Aprovado fica travado. | Lançamento com Alterações solicitadas continua editável. | Obrigatório |
| RN735 | Só o owner pode alterar ou excluir lançamento travado. | Caio não altera o próprio lançamento aprovado; a owner Bruna altera. | Obrigatório |
| RN736 | Cada mudança de um envio fica no histórico do envio, com quem fez e quando: envio, reenvio, retirada, pedido de alterações (com o texto e os ajustes), aprovação, reabertura e a alteração do owner em lançamento travado. | Envio de Caio: "enviado por Caio em 30/11, 09:40", "aprovado por Bruna em 01/12, 10:00". | Obrigatório |
| RN737 | A tabela a seguir define quem aprova o envio de cada pessoa. Política: Única. | Linha 3: Débora, sem exceção e no grupo Financeiro, tem Bruna, a aprovadora do grupo. | Obrigatório |
| RN738 | A pessoa sem aprovador não precisa enviar o tempo. | Grupo Jurídico com "Sem aprovação": Fernanda não precisa enviar. | Obrigatório |
| RN739 | Ninguém aprova o próprio envio; o envio de quem cairia no próprio aprovador vai ao owner. | Eduardo é o aprovador padrão e não tem exceção: o envio dele vai ao owner. | Obrigatório |
| RN740 | Cada envio guarda os aprovadores do momento do envio; mudar a regra depois não muda o envio feito. | Envio de Caio feito com Bruna como aprovadora continua com Bruna depois que o grupo passa a Eduardo. | Obrigatório |
| RN741 | O reenvio grava os aprovadores da regra do momento do reenvio. | Envio devolvido por Bruna e reenviado depois da troca vai a Eduardo. | Obrigatório |
| RN742 | O prazo da semana cai N dias úteis depois do domingo da semana, na hora definida, com N e a hora de "Prazo do envio"; com "No último dia do período", cai no próprio domingo. Dia útil é de segunda a sexta. | "1 dia útil depois" e 18:00: a semana de 30/11 vence segunda, 07/12, 18:00. | Obrigatório |
| RN743 | A tabela a seguir define os alertas de um envio. Política: Múltipla, cada linha vale por si, e um envio pode ter 2 ou mais alertas. | Semana de Caio com quinta vazia e 1 lançamento sem tarefa: 2 alertas. | Obrigatório |
| RN744 | O alerta só avisa o aprovador: o envio e a aprovação seguem com alerta. | Envio com 4 alertas é aprovado. | Obrigatório |
| RN745 | Os ajustes apontados num envio valem até o envio ser aprovado, retirado ou reaberto. | Envio devolvido, corrigido e reenviado mantém os ajustes; aprovado, os ajustes somem. | Obrigatório |
| RN746 | A tabela a seguir define as mudanças de status de um envio e quem pode fazer cada uma. Política: Única. | Linha 4: só quem enviou retira o envio, e só enquanto está Enviado. | Obrigatório |

Status do período (RN733), na ordem das condições de cada linha:

| Linha | Lançamentos da pessoa no período | Status do período |
|---|---|---|
| 1 | nenhum lançamento, sem envio ativo que cruze o período | Não enviado |
| 2 | nenhum lançamento, com envio ativo que cruza o período | o status desse envio |
| 3 | 1 ou mais com Alterações solicitadas | Alterações solicitadas |
| 4 | sem Alterações solicitadas, e cada lançamento Aprovado | Aprovado |
| 5 | sem Alterações solicitadas, cada lançamento Enviado ou Aprovado, e 1 ou mais Enviado | Enviado |
| 6 | cada lançamento Não enviado | Não enviado |
| 7 | sem Alterações solicitadas, Não enviado junto de Enviado ou Aprovado | Enviado em parte |

Quem aprova (RN737), da camada de cima para a de baixo:

| Linha | Exceção da pessoa | Regra de grupo da pessoa | Aprovador padrão | Quem aprova |
|---|---|---|---|---|
| 1 | com aprovador | (não conta) | (não conta) | o aprovador da exceção |
| 2 | "Sem aprovação" | (não conta) | (não conta) | ninguém: sem aprovação |
| 3 | sem exceção | 1 ou mais grupos, com o mesmo aprovador | (não conta) | o aprovador do grupo |
| 4 | sem exceção | 1 ou mais grupos, com "Sem aprovação" em cada um | (não conta) | ninguém: sem aprovação |
| 5 | sem exceção | 2 ou mais grupos, com regras diferentes | (não conta) | cada aprovador desses grupos, fora a própria pessoa |
| 6 | sem exceção | nenhum grupo com regra | com aprovador | o aprovador padrão |
| 7 | sem exceção | nenhum grupo com regra | "Sem aprovação" | ninguém: sem aprovação |

Alertas (RN743):

| Linha | Alerta | Dispara quando |
|---|---|---|
| 1 | Dia de trabalho sem lançamento | dia da semana do envio, até hoje, com jornada maior que 0 h e nenhum lançamento da pessoa |
| 2 | Lançamento sem tarefa | lançamento do envio sem tarefa vinculada |
| 3 | Lançamento editado | lançamento do envio com duração, horário ou tarefa alterados depois de gravado |
| 4 | Horário sobreposto | lançamento do envio que começa antes do fim e termina depois do início de outro lançamento da mesma pessoa |
| 5 | Acima da jornada | total do envio maior que a soma da jornada dos dias da semana |

Mudanças de status do envio (RN746):

| Linha | De | Para | Quem faz | Nome da ação |
|---|---|---|---|---|
| 1 | Não enviado | Enviado | a pessoa | Enviar |
| 2 | Enviado | Aprovado | o aprovador gravado no envio ou o owner | Aprovar |
| 3 | Enviado | Alterações solicitadas | o aprovador gravado no envio ou o owner | Solicitar alterações |
| 4 | Enviado | Não enviado | a pessoa | Retirar envio |
| 5 | Alterações solicitadas | Enviado | a pessoa | Reenviar |
| 6 | Aprovado | Não enviado | o aprovador gravado no envio ou o owner | Reabrir envio |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |
| Exceção deste épico | Cada status (Não enviado, Enviado, Enviado em parte, Alterações solicitadas, Aprovado) tem ícone e texto próprios, e o cadeado do lançamento travado tem nome acessível: nenhum depende só de cor. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Envio | Lote de lançamentos de 1 pessoa numa semana, com status, aprovadores e histórico | "envio" |
| Lote | Os lançamentos que foram num envio | (sem nome na tela) |
| Envio ativo | Envio Enviado, com Alterações solicitadas ou Aprovado | (sem nome na tela) |
| Semana por enviar | Semana que já começou e tem lançamento Não enviado da pessoa | "períodos por enviar" |
| Ajuste apontado | O que o aprovador pede para mudar numa linha (tarefa, ou "Sem tarefa") do envio | "Ajuste pedido pelo aprovador" |
| Alerta | Regra fixa sobre os lançamentos do envio que avisa o aprovador | "Alertas" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P730 | Os épicos 6 e 7 sobem juntos? | produto | Juntos, as 2 regras de transição da parte "2. Enviar a semana" saem, e a célula da semana enviada já nasce aberta |
| P731 | O lembrete do prazo e o aviso de atraso entram neste épico? Quando, para quem e por qual canal (sino, e-mail)? | produto | Entram como parte nova, com a notificação de cada um |
| P732 | O aprovador recebe notificação quando chega envio novo? A pessoa recebe quando o envio é aprovado ou reaberto? | produto | Cada sim vira requisito de notificação nas partes 2, 3 e 4 |
| P733 | Com mais de 1 owner, qual owner aprova o envio que vai ao owner? E o envio do próprio owner, quando ele é o único? | produto | Muda a linha da fila de cada owner |
| P734 | O dia útil do prazo desconta feriado? De qual calendário? | produto | O prazo da semana com feriado muda de data |
| P735 | Qual é a regra de lançamento: todos os workspaces de uma vez ou por liberação? | produto | Entra a linha "Regra de lançamento" no cabeçalho |
| S730 | Aprovar não pede permissão nova no cargo: quem aprova sai das regras da aba Aprovação. | produto | Com permissão no cargo, o épico "4. Timesheet da equipe e lançar por outra pessoa" ganha a permissão, e a aba Aprovações passa a depender dela |
