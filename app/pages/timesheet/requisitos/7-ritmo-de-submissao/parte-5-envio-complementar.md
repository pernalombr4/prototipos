# 5. Envio complementar

**Objetivo:** a pessoa continua lançando tempo num período já enviado ou aprovado; o tempo novo entra como Não enviado
e vai num envio complementar, que o aprovador revisa à parte. O timer rodando deixa de impedir o envio.

**Depende de:** 3. Enviar no ritmo da pessoa.

**Onde vale:** Tarefas > Timesheet: Meu timesheet (grade e avisos), o modal "Enviar para aprovação", Meus envios e
Aprovações (fila e revisão).

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Abra Tarefas > Timesheet e clique em "Enviar para
aprovação": a semana de 16/11 aparece com o selo "Complementar".

**Transição:** esta parte encerra as 2 regras de transição da parte "2. Enviar a semana" do épico "6. Envio semanal e
aprovação" (a semana enviada sem lançamento novo e o timer que bloqueia o envio).

## Lançar num período enviado (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF850 | A célula da grade de um período com envio Enviado ou Aprovado deve continuar aberta, e o lançamento novo entra como "Não enviado". | Na semana de 16/11 (aprovada), digitar 30 min numa célula cria o lançamento "Não enviado", e a semana passa a "Enviado em parte". | Essencial | Obrigatório |
| RF851 | Acima da grade, Meu timesheet deve mostrar o aviso do status do período: "Os lançamentos deste período foram enviados e ficam travados até a aprovação. Tempo novo entra como não enviado." (Enviado), "Período aprovado. Tempo novo entra como não enviado e vai em um envio complementar." (Aprovado) ou "Parte deste período já foi enviada. Os lançamentos enviados ficam travados; os outros continuam editáveis." (Enviado em parte). | A semana de 16/11 mostra o aviso de "Enviado em parte", por causa do lançamento de 18/11. | Importante | Obrigatório |
| RF852 | O período com envio ativo e lançamento Não enviado deve contar como período por enviar. | A semana de 16/11, com o lançamento de 18/11, soma 1 em "Enviar para aprovação (<n>)". | Essencial | Obrigatório |

## Enviar o complementar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF853 | No modal "Enviar para aprovação", o período com envio ativo deve entrar com o selo "Complementar" (tooltip "O período já tem envio. Estes lançamentos entraram depois e vão em um envio complementar."), só com os lançamentos Não enviados. | A linha "16 de nov. - 22 de nov." mostra "Complementar" e "1 lançamento". | Essencial | Obrigatório |
| RF854 | Enviar a linha "Complementar" deve criar o envio complementar (RN898), com os aprovadores da regra do momento, sem mudar o envio que já existia no período. | Enviar o complementar de 16/11 deixa o envio aprovado de 16/11 como está e cria 1 envio "Enviado". | Essencial | Obrigatório |
| RF855 | Em Meus envios, o envio complementar deve mostrar " · Complementar" depois do tipo. | O complementar de 16/11 mostra "Semana · Complementar". | Importante | Obrigatório |
| RF856 | Em Aprovações, a linha do envio complementar e o topo da revisão dele devem mostrar o selo "Complementar", com o tooltip de RF853. | A fila mostra o complementar de Bruna com o selo; a revisão dele, também. | Importante | Obrigatório |
| RF857 | O envio complementar deve mostrar "-" em "Jornada" e em "Acima da jornada", na fila, e o resumo da revisão sem a barra contra a jornada; os alertas seguem RN899. | O complementar de 16/11, de 50 min, mostra "-" em "Jornada", e não tem alerta de dia vazio. | Importante | Obrigatório |

## Timer rodando (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF858 | Com o timer da pessoa rodando, o modal "Enviar para aprovação" deve mostrar "O timer em andamento fica fora deste envio. Ao parar o timer, o tempo entra como não enviado." e deixar o envio seguir, só com os lançamentos gravados. | Com o timer rodando, "Enviar 1 período" fica habilitado, e o envio sai sem o tempo do timer. | Essencial | Obrigatório |
| RF859 | Ao parar o timer, o lançamento deve entrar como "Não enviado", também num período com envio ativo. | Parar o timer na semana já enviada cria o lançamento "Não enviado", e a semana passa a "Enviado em parte". | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI850 | Criação de lançamento e fim do timer (rotas do épico "1. MVP") | Devem aceitar lançamento num período com envio ativo, com o status "Não enviado". | Obrigatório |
| RI851 | Envio (a rota do épico "6. Envio semanal e aprovação") | Deve aceitar o intervalo de um período com envio ativo e gravar o envio novo com a marca de complementar. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P850 | O aprovador vê, na revisão do complementar, o envio que já existia no período? | produto | Entra o link para o envio anterior na revisão |
