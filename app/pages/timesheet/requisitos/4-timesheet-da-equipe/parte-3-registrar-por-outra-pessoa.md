# 3. Registrar por outra pessoa

**Objetivo:** quem tem "Registrar tempo por outras pessoas" lança, edita e exclui o tempo de outra pessoa: pelo campo
"Registrar para" do formulário, pelo menu do lançamento e pela grade da pessoa aberta no Timesheet da equipe.

**Depende de:** 1. Permissões no cargo; 2. Timesheet da equipe (a grade da pessoa aberta).

**Onde vale:** o formulário "Registrar tempo" do timer do topo, do campo "Tempo registrado" da tarefa, da célula da
grade e de "Adicionar lançamento"; a lista de lançamentos do campo da tarefa; a grade da pessoa aberta em Tarefas ›
Timesheet › "Timesheet da equipe".

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. O botão do relógio na barra do topo abre "Registrar
tempo". "Abrir exemplo" › "Com tempo de 2 pessoas" abre a tarefa com lançamentos de Bruna e Caio. "Papel" em "Membro
sem as permissões" esconde "Registrar para".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN400 | O timer é de quem o inicia: ninguém inicia o timer de outra pessoa. O tempo de outra pessoa entra só como lançamento digitado. | Bruna, owner, lança 2h para Caio digitando; o ▶ não liga timer para Caio. | Obrigatório |
| RN401 | A tarefa de um lançamento por outra pessoa só pode ser tarefa em que a pessoa escolhida é criadora, Responsável ou colaboradora, ou "Sem tarefa", salvo quando quem lança é o owner. | Eduardo lança para Caio: a lista traz as tarefas de Caio. Bruna, owner, lança para Caio: a lista traz cada tarefa do workspace. | Obrigatório |

## Campo "Registrar para" (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF400 | Quando quem abre o formulário "Registrar tempo" cumpre a RN441, o formulário deve mostrar o campo "Registrar para" no topo, com quem abriu escolhido. | Bruna abre o timer do topo: "Registrar para" mostra "Bruna Tavares (Você)". | Essencial | Obrigatório |
| RF401 | Se quem abre o formulário não cumpre a RN441, o formulário deve esconder "Registrar para" e gravar o lançamento para quem salva. | "Papel" em "Membro sem as permissões": o formulário começa pela duração. | Essencial | Obrigatório |
| RF402 | "Registrar para" deve listar cada pessoa da equipe (RN443), com "(Você)" depois do próprio nome. | A lista tem 6 pessoas, e Gustavo, leitor, não aparece. | Essencial | Obrigatório |
| RF403 | Enquanto outra pessoa está escolhida em "Registrar para", o formulário deve desabilitar o ▶ (RN400). | Caio escolhido: o ▶ fica desabilitado, e só Salvar grava. | Essencial | Obrigatório |
| RF404 | Ao salvar com outra pessoa escolhida, o sistema deve gravar o lançamento para a pessoa escolhida. | Bruna salva 1h 30m para Caio em "Revisar contrato de fornecimento da Alfa Embalagens": o grupo de Caio no campo da tarefa ganha 1h 30m, e o tempo de hoje de Bruna não muda. | Essencial | Obrigatório |
| RF405 | O campo "Tarefa" do formulário deve listar "Sem tarefa" e as tarefas que a RN401 permite para a pessoa escolhida. | Eduardo escolhe Caio: a lista traz "Sem tarefa" e as tarefas em que Caio é criador, Responsável ou colaborador. | Essencial | Obrigatório |
| RF406 | "+ Nova tarefa" no campo "Tarefa" deve abrir o formulário de criação com a pessoa escolhida em "Registrar para" como Responsável. | Caio escolhido, busca "Ajustar proposta" sem resultado, "+ Nova tarefa": o formulário abre com o nome "Ajustar proposta" e Caio como Responsável. | Importante | Desejável |
| RF407 | O aviso de horário sobreposto deve comparar o intervalo com os lançamentos da pessoa escolhida. | Caio tem 09:00-10:00 na data; lançar 09:30-10:30 para Caio mostra o aviso de sobreposição. | Importante | Desejável |

## Lançamento de outra pessoa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF408 | Para quem cumpre a RN441, cada lançamento de outra pessoa deve mostrar o menu com Editar e Excluir, na lista do campo "Tempo registrado" da tarefa. | Bruna abre a tarefa com tempo de Caio: cada lançamento de Caio tem o menu. | Essencial | Obrigatório |
| RF409 | Para quem não cumpre a RN441, o lançamento de outra pessoa deve aparecer sem o menu. | "Papel" em "Membro sem as permissões": os lançamentos de Caio aparecem sem o menu, e os de Bruna com o menu. | Essencial | Obrigatório |

## Grade da pessoa aberta (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF410 | Para quem cumpre a RN441, a grade da pessoa aberta deve aceitar as edições da grade de Meu timesheet: digitar na célula, mais um lançamento na célula, "+ Adicionar tarefa", o menu do lançamento e "Excluir os lançamentos da linha". | Em "Timesheet de Caio Mendes", digitar 2h numa célula vazia de terça cria um lançamento de 2h para Caio na terça. | Essencial | Obrigatório |
| RF411 | O formulário aberto pela célula da grade da pessoa aberta deve vir com a pessoa aberta em "Registrar para". | Célula de Caio: "Registrar para" mostra "Caio Mendes". | Essencial | Obrigatório |
| RF412 | "+ Adicionar tarefa" e "Mover para outra tarefa" na grade da pessoa aberta devem listar as tarefas que a RN401 permite para a pessoa aberta. | Eduardo na grade de Caio: "+ Adicionar tarefa" lista só as tarefas de Caio que ainda não estão na grade. | Essencial | Obrigatório |
| RF413 | Na grade de outra pessoa, a linha deve mostrar o marcador "Rodando agora" no lugar do play (RN400). | Grade de Débora com o timer dela rodando: a linha mostra o marcador, e nenhuma linha tem ▶. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P9 | No campo "Tempo registrado" da tarefa, a tarefa vem fixa. "Registrar para" lista só quem tem vínculo com a tarefa (RN401)? No protótipo, lista a equipe inteira, e quem lança precisa ter vínculo com a tarefa para abrir o formulário. | Produtos | Lista do campo "Registrar para" na tarefa e quem abre o formulário |
| P10 | O back recusa o lançamento por outra pessoa em tarefa fora da RN401? No protótipo, a regra só filtra a lista. | Dev do back | Validação nova na gravação, com erro próprio |
| P11 | Na edição, trocar "Registrar para" passa o lançamento para outra pessoa? No protótipo, passa. | Produtos | Campo travado na edição ou mudança de dono do lançamento |
| P12 | Quem tem a permissão pode parar o timer de outra pessoa (o timer esquecido de quem saiu, por exemplo)? A RN400 trata só de iniciar. | Produtos | Ação nova na linha da equipe ou na grade da pessoa |
| P13 | Na grade vazia de outra pessoa, "Adicionar minhas tarefas abertas" adiciona as tarefas da pessoa aberta, e "Registrar tempo" abre o timer do topo de quem está vendo. Os rótulos e o alvo ficam assim? | Produtos | Texto e comportamento dos atalhos da grade vazia de outra pessoa |
