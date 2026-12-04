# Decisões: Timesheet nas tarefas rápidas

## Rodada 1 · 2026-11-30

- **Pedido (literal):** "com isso, pode aplicar", depois das correções de relatório, lista e quadro e das 6 decisões (texto inteiro no `BRIEFING.md`, seção 1).

### O que entra em cada fase

O andaime troca a fase. Cada fase soma à anterior.

| Fase | O que entra |
|---|---|
| **MVP** (o card G10) | timer no topo, com ou sem tarefa, e os lançamentos de hoje; campo "Tempo registrado" na tarefa; lançamento digitado; 1 timer por pessoa, com aviso e Desfazer na troca; tag de tempo no cartão e coluna na tabela pelo construtor de visualizações; coluna reservada "Timesheet" na extração; tempo aberto na tarefa concluída (depende do card da concluída em leitura) |
| **Fase 2** | página Timesheet (Meu timesheet e Timesheet da equipe) com grade semanal e lista de lançamentos; alerta de timer esquecido; aviso de sobreposição; "Abrir meu timesheet" no painel do topo |
| **Fase 3** | jornada de trabalho (padrão de 7 dias e exceção por pessoa), "Hoje: X de 8h" e "/ 8h" no rodapé da grade; envio da semana e aprovação; Configurações do timesheet (owner) |

### Mudou

- **Timer no topo:** entre Suporte e o sino. Parado, é o botão do relógio; rodando, vira o chip com o tempo, o nome da tarefa (ou "Sem tarefa") e o ■ para parar.
  - O painel tem o formulário inteiro e os lançamentos de hoje, com Retomar e Excluir.
  - Retomar inicia um timer novo na mesma tarefa; não emenda no lançamento antigo.
- **Campo "Tempo registrado" na tarefa:** logo depois de Prioridade, com o selo Novo. 3 estados, como no ClickUp: "▶ Iniciar", "▶ 46m" (o número abre os lançamentos) e "■ 0:00:23" (o meu timer rodando ali).
  - O painel do campo mostra o total, o formulário e os lançamentos em acordeão por pessoa, com o ícone de origem: "Registrado pelo timer", "Digitado" ou "Editado depois de gravado".
- **1 timer por pessoa:** começar outro para o anterior, grava o tempo dele e mostra o toast "Timer de "X" parado: N registrados.", com Desfazer. O timer é sempre de quem clica: ninguém liga o timer de outra pessoa.
- **Lançamento digitado:** o mesmo formulário em todas as portas (topo, campo da tarefa, grade):
  - número solto vale horas ("1,5" vira 1h 30m), com a prévia "Será registrado como" antes de salvar e aviso acima de 24h;
  - data, início e fim: o horário sai da duração enquanto a pessoa não mexe; mexeu no horário, a duração sai dele;
  - nota opcional e a chave Faturável;
  - lançar por outra pessoa: o campo Pessoa aparece só para o owner e para o cargo com a permissão nova.
- **Quem registra:** criador, Responsável e colaboradores da tarefa, e o owner. O Leitor vê os lançamentos e não registra. Sem vínculo com a tarefa, o campo mostra os lançamentos e um aviso de cadeado.
- **Permissões novas no cargo:** "Ver o timesheet da equipe" e "Registrar tempo por outras pessoas". Sem elas, a aba da equipe mostra o estado "Sem acesso" com o nome da permissão.
- **Tag de tempo no cartão:** "Tempo registrado" entra na lista de Tags do construtor do cartão, com o selo Novo. O cartão mostra o total da tarefa ("2h 30m") e destaca a tag quando há timer rodando nela. Não há total no pé da raia: o tempo é da tarefa.
- **Coluna na tabela:** "Tempo registrado" entra em Campos disponíveis. A célula traz o campo de timer compacto, com play e total.
- **Coluna reservada "Timesheet" na extração:** sai sempre, em qualquer visualização e também do quadro, como última coluna.
  - O valor é a soma do tempo gravado da tarefa, em horas decimais (1h 30m sai 1,5), para somar na planilha.
  - O timer rodando entra quando para.
  - O andaime "Ver as colunas" mostra as 18 colunas de hoje e a nova, fixa à direita.
- **Tarefa concluída (dependência):** o andaime "Concluída" troca entre "Como é hoje" e "Proposta".
  - Hoje, nas tarefas do Spaceflow: "Esta tarefa já foi concluída." no lugar do conteúdo.
  - Proposta: o aviso "Tarefa concluída por X em Y" e o conteúdo da ação em leitura (respostas do formulário, decisão da aprovação). O campo "Tempo registrado" continua aberto. A tarefa manual (`generic`) já abre em leitura e fica como está.
- **Página Timesheet (fase 2):** subitem de Tarefas, com o selo Novo.
  - Meu timesheet: semana com navegação, Ocultar fins de semana, Grade ou Lançamentos.
  - Grade: digitar um valor maior na célula cria um lançamento com a diferença; um valor menor abre a linha e avisa: "Para reduzir o tempo do dia, edite ou exclua os lançamentos abaixo." Dia futuro não se edita.
  - Linha expansível com o menu do lançamento: Alterar data, Mover para outra tarefa, Remover da tarefa, Excluir. Menu da linha: excluir os lançamentos da semana, com Desfazer.
  - Timesheet da equipe: tabela por pessoa que abre a grade dela.
- **Timer esquecido (fase 2):** acima de 8h rodando, o painel do topo avisa e oferece Ajustar o fim, Manter e Descartar.
- **Jornada e aprovação (fase 3):**
  - jornada padrão de 7 dias e exceções por pessoa, nas Configurações (owner);
  - a semana sai com Enviar para aprovação, bloqueado com timer rodando; enviada, trava a edição até voltar;
  - Aprovações: filtros Revisar, Alterações, Aprovadas e Todas; Aprovar; "Solicitar alterações" com motivo obrigatório.

### Fronteira

Muda: o timer na barra do topo, o campo na tarefa, a tag e a coluna no construtor de visualizações, a coluna na extração, a concluída em leitura e a página Timesheet. Não muda: o resto da casca (menu, barra do topo, trilha), o quadro, a tabela, o modal de visualização e o painel da tarefa, copiados do develop.

### Descartado

- **Tela de relatório de tarefas rápidas.** A redatora corrigiu: o relatório é a extração que já existe, com a coluna nova.
- **Total no pé da raia.** O tempo é da tarefa, não da raia.
- **Vários timers ao mesmo tempo.** Nenhum produto pesquisado faz.
- **Tags de lançamento e taxa por hora.** Decisão da redatora.
- **Tempo como campo personalizado.** A tarefa rápida não aceita campo personalizado.

### O que o produto precisa (fora do protótipo)

- **Back-end novo:** entidade de lançamento (membro, workspace, tarefa opcional, início, fim, nota, faturável, origem); o timer rodando é lançamento aberto no servidor; o total por tarefa vem da API.
- **Tag de duração no cartão:** o construtor e o `EnKanbanBoard` do SDK aceitam só campo de opção nas tags. No protótipo, a tag é uma opção gerada do valor. No produto, as tags passam a aceitar o tipo duração, separado do que o "Agrupar por" aceita.
- **Extração:** linha nova no modelo do relatório, rótulo nos 3 idiomas e o valor na projeção dos dados.
- **Card da dependência:** tarefa rápida concluída em modo leitura, por tipo. Decisão em aberto: no `crud`, mostrar o que foi enviado na tarefa ou o valor atual do item.

### Maquete

- Os dados são o `mocks.ts`: 11 tarefas fictícias, 6 pessoas, lançamentos da semana. O relógio da maquete fica em quinta, 3/12/2026, 10h40.
- Tudo fica na memória e some ao recarregar.
- Extrair, Exportar e Enviar para aprovação só mostram o aviso.
- Fase, Papel, Cenário e Concluída ficam no andaime: não são proposta. Trocar o papel para Leitor grava o timer que estava rodando.

### CSS próprio

Nenhum bloco `<style>`, nenhum `:deep()` nem `!important`. Tudo com props e classes do Nuxt UI e do Tailwind.

### Crítica e acessibilidade

- Os botões só de ícone (▶, ■, ⋮, lixeira, Retomar) têm `aria-label`; o botão do total diz "Abrir o tempo registrado: 46m".
- O play sem permissão fica com `aria-disabled` e tooltip do motivo, em vez de sumir.
- Conferido em PT, EN e ES, nos temas claro e escuro, e nos 4 papéis.

### Ver

`https://pernalombr4.github.io/prototipos/timesheet` · `evidencias/proposta-timer-do-topo.jpg` · `evidencias/proposta-troca-de-timer.jpg` · `evidencias/proposta-campo-na-tarefa.jpg` · `evidencias/proposta-quadro-com-tag-de-tempo.jpg` · `evidencias/proposta-concluida-em-leitura.jpg` · `evidencias/proposta-timesheet-da-semana.jpg` · `evidencias/proposta-timer-esquecido.jpg`

## Rodada 2 · 2026-11-30

- **Pedido (literal):**
  - "voce deve prototipar a tarefa tambem sem nenhum tempo registrado pra dar pra ver como é. tem alguma prototipada assim ja?"
  - "o popup ta subindo alem do limite da tela quando aparece o aviso amarelo. melhore isso. em telas pequenas tambem ta acontecendo isso."
  - "essa tela de timesheet ta meio feia e confusa, a grade. [...] a ideia de ser grade é bom. mas ruim a estetica visual. [...] veja o que sugere."
  - "o modal de configuraçao da aprovaçao ta ruim tambem. se o workspace tiver mil membros, isso fica insano. melhore o modo de configuraçao."
  - "pode tirar a chave 'como é hoje'. voce pode fazer chaves mais uteis, se quiser."

### Mudou

- **Tarefa sem tempo:** já existia ("Preencher dados do novo fornecedor"), mas só se achava no quadro. O andaime ganhou "Abrir exemplo", que abre direto 7 casos: sem tempo, com tempo de 2 pessoas, timer de outra pessoa rodando, aprovação pendente, concluída do Spaceflow, concluída manual e tarefa sem vínculo.
- **Painel do tempo dentro da tela:** o painel do campo e o do topo respeitam a altura livre da janela (margem de 8px) e rolam por dentro quando o aviso amarelo aparece. Conferido numa janela de 1024x540: o painel fica entre 8px e 451px e rola por dentro.
- **Grade do timesheet:**
  - 3 cartões de resumo no topo: Total da semana, Faturável e Jornada da semana (fase 3, com barra de progresso);
  - colunas de largura fixa: tarefa com 34%, os dias iguais, total e menu;
  - cabeçalho com dia e data numa linha só; hoje numa pílula da cor primária;
  - cada linha traz, embaixo do nome, o status e o item (ou "Spaceflow");
  - célula com valor em caixa preenchida; célula vazia sem borda, com "+" só no hover; dia futuro e semana enviada em texto, sem caixa;
  - lançamentos abertos alinhados às colunas: horário, nota e faturável na 1ª coluna, a duração no dia, o ⋮ no fim;
  - "Adicionar tarefa" como última linha da tabela;
  - rodapé "Total do dia" com uma barra fina da meta do dia e tooltip "X de Y".
- **Aprovação em camadas** (pensada para mil membros):
  - aprovador padrão, pesquisável: vale para quem não tem outra regra;
  - por grupo: cada linha é um grupo, com o total de membros e o aprovador;
  - exceções por pessoa: só quem foge da regra; lista vazia diz "Nenhuma exceção.";
  - ordem: exceção por pessoa, depois o grupo, depois o padrão;
  - "Conferir quem aprova": escolhe uma pessoa e mostra quem aprova e por qual regra;
  - aviso quando o aprovador padrão não tem quem aprove a semana dele.
  - A jornada segue o mesmo modelo: padrão de 7 dias e exceções por pessoa, adicionadas pela busca.
- **Concluída:** a chave "Como é hoje / Proposta" saiu. A concluída abre sempre na proposta (leitura com o tempo aberto).

### Fronteira

Muda: o painel do tempo, a grade da página Timesheet, as Configurações e o andaime. Não muda: a casca, o quadro, a tabela e o painel da tarefa.

### Descartado

- **Tabela com uma linha por membro na aprovação.** Com mil membros, vira rolagem sem fim.
- **Chave "Como é hoje" da concluída.** Pedido da redatora; o "hoje" continua no `evidencias/hoje-tarefa-manual-concluida.jpg`.

### O que o produto precisa (fora do protótipo)

- **Regra por grupo:** usa os grupos que já existem em Gestão de Membros. Os 5 grupos do `mocks.ts`, com nomes e totais, são inventados.
- **Regras de aprovação no back-end:** padrão, por grupo e por pessoa, resolvidas nessa ordem. Pessoa em 2 grupos com aprovadores diferentes: decisão em aberto.

### CSS próprio

Nenhum. O limite de altura do painel usa a variável que o Reka (base do Nuxt UI) já publica no popover, `--reka-popover-content-available-height`, numa classe do Tailwind.

### Ver

`https://pernalombr4.github.io/prototipos/timesheet` · `evidencias/proposta-tarefa-sem-tempo.jpg` · `evidencias/proposta-popover-em-tela-pequena.jpg` · `evidencias/proposta-timesheet-da-semana.jpg` · `evidencias/proposta-configuracao-da-aprovacao.jpg`

## Rodada 3 · 2026-11-30

- **Pedido (literal):** "perceba que o front da tarefa ta meio "quebrado" com esse campo novo, e ele ta numa posiçao aleatoria no formulario da tarefa. melhore a ux disso reposicionando os campos e escolhendo melhor a largura pra eles. foque na largura dos campos definida no enspace (modo de definir) nesse formulario hoje e como ja estao hoje tambem. talvez de pra reaproveitar."

### Como o produto define a largura hoje

- Cada campo do modelo da tarefa declara `width` numa grade de 12 colunas: `'12'` ocupa a linha, `'6'` ocupa metade. 2 campos seguidos com `'6'` dividem a linha a partir da tela média.
- No formulário de detalhes da tarefa rápida: Nome `'12'`, Descrição `'12'`, Responsável `'12'`, Colaboradores `'12'`, Prioridade `'12'`. Vencimento e Prazo final (`'6'` cada) ficam num bloco próprio, "Datas".
- A casca do protótipo estava errada: Responsável e Colaboradores lado a lado e a Prioridade estreita. Agora segue o develop.

### Mudou

- **Prioridade e Tempo registrado dividem a linha**, as 2 com `width: '6'`. Usa a mesma regra da grade, sem largura nova: o campo de tempo entra no modelo como os outros. A Prioridade passa de `'12'` para `'6'`.
- **O campo de tempo tem cara de campo:** ocupa a coluna inteira, com a altura da Prioridade (28px). À esquerda, "▶ Iniciar" (ou "■ Parar" com o timer rodando). À direita, o total (ou "Nenhum tempo registrado"), o número de lançamentos e a seta que abre o painel.
- Em tela estreita, as 2 colunas viram 1.
- Na célula da tabela, o campo continua compacto, como estava.

### Fronteira

Muda: a linha de Prioridade e Tempo registrado e o desenho do campo de tempo no formulário. Não muda: Nome, Descrição, Responsável, Colaboradores e Datas, iguais ao develop.

### Descartado

- **Tempo no bloco Datas.** Ficaria sozinho numa linha de 2 colunas, com metade vazia.
- **Responsável e Colaboradores lado a lado.** O develop usa a linha inteira; a casca volta ao que é.

### CSS próprio

Nenhum.

### Ver

`evidencias/proposta-tarefa-sem-tempo.jpg` · `evidencias/proposta-campo-na-tarefa.jpg`

## Rodada 4 · 2026-11-30

- **Pedido (literal):**
  - "por que sexta nao tem espaço pra digitar?"
  - "alem disso deve ser possivel fazer mais um lançamento da semana, nao simplesmente editar o tempo total. veja como é no clickup pra se inspirar."
  - "deve ser possível lançar um timesheet sem estar necessriamente vinculado a uma tarefa? no clickup pode?"
  - "na hora de adicionar tarefa, se o dropdown nao tiver a opçao que a pessoa quer, deve ter um atalho de criar. veja no codigo do enspace como usamos esse botao de criar+ na base de campos de relacionamento no front."

### Mudou

- **Dia futuro aceita lançamento.** A rodada 1 bloqueava o futuro, como o monday. O ClickUp aceita: na exploração, "2h" foi digitado na terça com hoje na segunda. Vale na grade, no "Alterar data" e no formulário (saiu o erro "O lançamento não pode terminar no futuro").
- **Mais um lançamento na célula.** No hover, a célula mostra um relógio com +, como o "Add entry" da célula do ClickUp. Ele abre o formulário completo naquele dia e naquela tarefa: duração ou horário, nota e faturável. Acima do formulário, os lançamentos que o dia já tem.
  - Digitar na célula continua valendo: um total maior cria a diferença.
  - Em outro dia que não hoje, o formulário esconde o ▶: o timer conta a partir de agora.
- **"+ Nova tarefa" no seletor de tarefa.** Segue o rodapé do campo de relacionamento do produto, que tem o botão "+ Novo(a)": fecha a lista, abre o formulário de criação e, ao salvar, já escolhe a opção nova. Aqui:
  - a lista sem resultado diz "Nenhuma tarefa encontrada.";
  - o rodapé tem "+ Nova tarefa", na mesma cor do produto;
  - o formulário abre com o que foi buscado como nome, você como Responsável e prioridade Normal;
  - ao criar, a tarefa entra na grade da semana.

### Lançamento sem tarefa

Continua permitido, como no ClickUp ("Track time without a task", plano Business e acima). No protótipo, já estava na rodada 1: timer sem tarefa, linha "Sem tarefa" na grade e "Remover da tarefa" no menu do lançamento. O ClickUp não tem opção para exigir tarefa; há um pedido aberto no quadro de sugestões dele.

### Fronteira

Muda: a célula da grade, o formulário de lançamento e o seletor "Adicionar tarefa". Não muda: o resto da página Timesheet.

### O que o produto precisa (fora do protótipo)

- O formulário de criação usa os campos do formulário de tarefa rápida que o produto já tem (Nome, Descrição, Responsável, Prioridade, Vencimento e Prazo final). No produto, deve ser o mesmo componente, e não uma cópia.

### CSS próprio

Nenhum.

### Ver

`evidencias/proposta-mais-um-lancamento-na-celula.jpg` · `evidencias/proposta-nova-tarefa-pela-grade.jpg`

## Rodada 5 · 2026-11-30

- **Pedido (literal):**
  - "no clickup, e se eu quiser ver os timesheets em tempos diferentes da SEMANA? tipo, do dia, do mes, do ano... é possível? se sim, tem que ser possível no nosso sistema também."
  - "ux dos campos de exceçoes por pessoa e padrao do workspace está ruim. veja como é no clickup pra trazer uma ux similar."
  - "em aprovaçao a ux ta boa, mas a ui ta ruim. meio "quebrado"."
  - "na tela de timesheet, pode ocupar melhor os espaços laterais."

### O ClickUp permite outros períodos?

Sim, pelo que a pesquisa de 30/11 registrou. A grade abre na semana, e o seletor de período aceita intervalo de datas. A aba de aprovações filtra por semana, 2 semanas, mês, trimestre e intervalo. A semana continua sendo a unidade de envio para aprovação. A central de ajuda do ClickUp recusou a leitura automática nesta rodada (403); a resposta vem das notas da pesquisa, em `pesquisa-de-mercado/runs/2026-11-30-timesheet-tarefas-rapidas/`.

### Período

- **Seletor Período** antes da navegação: Dia, Semana, Mês, Ano e Intervalo personalizado. Vale em Meu timesheet e em Timesheet da equipe.
- **As colunas mudam com o tamanho do período:**
  - até 14 dias (Dia, Semana, intervalo curto): 1 coluna por dia, e a célula aceita digitação, como antes;
  - até 93 dias (Mês, intervalo médio): 1 coluna por semana ("Sem. 2", "07-13/12");
  - acima disso (Ano, intervalo longo): 1 coluna por mês.
- **Fora da visão por dia, a grade só soma.** Uma linha acima da grade diz isso, e o cabeçalho da coluna de semana ou de mês abre aquele período. Do ano se chega ao mês, e do mês à semana, onde se registra.
- **Navegação:** setas e o botão do período atual ("Hoje", "Esta semana", "Este mês", "Este ano"). No intervalo, 2 campos de data. A seta de avançar não trava mais no período atual: o dia futuro aceita lançamento desde a rodada 4.
- **A aprovação fica na semana.** A aba Aprovações não mostra o seletor e sempre navega por semana. O "Enviar para aprovação" e a coluna Semana da equipe só aparecem na visão Semana.
- O resumo diz "Total do período" e "Jornada do período" fora da semana; a jornada soma os dias de trabalho do período inteiro.
- A lista de Lançamentos filtra pelo mesmo período.

### Jornada, no modelo do "Cronograma de trabalho" do ClickUp

- **Padrão do workspace** numa caixa só:
  - "Dias de trabalho": 7 botões que ligam e desligam;
  - "Horas por dia": 1 campo, que vale para todos os dias ligados;
  - "Horas diferentes em cada dia": chave que abre 1 campo por dia, só nos dias ligados;
  - resumo à direita, "8h por dia · 40h por semana".
- **Exceções por pessoa** numa lista: avatar, nome e o resumo da jornada ("seg a qui · 4h por dia · 16h por semana"). "Editar" abre o mesmo editor do padrão dentro da linha. Pessoa nova entra com o padrão e já abre na edição.
- Saíram os 7 campos soltos por pessoa da rodada 2.

### Aprovação, com a tela padronizada

- **Prazo semanal e Aprovador padrão lado a lado, com a mesma largura.** O prazo virou dia da semana e hora, num grupo só. A ajuda do aprovador padrão fica abaixo dos 2.
- **Cada lista é uma caixa:** as linhas, e a última linha é o "Adicionar grupo" ou "Adicionar pessoa", na largura da caixa. Lista vazia mostra 1 linha de texto, e o adicionar continua no mesmo lugar.
- **As linhas seguem o mesmo desenho:** avatar, nome, select do aprovador com a mesma largura nas 2 listas, e o X. Tudo no tamanho sm.
- O painel lateral passou de `max-w-xl` para `max-w-2xl`.

### Largura da página

O contêiner da página Timesheet passou de 1152px fixos e centralizados para a largura da área de conteúdo, até 1920px, com margem de 16px no celular, 24px no tablet e 32px no desktop. Na tela de 2133px, a grade vai de ponta a ponta. A coluna Tarefa ocupa 34% na semana, 24% no ano e o espaço que sobra na visão Dia, onde a coluna do dia tem largura fixa. Conferido também a 800px: a barra quebra em 2 linhas e a grade rola na horizontal.

### Fronteira

Muda: a barra de período, a grade, a tabela da equipe, a largura da página e o painel Configurações. Não muda: o timer, o formulário de lançamento, a tarefa e a aba Aprovações.

### O que o produto precisa (fora do protótipo)

- O prazo semanal (dia e hora) e a regra "horas diferentes em cada dia" precisam ser gravados; no protótipo, o prazo não é salvo.
- Feriado e folga com capacidade 0h, como no ClickUp, ficam para a fase da jornada.

### CSS próprio

Nenhum.

### Ver

`evidencias/proposta-timesheet-da-semana.jpg` · `evidencias/proposta-periodo-mes.jpg` · `evidencias/proposta-configuracao-da-jornada.jpg` · `evidencias/proposta-configuracao-da-aprovacao.jpg`

## Rodada 6 · 2026-11-30

- **Pedido (literal):**
  - "quando eu olho o MEU timesheet, la no clickup, eu consigo ver o status de submissao? submetido, aprovado... qualquer coisa assim? investigue. se nao for possível no clickup, no nosso é interessante ter isso? justifique."
  - "pode aplicar isso sim"

### O ClickUp mostra o status de envio?

Sim, pelo artigo da central de ajuda do ClickUp (lido no Chrome em 30/11). O status aparece ao lado das datas da semana, no próprio timesheet: Pending (enviada, travada), Changes needed (devolvida, editável) e Approved (travada). A pessoa também vê os próprios envios na aba Approvals, com abas por status. A semana que nunca foi enviada não ganha chip na tela. A conta de exploração não tinha aprovação configurada, então o chip não foi visto por dentro. Notas e print em `pesquisa-de-mercado/runs/2026-11-30-timesheet-tarefas-rapidas/evidencias/` (`clickup-ajuda-status-ao-lado-da-semana.jpg` e a seção 7 de `notas/clickup_timesheets_permissoes_relatorios.md`).

### Status ao lado das datas

- **Chip ao lado das datas**, em qualquer semana, atual ou passada: "Não enviada", "Enviada", "Alterações solicitadas" ou "Aprovada", com ícone e cor. Vale no Meu timesheet e na semana da pessoa aberta pela equipe.
- **Diferença do ClickUp:** a semana nunca enviada mostra "Não enviada". Sem a marca, a pessoa não distingue "esqueci de enviar" de "não carregou". O rótulo "Aberta" das rodadas anteriores virou "Não enviada".
- O chip só aparece na visão Semana: é a unidade do envio.
- O badge que ficava à direita, ao lado do botão de enviar, saiu, e o do cabeçalho da pessoa aberta também. O status fica num lugar só.

### Envio de semana passada

- O botão de enviar aparece em qualquer semana até a atual. Antes, só na semana atual.
- Na semana devolvida, o botão diz "Reenviar para aprovação".
- **A trava agora vale por semana:** enviar a semana de 23/11 trava só aquela semana. Num intervalo de 2 semanas, uma pode estar travada e a outra não.

### Motivo do pedido de alterações

- O motivo que o aprovador escreve em "Solicitar alterações" fica guardado com a semana.
- Na semana devolvida, o aviso diz o que fazer e mostra "Pedido de <aprovador>: <motivo>".
- **Acréscimo do ENSPACE:** a ajuda do ClickUp não mostra o motivo na tela do timesheet.

### Semana devolvida fora da tela

Quando outra semana sua está com alterações solicitadas, um aviso no topo diz quantas são, com "Abrir semana <datas>" (abre a mais antiga) e "Ver meus envios". O aviso some quando a semana devolvida é a que está na tela, porque ali o aviso da própria semana já aparece.

### Meus envios

- Botão "Meus envios" no topo, ao lado de Exportar. Abre um painel lateral com as suas semanas, da mais nova para a mais antiga: a semana atual e toda semana com lançamento ou com envio.
- Cada linha: as datas, "Semana atual" quando é o caso, o status, "Registrado X / jornada" e "Abrir semana". A devolvida mostra o motivo.
- Filtro por status, com a contagem: Todas, Alterações solicitadas, Aprovada, Não enviada.

### Status na visão Mês

Nas colunas de semana da visão Mês, o ícone do status aparece ao lado de "SEM. n". O tooltip do cabeçalho diz o status por extenso.

### Aprovações abertas a partir do Mês

A aba Aprovações trabalha por semana. Vindo do Mês, do Ano ou de um Intervalo, ela abre na semana atual, se a semana cai no período; senão, na primeira semana que começa dentro dele. Antes, a aba abria na semana do dia 1, que podia ser do mês anterior.

### Dado do mock

- O status passou a ser guardado por pessoa e por semana ("pessoa:segunda-feira"), não mais 1 status por pessoa.
- Bruna tem a semana de 23/11 devolvida e as 3 anteriores aprovadas, com lançamentos de segunda a sexta.

### Fronteira

Muda: a barra de período (chip), o topo (botão Meus envios e aviso), o botão de enviar, o cabeçalho das semanas na visão Mês e o painel novo. Não muda: a grade da semana, o timer, o formulário de lançamento, a tabela da equipe e a tela da aba Aprovações.

### O que o produto precisa (fora do protótipo)

- Guardar o status e o motivo por pessoa e por semana, com a data de cada mudança.
- Enviar a notificação de "alterações solicitadas" com o motivo, que o aviso da tela repete.

### CSS próprio

Nenhum.

### Ver

`evidencias/proposta-semana-devolvida.jpg` · `evidencias/proposta-meus-envios.jpg` · `evidencias/proposta-status-no-mes.jpg` · `evidencias/proposta-status-na-equipe.jpg`

## Rodada 7 · 2026-11-30

- **Pedido (literal):**
  - "a interface de aprovaçao parece estar pobre. no clickup, como ela funciona? eu nao deveria poder acessar a tarefa na hora de aprovar? eu vejo so a linha com o tempo. como vou aprovar só assim? e solicitar alteraçoes realmente é um botao cru ali no clickup? pode olhar de novo em tela o clikcup pra pegar inspiraçao pra melhorar nosso prototipo"

### O que o ClickUp faz, visto em tela

Teste no ClickUp da redatora, com o sim dela: ela entrou como quem envia e como quem aprova, enviou uma semana de teste e revisou. Tudo desfeito depois: lançamentos na lixeira do ClickUp e lista de aprovações de volta a 0. Notas e prints na pesquisa (`pesquisa-de-mercado/runs/2026-11-30-timesheet-tarefas-rapidas/`, seção 8 das notas do ClickUp).

- **A lista:** sub-abas Revisar, Alterações solicitadas, Aprovado e Todos; filtros de proprietário, equipe e período. Colunas: pessoa e datas, rastreado, capacidade, faturável e acima da capacidade.
- **A linha abre uma página de revisão inteira:** topo com datas, pessoa, data e hora do envio, status, aprovador e as ações; resumo do rastreado contra a capacidade e do faturável; a mesma grade da pessoa, em leitura, com os lançamentos abertos (horário e faturável).
- **A tarefa abre por cima:** o nome da tarefa na grade abre a tarefa inteira num modal sobre a revisão.
- **Painel Atividade:** o histórico ("enviado para aprovação") e os comentários.
- **Solicitar alterações não é um botão cru:** abre o modal "Solicitar alterações e desbloquear", que explica o efeito e tem "Comentários (opcional)". O pedido vale para a semana inteira: não marca linha.
- **A própria semana não se aprova:** o ClickUp respondeu "Forbidden Exception APPROVAL_011" quando a redatora tentou revisar a semana dela.

### O que muda no protótipo

1. **A lista vira a fila de todas as semanas**, de qualquer data, como no ClickUp. A navegação semana a semana sai da aba; entra o filtro "Semana" (todas ou uma). As sub-abas mostram a contagem.
2. **Colunas novas:** "Enviada em", registrado contra a jornada com barra, faturável e "Pontos para conferir" (acréscimo do ENSPACE, com a lista no tooltip). O status aparece só em Todas.
3. **Ações na 1ª coluna, no menu vertical:** Revisar, Aprovar e Solicitar alterações. A seleção aprova várias semanas de uma vez, com Desfazer.
4. **A linha abre a página de revisão** (`_RevisaoDaSemana.vue`): voltar, pessoa, datas, status, "Enviada por X em data, hora", a posição na fila ("1 de 2 para revisar") com anterior e próxima, Atividade, Solicitar alterações e Aprovar. Semana aprovada mostra Reabrir semana.
5. **Pontos para conferir** (acréscimo do ENSPACE; o ClickUp mostra só "acima da capacidade"): dia de trabalho sem lançamento, lançamento sem tarefa, lançamento editado depois de gravado, horário sobreposto e acima da jornada.
6. **A grade da pessoa, em leitura, com todos os lançamentos abertos.** O nome da tarefa abre o painel da tarefa por cima, como no ClickUp. Isso vale também para Meu timesheet e para a equipe: a seta abre os lançamentos e o nome abre a tarefa.
7. **Apontar o ajuste na linha** (acréscimo do ENSPACE): no menu da linha, "Apontar ajuste nesta linha" pede o que ajustar. A linha fica marcada, e o botão passa a "Solicitar alterações (n)".
8. **O modal do pedido**, no modelo do ClickUp: "Solicitar alterações e liberar a semana", com o efeito explicado. Ele lista as linhas apontadas, cada uma com o ajuste e o X para tirar. "O que precisa mudar" é obrigatório só quando nenhuma linha foi apontada.
9. **Aprovar leva à próxima semana da fila**, com Desfazer no aviso; sem próxima, volta à lista.
10. **Painel Atividade:** envio, reenvio, retirada, pedido de alterações (com o texto e as linhas apontadas), aprovação, reabertura e comentários, com campo para comentar.
11. **Quem corrige vê o ajuste na própria linha:** na semana devolvida, Meu timesheet mostra a linha marcada e o ajuste escrito embaixo do nome da tarefa.

### Dado do mock

- A semana do Caio (30/11) traz os 4 pontos para conferir: 1 lançamento editado, 1 sem tarefa, 2 com horário sobreposto e quinta-feira sem lançamento.
- Cada semana enviada tem histórico; a do Eduardo traz uma troca de comentários antes da aprovação.
- A semana devolvida da Bruna (23/11) e a da Fernanda (30/11) têm linhas apontadas.
- O motivo da Fernanda passou a citar a tarefa que ela tem (notas fiscais).

### Fronteira

Muda: a aba Aprovações inteira (lista, revisão e modais), o nome da tarefa na grade (abre a tarefa) e a linha da semana devolvida (mostra o ajuste). Não muda: a casca, o timer, o formulário de lançamento, a tabela da equipe, Meus envios e as configurações.

### O que o produto precisa (fora do protótipo)

- Guardar o histórico de cada semana: quem fez o quê e quando (envio, reenvio, retirada, pedido, aprovação, reabertura, comentário).
- Guardar as linhas apontadas no pedido, por tarefa, e apagar quando a semana for aprovada.
- Calcular os pontos para conferir no servidor, para a lista e a revisão mostrarem o mesmo número.
- Barrar a aprovação da própria semana, como o ClickUp faz.

### CSS próprio

Nenhum.

### Ver

`evidencias/proposta-aprovacoes-fila.jpg` · `evidencias/proposta-revisao-da-semana.jpg` · `evidencias/proposta-revisao-abre-tarefa.jpg` · `evidencias/proposta-linha-apontada.jpg` · `evidencias/proposta-pedir-alteracoes.jpg` · `evidencias/proposta-ajuste-na-linha.jpg`

## Rodada 8 · 2026-11-30

- **Pedido (literal):**
  - "tem que deixar o front da nossa tela de timesheet muito mais aprecida com a do clickup. pode tentar copiar mesmo. a deles é muito mais usual, como no print que voce mandou (só que no seu print ta apertadinho) / pode deixar a usabilidade das tabelas/grades dessa tela bem parecidas!"
  - No meio da rodada: "pode tirar o chat de "atividade" do nosso prototipo. essa parte nao vamos copiar do clickup"

### Referência

As capturas do ClickUp da pesquisa (`pesquisa-de-mercado/runs/2026-11-30-timesheet-tarefas-rapidas/evidencias/`): Minha planilha de horas, a linha aberta, a visão de entradas de tempo, Todas as planilhas de horas, Aprovações e a página de revisão que a redatora mandou no chat.

### O que muda no protótipo

1. **Barra de abas do ClickUp:** o nome da página à esquerda, as abas sublinhadas sem ícone, e Meus envios, Exportar e Configurações à direita.
2. **Período em destaque:** as setas antes, as datas em letra grande e o menu do tipo de período (Dia, Semana, Mês, Ano, Intervalo personalizado, "Ir para o período atual") no próprio rótulo. O seletor de tipo e o botão "Esta semana" saem.
3. **Chips de filtro:** Status faturável (Todos, Somente faturáveis, Somente não faturáveis), Ocultar tarefas concluídas e Ordenar (Data de adição, Nome da tarefa, Tempo registrado). À direita, Ocultar fins de semana e o seletor Grade | Lançamentos.
4. **A grade:**
   - o total do dia mora no cabeçalho da coluna, com a barra contra a jornada; a coluna Total fica no fim, com a barra da semana; o rodapé "Total do dia" e os 3 cartões de resumo saem;
   - hoje tem o traço escuro no topo da coluna; colunas separadas por linha; célula vazia mostra "-" e o valor fica à direita; a célula em edição ganha a moldura escura;
   - a linha da tarefa: nome, e embaixo o ícone do status, o status e o item ligado (o "Localização" do ClickUp); o botão redondo de play inicia o timer naquela tarefa;
   - aberta, a linha mostra "n lançamentos" e cada lançamento com o horário, o círculo de faturável e a nota;
   - "+ Adicionar tarefa" é o botão escuro embaixo da grade.
5. **Lançamentos agrupados por dia**, como as "entradas de tempo" do ClickUp: o dia com o total sobre a jornada e a barra; colunas Tarefa (com status e item), Descrição, Faturável, Início, Fim e Tempo registrado; "+ Adicionar lançamento" no fim de cada dia abre o formulário naquele dia. O dia se recolhe pela seta.
6. **Timesheet da equipe** no modelo de "Todas as planilhas de horas": "Pessoas (n)", a jornada embaixo do nome, o status da semana, o botão "Abrir" e cada dia numa caixa cinza com a barra.
7. **Aprovações:** título grande, sub-abas sublinhadas com a contagem, chips Pessoa e Semana, e colunas separadas como as do ClickUp: Registrado (com barra), Jornada, Faturável e Acima da jornada.
8. **A revisão abre em tela cheia** (substituído na rodada 10, item 11), como no ClickUp, e não fica mais apertada:
   - topo com as datas em destaque, a pessoa e "Enviada por", o status, a fila, Solicitar alterações, Aprovar e o X que fecha;
   - resumo "Horas de <pessoa>": o total, o tempo registrado contra a jornada com a barra e o anel de Faturável e Não faturável;
   - o chip Status faturável e Ocultar fins de semana sobre a grade;
   - a tarefa abre por cima da revisão, num painel da própria revisão.
9. **Sem o painel Atividade** (histórico e comentários), por decisão da redatora: essa parte do ClickUp não se copia. O pedido de alterações continua chegando à pessoa pelo aviso da semana devolvida e pelo ajuste na linha.

### Diferenças de propósito em relação ao ClickUp

- **Ações primeiro:** o menu ⋮ vertical fica no início da linha, padrão de toda tabela do ENSPACE. O ClickUp põe o ⋯ no fim.
- **Sem a coluna Etiquetas:** as tarefas rápidas não têm etiqueta.
- **Pontos para conferir (Alertas desde a rodada 10) e o ajuste na linha** continuam na revisão (acréscimos do ENSPACE desde a rodada 7).

### Fronteira

Muda: o topo da página Timesheet, a grade, a lista de lançamentos, a tabela da equipe, a lista de Aprovações e a revisão. Não muda: a casca, o timer do topo, o formulário de lançamento, Meus envios, as configurações e a tela de Tarefas Rápidas.

### O que o produto precisa (fora do protótipo)

- Nada novo além da rodada 7. O histórico da semana deixa de ter tela; guardar quem enviou, pediu e aprovou continua necessário para "Enviada por" e para o aviso da semana devolvida.

### CSS próprio

Nenhum. O anel do faturável é um SVG com as cores do tema.

### Ver

`evidencias/proposta-timesheet-da-semana.jpg` · `evidencias/proposta-grade-linha-aberta.jpg` · `evidencias/proposta-chip-faturavel.jpg` · `evidencias/proposta-menu-do-periodo.jpg` · `evidencias/proposta-lancamentos-por-dia.jpg` · `evidencias/proposta-timesheet-da-equipe.jpg` · `evidencias/proposta-aprovacoes-fila.jpg` · `evidencias/proposta-revisao-da-semana.jpg` · `evidencias/proposta-revisao-abre-tarefa.jpg` · `evidencias/proposta-linha-apontada.jpg` · `evidencias/proposta-pedir-alteracoes.jpg`

## Rodada 9 · 2026-11-30

### Pedido

1. O ajuste da linha só se apontava na grade da revisão. Apontar também no modal "Solicitar alterações".
2. A lateral Meus envios estava pobre. Ver como o ClickUp faz e, se for tão simples quanto a nossa, propor melhorias visuais.
3. No popup "Registrar tempo" do timer do topo, o campo Tarefa deve criar tarefa nova, com o mesmo atalho de relacionamento usado na grade.

### Referência

A lateral de aprovações do ClickUp (anotações da pesquisa da rodada 1, `PESQUISA.md` e central de ajuda, vistas em 30/11/2026): uma tabela com as abas Para revisar, Alterações solicitadas, Aprovadas e Todas, as colunas faturável, não faturável, capacidade, acima da capacidade e status, e o "Retirar" no ⋯ do hover. É tão simples quanto a nossa, então o desenho abaixo é proposta do ENSPACE.

### O que muda no protótipo

1. **Modal "Solicitar alterações":**
   - o botão "Apontar ajuste em uma linha" abre o formulário dentro do modal: a linha (as tarefas da semana que ainda não têm ajuste, com o tempo de cada uma, e "Sem tarefa" por último) e o que ajustar;
   - "Adicionar ajuste" põe a linha na lista; o lápis reabre o formulário para editar; o X remove;
   - o ajuste apontado aqui também aparece na grade da revisão, e vice-versa;
   - vale nos 2 caminhos: o botão da revisão e o ⋮ da fila de Aprovações;
   - com todas as linhas apontadas, o botão some e o modal avisa.
2. **Meus envios, redesenhada:**
   - 4 contadores no topo (Para corrigir, Aguardando, Aprovadas, Não enviadas), cada um com o ícone e a cor do status; o clique filtra a lista, e o segundo clique tira o filtro;
   - as semanas agrupadas por mês, cada uma num cartão com a cor do status na borda esquerda;
   - abaixo das datas, o último passo com quem e quando: "Devolvida por Eduardo Prado em 30/11, 09:30";
   - 7 barras com as horas de cada dia (o dia com tempo acima da jornada fica laranja; o tooltip diz o dia e as horas), o total contra a jornada, o faturável e a barra da semana;
   - a semana devolvida mostra o motivo do aprovador e os ajustes apontados em cada linha;
   - o botão muda com o status: Corrigir semana (devolvida), Enviar semana (não enviada, com o timer parado), Abrir semana (as demais);
   - o ⋮ do cartão tem Abrir semana e, na semana aguardando, Retirar envio.
   - a lateral ficou mais larga para caber as barras.
3. **"+ Nova tarefa" no campo Tarefa do popup do timer:**
   - o rodapé do seletor tem o botão verde "+ Nova tarefa", o mesmo do campo de relacionamento do produto e do "+ Adicionar tarefa" da grade;
   - abre o formulário "Nova tarefa rápida" com o que foi buscado como nome e a pessoa do "Registrar para" como responsável;
   - ao criar, o popup continua aberto e a tarefa nova já fica escolhida no campo;
   - o formulário de criação virou um só (`_NovaTarefa.vue`), usado na grade e no popup;
   - o aviso passou a dizer só "Tarefa "<nome>" criada.", que serve aos 2 lugares.

### Fronteira

Muda: o modal "Solicitar alterações", a lateral Meus envios e o campo Tarefa do formulário "Registrar tempo". Não muda: a grade, a revisão, Aprovações, a casca e o resto da página.

### O que o produto precisa (fora do protótipo)

- Nada novo: os contadores, as barras e o último passo saem do que a rodada 7 já guarda (status, histórico da semana e ajustes por linha).

### CSS próprio

Nenhum.

### Ver

`evidencias/proposta-apontar-no-modal.jpg` · `evidencias/proposta-meus-envios.jpg` · `evidencias/proposta-meus-envios-escuro.jpg` · `evidencias/proposta-nova-tarefa-no-timer.jpg` · `evidencias/proposta-nova-tarefa-formulario.jpg`

## Rodada 10 · 2026-11-30

### Pedido

1. O owner define o ritmo de envio para o workspace inteiro, por grupo de pessoas, ou nos 2:
   - com padrão do workspace e regra de grupo, o grupo é exceção ao padrão;
   - só padrão: vale para todos;
   - só grupo: quem está fora dos grupos não tem padrão.
2. O owner pode permitir que a pessoa escolha o intervalo de envio. Isso passa por cima da regra do workspace. Sem nenhuma regra, o intervalo livre é o padrão.
3. A pessoa em 2 grupos com regras diferentes precisa de tratamento. Outro conflito que puder surgir precisa de tratamento previsto no front e no back.
4. Os outros pontos da proposta da rodada anterior ficam como propostos: status por lançamento, envio em lote, envio complementar e trava por lançamento.

### Referência

A pesquisa de mercado da rodada 9 (`pesquisa-de-mercado\runs\2026-11-30-aprovacao-de-timesheet-por-periodo\`):
- o ClickUp envia e aprova só a semana inteira;
- Replicon, Workday e SAP deixam o período do timesheet por grupo ou por política;
- Harvest e Tempo travam o lançamento aprovado e aceitam lançamento novo no período;
- Clockify e Replicon têm reenvio do período devolvido.

### Precedência

| Camada | Ritmo de envio | Aprovador |
|---|---|---|
| 1. Exceção por pessoa | vale primeiro | vale primeiro |
| 2. Regra do grupo | vale para os membros | vale para os membros |
| 3. Padrão do workspace | vale para o resto | vale para o resto |
| Nenhuma | intervalo livre, sem prazo | sem aprovação |

- **Intervalo livre:** a opção existe nas 3 camadas. Ligada, a pessoa envia o intervalo que quiser, e o ritmo da camada vira o prazo: o período inteiro precisa estar enviado até o fim do prazo.
- **"A cada lançamento":** cada lançamento sai para aprovação quando é salvo. O intervalo livre fica desligado nesse ritmo.
- **Prazo:** dias úteis depois do último dia do período, e a hora. Ele saiu da aba Aprovação e foi para a aba Envio.
- **Mudança de regra:** vale a partir do próximo período. Os envios feitos antes não mudam.

### O que muda no protótipo

1. **Configurações > Envio**, aba nova entre Jornada e Aprovação:
   - padrão do workspace (Diário, Semanal, Mensal, A cada lançamento ou Não definido), com o "?" de cada opção;
   - prazo do envio;
   - interruptor "Intervalo livre", com a explicação embaixo dele (o mesmo nome das linhas de grupo e de pessoa);
   - aviso quando o padrão fica Não definido: quem não está num grupo com regra fica sem prazo, sem lembrete e sem atraso;
   - "Vale a partir de <data>" quando o padrão muda;
   - listas Por grupo e Exceções por pessoa, cada linha com o ritmo e o "Intervalo livre";
   - seção de conflitos: cada pessoa em grupos com regras diferentes, o que diverge (Ritmo, Aprovador) e o seletor "Grupo que vale". A escolha vale para o ritmo e para o aprovador.
2. **Configurações > Aprovação:** o "Conferir quem aprova" diz quem pode aprovar enquanto o conflito está aberto.
3. **Timesheet:**
   - botão "Enviar para aprovação (n)" no lugar de "Enviar semana" e "Retirar envio";
   - selo do ritmo da pessoa no topo, com a camada que decidiu no tooltip;
   - status em qualquer visão (dia, semana, mês, intervalo); "Enviado em parte" quando o período tem lançamento enviado e não enviado;
   - na lista, coluna Envio com o status de cada lançamento e o cadeado no enviado ou aprovado;
   - na grade, o status de cada dia, semana ou mês no cabeçalho e o status de cada lançamento na linha. A célula segue aberta: o tempo novo entra como não enviado;
   - na equipe, o ritmo de cada pessoa abaixo do nome.
4. **Modal "Enviar para aprovação":**
   - com ritmo: a lista dos períodos com lançamento por enviar, todos marcados. Cada período vira 1 envio;
   - selos Reenvio (envio devolvido), Complementar (período que já tem envio) e Fora do prazo;
   - intervalo livre: De e Até, com o resumo por dia e o total;
   - o timer em andamento não impede o envio: o tempo dele fica de fora.
5. **Aprovações e revisão:**
   - a fila é de envios: dia, semana, mês, 1 lançamento ou intervalo, com o tipo e o selo Complementar;
   - o filtro de semana mostra os envios que cruzam a semana;
   - envio de 1 lançamento ou complementar não tem jornada nem "Acima da jornada";
   - a revisão mostra só o lote do envio.
6. **Meus envios**, simplificada no modelo do ClickUp (pedido da redatora no meio da rodada: o desenho da rodada 9 tinha informação visual demais para uma lateral):
   - saem os contadores, os cartões por mês, as barras por dia e o bloco de motivo e ajustes;
   - ficam as abas de status com o número de cada uma (Todos, Para corrigir, Aguardando, Aprovados, Não enviados) e uma tabela com 1 linha por envio: o ⋮ na 1ª coluna, o período (com o tipo e o último passo, ou o prazo, embaixo), o registrado, o faturável e o status;
   - o motivo da devolução aparece no tooltip do status; os ajustes das linhas aparecem na grade, ao abrir o envio;
   - o clique na linha abre o período; o ⋮ tem Abrir, Corrigir ou Enviar e Retirar envio.
7. **Andaime:** "Ritmo da Bruna" troca o ritmo de "você" para percorrer cada caso.
8. **Textos de quem envia e do owner** (pedido da redatora no meio da rodada): avisos, Meus envios, Aprovações, revisão, histórico e pedido de alterações deixam de falar em "semana" e passam a falar em envio ou período, nos 3 idiomas. Exemplos: "1 envio com alterações solicitadas", "Devolvido por", "Aprovar 2 envios", "Todos os envios foram revisados". O filtro de semana em Aprovações continua "Semana": ele filtra por semana do calendário.
9. **Timer do topo:** o chip mostra só o relógio e o ■, como no ClickUp. O nome da tarefa saiu do chip, que crescia demais. O hover mostra a tarefa e o tempo de hoje; o clique abre o painel de sempre. No ClickUp, o clique no timer abre o tempo de hoje contra a jornada e a edição do início ([Track time on tasks](https://help.clickup.com/hc/en-us/articles/6304106812823-Track-time-on-tasks), [Edit time entries](https://help.clickup.com/hc/en-us/articles/24081324850711-Edit-time-entries), vistos em 30/11/2026); a tarefa no hover é pedido de cliente no fórum deles ([Timer hard to see](https://feedback.clickup.com/feature-requests/p/timer-hard-to-see)), sem entrega confirmada.
10. **Tamanho do botão de envio** (pedido da redatora): "Enviar para aprovação" usa o tamanho sm, o mesmo do "Nova tarefa" e dos botões do topo da tela; o selo do ritmo tem a mesma altura (28 px).
11. **A revisão abre dentro da aba Aprovações** (pedido da redatora): a revisão ocupa o lugar da lista, na largura e na altura da própria tela, com "Voltar para Aprovações" no topo, como a pessoa aberta no Timesheet da equipe. Sai a tela cheia da rodada 8 (item 8) e o X. Os botões da revisão passam ao tamanho sm.
12. **Alertas, sem IA** (pergunta da redatora: dá para fazer no back sem IA?). Dá: cada alerta é uma regra fixa sobre os lançamentos do envio, calculada no back a cada leitura. "Pontos para conferir" passa a se chamar "Alertas", e o "?" ao lado do título, na revisão e na coluna de Aprovações, mostra o critério de cada um:

   | Alerta | Dispara quando | Não vale para |
   |---|---|---|
   | Dia de trabalho sem lançamento | dia do período, até hoje, com jornada maior que 0 e nenhum lançamento da pessoa | envio de 1 lançamento e envio complementar |
   | Lançamento sem tarefa | lançamento do lote sem tarefa vinculada | |
   | Lançamento editado | duração, horário ou tarefa alterados depois que o lançamento foi gravado (a marca de editado já existe no lançamento) | |
   | Horário sobreposto | 2 lançamentos da mesma pessoa em que o início de um é antes do fim do outro e o fim é depois do início do outro | |
   | Acima da jornada | total do lote maior que a soma da jornada dos dias do período | envio de 1 lançamento e envio complementar |

   O alerta não bloqueia o envio nem a aprovação: só avisa o aprovador.
13. **Configurações e Meus envios mais enxutos** (pedido da redatora):
   - o interruptor do padrão, "Permitir que a pessoa escolha o intervalo de envio", fazia o mesmo que o "Intervalo livre" das linhas de grupo e de pessoa: passa a se chamar "Intervalo livre", com a explicação embaixo;
   - sai o "Conferir o ritmo de uma pessoa" da aba Envio;
   - sai o aviso amarelo da aba Aprovação. Ele tratava da pessoa em 2 grupos com regras diferentes, não da pessoa sem grupo, e repetia a seção de conflitos da aba Envio, onde o grupo se escolhe. O contador na aba Envio continua;
   - em Meus envios, a aba "Por enviar" passa a "Não enviados", o mesmo nome do status das linhas.
14. **A pessoa aberta no Timesheet da equipe vira a 1ª linha do conteúdo** (pergunta da redatora: a posição do Voltar é a melhor?). "Voltar para a equipe", o avatar e "Timesheet de <nome>" sobem para cima do período e dos filtros, com uma linha embaixo. No lugar antigo, entre os filtros e a grade, o Voltar parecia ação da tabela, e o período e os filtros não diziam de quem eram. O ClickUp põe a seta, o avatar e o nome na mesma posição ("Todas as planilhas de horas", visto em 01/12/2026), e a revisão em Aprovações já abre com o Voltar no topo (item 11).
15. **"+ Adicionar tarefa" continua tarefa** (pergunta da redatora: no ClickUp o botão cria tarefa ou tempo?). No ClickUp, o botão põe na grade a linha de uma tarefa que já existe, e o tempo entra digitado na célula. O ClickUp aceita tempo sem tarefa (modal "Rastrear tempo", linha "No task selected" na grade): o botão é de tarefa porque a linha da grade é a tarefa, não por falta de tempo sem tarefa. O protótipo já segue esse modelo: a linha "Sem tarefa" recebe o tempo sem tarefa, que entra pelo timer do topo e pelo formulário de tempo; o "+ Nova tarefa" no rodapé do seletor cria a tarefa que falta. Nada muda.
16. **O ENSPACE segue o plano Business do ClickUp no tempo** (decisão da redatora). No ClickUp, tempo sem tarefa, tempo para outra pessoa, nota, faturável e edição na planilha são do Business e acima; no ENSPACE, valem para todo workspace, sem limite de uso (as tags de lançamento continuam fora, rodada 1). O que faltava: a grade vazia ganha o 3º atalho "Registrar tempo", que abre o painel do timer do topo com "Sem tarefa" escolhido, como o "Rastrear tempo" da grade vazia do ClickUp. O texto do vazio passa a "Adicione tarefas à grade ou registre o tempo, com ou sem tarefa."
17. **Topo das 3 abas no padrão das listas do ENSPACE** (pedido da redatora em 01/12/2026, com o print da Central de agentes de IA como referência). Substitui o esqueleto de 3 linhas aprovado no mesmo dia (`proposta-r10-esqueleto-topo.png`), que usava chips de contorno e o botão em rosa suave e se afastava do produto.
    - **Abas:** com ícone e a linha fina embaixo da ativa (UTabs link), como na Central. Sem título de página: a trilha do topo já diz onde se está. A barra das abas fica presa ao rolar e não encolhe quando o conteúdo passa da altura da tela (em Meu timesheet, numa janela baixa, ela ficava espremida).
    - **1 faixa logo abaixo das abas** (`_BarraDaLista.vue`, cópia da barra da Central, que veio de Relatórios, Logs de auditoria e Credenciais em develop), com a borda de baixo:
      - à esquerda, as setas e o filtro de período (item 19), o status do envio ao lado (Meu timesheet) e, depois de um divisor, os filtros discretos: ícone, valor e seta, em cinza; o filtro fora do padrão fica em destaque;
      - Meu timesheet: Grade ou Lançamentos (vira filtro, como a troca de visualização das categorias), Faturável, ordem e Exibir (ocultar tarefas concluídas e fins de semana, que saem do chip e do interruptor);
      - Timesheet da equipe: Pessoa, Faturável e Exibir;
      - Aprovações: o campo da data e o período (item 19), e o status da fila vira o filtro "Revisar (3)", como o "Todos (8)" da Central, no lugar do seletor de 4 botões; depois, Pessoa;
      - à direita, "Meus envios" e Exportar em cinza, Configurações com o nome escrito (item 20) e o botão principal cheio e pequeno, como o "Criar Novo Agente": "Enviar para aprovação (n)" em Meu timesheet e "Aprovar selecionados" em Aprovações; a equipe não tem botão principal.
    - **O ritmo e o prazo** ("Envio semanal · Prazo: seg., 07/12, 18:00") saem da faixa e ficam em texto cinza na 1ª linha do conteúdo de Meu timesheet, acima dos avisos e da grade.
    - **A linha Voltar** (pessoa aberta na equipe) é a 1ª linha do conteúdo, abaixo da faixa.
    - Todos os controles da faixa medem 28 px (medido na tela). O que muda: só o topo das 3 abas. O que não muda: a casca, as tabelas, a grade e os painéis.
    - Ver `evidencias/proposta-r10-topo-meu.jpg`, `proposta-r10-topo-equipe.jpg`, `proposta-r10-topo-aprovacoes.jpg` e as versões `-escuro`.
18. **Lançamentos de 2 ou mais pessoas abrem fechados** (pedido da redatora em 01/12/2026). No painel "Tempo registrado" da tarefa, a lista de lançamentos agrupada por pessoa abre com todos os grupos fechados quando há tempo de 2 ou mais pessoas; antes, o grupo de quem abriu vinha aberto. Com 1 pessoa só, o grupo abre aberto. Ver `evidencias/proposta-r10-lancamentos-fechados.jpg`.
19. **O filtro de período do produto nas 3 abas** (pedido da redatora em 01/12/2026: o seletor de data tem de ser o das listas do ENSPACE, o mesmo da Central de agentes de IA e de Tarefas Rápidas, e Aprovações tem de ser diferente da grade). `_PeriodoDaLista.vue` copia o filtro de período das tabelas do develop: botão cinza com o ícone de setas opostas e o período escrito; o painel abre os períodos prontos à esquerda e a data à direita, com "Dia único" e "Intervalo" embaixo.
    - **Aprovações, igual ao produto:** o campo da data ("Enviado em" ou "Período do envio", com a nota "Campo usado no filtro de período") e o período, que começa em "Todo o período". Os períodos prontos são os do produto: Todo o período, Últimos 7, 14 e 30 dias, Últimos 3 e 6 meses e Último ano. Com filtro, o ponto vermelho e o X "Limpar data". Em "Enviado em", entra o envio feito dentro do período; em "Período do envio", o envio cujo período cruza o filtro. Saem as setas e a lista de semanas.
    - **Meu timesheet e equipe, o mesmo botão e o mesmo painel:** a grade sempre mostra um período, então os prontos são de calendário (Esta semana, Semana passada, Este mês, Mês passado, Este ano) e não há "Todo o período" nem X. As setas ficam, para andar de período em período. "Dia único" abre 1 dia; "Intervalo", um intervalo livre. Saem a lista Dia, Semana, Mês, Ano e Intervalo e o "Ir para o período atual": "Esta semana" faz o mesmo.
    - **Não deu: calendário.** O produto mostra um calendário no painel (`UCalendar`), que pede o pacote `@internationalized/date`, ausente neste repositório. No lugar, os campos de data do navegador: 1 em "Dia único", 2 em "Intervalo" (como na Central de agentes).
    - Para caber numa linha a 1.568 px, o filtro "Status faturável" mostra "Faturável", o nome do campo, como os filtros do produto; o título "Status faturável" fica no rótulo de acessibilidade. Na tela larga, o bloco da direita fica sempre na 1ª linha; quem quebra é o grupo dos filtros (em espanhol, por exemplo).
    - Ver `evidencias/proposta-r10-periodo-grade.jpg`, `proposta-r10-periodo-aprovacoes.jpg`, `proposta-r10-periodo-aprovacoes-filtrado.jpg` e `proposta-r10-campo-da-data.jpg`.
20. **Configurações com o nome escrito nas 3 abas** (pedido da redatora em 01/12/2026: o ícone sozinho não chamava atenção). O botão "Configurações" fica em contorno, com o ícone e o nome, à direita da faixa em Meu timesheet, na equipe e em Aprovações, só para quem configura (o owner). Ver `evidencias/proposta-r10-topo-aprovacoes.jpg`.

### Dados do mock

- O padrão é semanal. Comercial é diário, Financeiro é semanal, Jurídico é mensal com intervalo livre.
- Helena Ribeiro (Comercial) tem 3 dias enviados: 2 aprovados e 1 aguardando.
- Caio está em Financeiro (semanal, aprovadora Bruna) e em Comercial (diário, aprovador Eduardo): conflito de ritmo e de aprovador, sem grupo escolhido.
- Um lançamento de Bruna foi feito depois da aprovação da semana: ele vai num envio complementar.

### Conflitos previstos, com o tratamento no front e no back

| # | Conflito | Front | Back |
|---|---|---|---|
| 1 | Pessoa em 2 grupos com regras diferentes (ritmo ou aprovador) | Seção de conflitos com "Grupo que vale" e contador na aba Envio | Guarda o grupo que vale por pessoa e resolve na hora do envio. Sem escolha: o ritmo mais curto (a cada lançamento, diário, semanal, mensal), intervalo livre só se todos os grupos liberam, e qualquer aprovador dos grupos aprova. Recalcula quando a pessoa entra ou sai de um grupo em Gestão de Membros |
| 2 | O grupo que vale deixa de valer (a pessoa saiu do grupo, a regra foi removida) | O conflito volta para a lista sem escolha | Descarta a escolha que não aponta mais para um grupo da pessoa e aplica a regra sem escolha |
| 3 | Regra muda no meio do período | "Vale a partir de <data>" | Grava a regra com início no próximo período. O envio já feito guarda o intervalo, o lote e os aprovadores |
| 4 | Lançamento novo num período enviado ou aprovado | Fica não enviado; o período mostra "Enviado em parte" e vai como Complementar | Aceita o lançamento com status não enviado; o envio complementar é um envio novo com o mesmo intervalo |
| 5 | Editar ou excluir lançamento enviado ou aprovado | Cadeado e menu escondido; "Excluir linha" leva só os editáveis | Recusa a edição com 409. O owner edita, e a edição entra no histórico do envio |
| 6 | A data do lançamento sai do intervalo do envio | O lançamento sai do lote, com aviso | Tira o lançamento do lote (só em envio não enviado ou devolvido) |
| 7 | Timer rodando no envio | Aviso no modal; o tempo do timer fica de fora | Envia só lançamento gravado; o timer gera lançamento não enviado ao parar |
| 8 | Timer que passa da meia-noite | Conta no dia do início | O período do lançamento é o do início |
| 9 | Lançamento já em outro envio | O modal só lista o que não tem envio | Recusa com 409 o lote com lançamento de outro envio ativo |
| 10 | Aprovador perde o acesso ou sai do workspace | O envio aparece para o owner | O envio guarda os aprovadores do momento do envio; sem aprovador ativo, passa ao aprovador da regra atual e, sem ele, ao owner |
| 11 | 2 owners salvam as Configurações ao mesmo tempo | Aviso de que outra pessoa salvou, com Recarregar | Versão na configuração; salvar com versão antiga responde 412 |
| 12 | Intervalo livre com "A cada lançamento" | Interruptor desligado, com o motivo embaixo dele (padrão) ou no tooltip (linhas) | Recusa a combinação na validação |
| 13 | Nenhuma regra | Aviso na aba Envio: sem prazo, sem lembrete, sem atraso | A pessoa sem regra envia o intervalo que quiser e não entra no cálculo de atraso |
| 14 | O aprovador padrão aprovaria o próprio envio | Aviso na aba Aprovação, com o pedido de exceção | Ninguém aprova o próprio envio: vai ao owner |
| 15 | Retirar um envio já aprovado | Retirar só aparece no envio aguardando | Retirar só vale com status enviado |

O protótipo mostra os casos 1, 3, 4, 5, 6, 7, 9, 12, 13 e 14. Os casos 2, 8, 10, 11 e 15 ficam para o back: o protótipo não tem Gestão de Membros, sessão de outro owner nem relógio real. No caso 3, o protótipo aplica a regra na hora e só mostra a data em que ela passaria a valer.

### Fronteira

Muda: Configurações (aba Envio), o envio na página Timesheet, Aprovações, a revisão e Meus envios. Não muda: a casca, as Tarefas Rápidas, o timer do topo e o formulário de lançamento.

### O que o produto precisa (fora do protótipo)

- Entidade de envio: pessoa, intervalo, tipo, lote de lançamentos, status, histórico, aprovadores do momento do envio e a marca de complementar.
- Status por lançamento, derivado do envio que o contém.
- Regras de envio nas 3 camadas, com data de início, e o grupo que vale por pessoa.
- Rotas para enviar o lote, retirar, aprovar e devolver com ajustes por linha. O back valida o lote (casos 5, 6 e 9).
- Lembrete e atraso pelo prazo do ritmo, só para quem tem regra.

### CSS próprio

Nenhum.

### Ver

`evidencias/proposta-r10-aprovacoes-escuro.jpg` · `evidencias/proposta-r10-aprovacoes.jpg` · `evidencias/proposta-r10-config-aprovacao.jpg` · `evidencias/proposta-r10-config-conflitos-es.jpg` · `evidencias/proposta-r10-config-conflitos.jpg` · `evidencias/proposta-r10-config-envio.jpg` · `evidencias/proposta-r10-enviar-en.jpg` · `evidencias/proposta-r10-enviar-livre.jpg` · `evidencias/proposta-r10-enviar.jpg` · `evidencias/proposta-r10-meus-envios.jpg` · `evidencias/proposta-r10-meus-envios-escuro.jpg` · `evidencias/proposta-r10-revisao.jpg` · `evidencias/proposta-r10-revisao-escuro.jpg` · `evidencias/proposta-r10-alertas-regras.jpg` · `evidencias/proposta-r10-timer-hover.jpg` · `evidencias/proposta-r10-timer-painel.jpg` · `evidencias/proposta-r10-timesheet.jpg` · `evidencias/proposta-r10-timesheet-escuro.jpg` · `evidencias/proposta-r10-equipe-pessoa.jpg` · `evidencias/proposta-r10-equipe-pessoa-escuro.jpg` · `evidencias/proposta-r10-grade-vazia.jpg` · `evidencias/proposta-r10-registrar-tempo.jpg` · `evidencias/proposta-r10-esqueleto-topo.png` · `evidencias/proposta-r10-topo-meu.jpg` · `evidencias/proposta-r10-topo-meu-escuro.jpg` · `evidencias/proposta-r10-topo-equipe.jpg` · `evidencias/proposta-r10-topo-aprovacoes.jpg` · `evidencias/proposta-r10-topo-aprovacoes-escuro.jpg` · `evidencias/proposta-r10-periodo-grade.jpg` · `evidencias/proposta-r10-periodo-aprovacoes.jpg` · `evidencias/proposta-r10-periodo-aprovacoes-filtrado.jpg` · `evidencias/proposta-r10-campo-da-data.jpg`

## Rodada 11 · 2026-12-01

Correções que os prints dos requisitos mostraram. Nada muda de proposta.

- **Interruptor "Faturável":** o formulário de tempo abre dentro do campo "Tempo registrado" e herdava o id dele, e o nome acessível do interruptor virava "Tempo registrado Novo". O formulário agora corta essa herança, e cada controle tem o próprio nome.
- **Dica do total do dia na grade:** dizia "0m de 8h" enquanto o cabeçalho dizia "0h". A dica usa o mesmo texto do cabeçalho.
- **Lançamentos na Fase 3:** a coluna Descrição encolhia até sumir, e os cabeçalhos Descrição e Faturável se sobrepunham. As larguras das colunas foram refeitas, e a coluna Envio cabe sem rolagem em 1280 px.
- **Grade de outra pessoa (RF413):** o play aparecia na grade de outra pessoa. Agora o play só aparece na grade de quem está usando, e a linha com o timer de outra pessoa mostra o marcador "Rodando agora". O RF413 ganhou print.
- **Dicas longas:** a dica do status em Meus envios, a do lançamento na grade e a do status na lista de lançamentos cortavam o texto em 1 linha. Agora quebram em mais linhas.

### CSS próprio

Nenhum.

## Rodada 12 · 2026-12-04

### Pedido

Mostrar no protótipo o tempo no item, dos requisitos de `requisitos/8-tempo-no-item/` (épico e partes 1 a 3), numa fase nova do andaime. As fases 1 a 3 ficam como estavam.

### O que muda no protótipo

1. **Fase 4 no andaime.** Tudo o que é desta rodada só aparece na Fase 4. Entrar nela acrescenta ao mock as tarefas, os lançamentos e os envios do tempo no item; sair tira tudo e devolve o item original de cada tarefa. O "Abrir exemplo" ganha 4 atalhos: a tarefa da troca de item, a tarefa sem tempo e os 2 itens na pasta Tarefas.
2. **Categorias › Contratos (RF920, RF921, RF926 a RF928).** O menu Categorias abre Contratos, Fornecedores e Reembolsos. A listagem tem a coluna "Tempo registrado", que ordena, entra e sai pelo construtor de colunas e filtra por "Maior que", "Menor que" e "Entre", com o filtro em uso num chip com X. O item sem lançamento mostra "0h".
3. **Item aberto (RF923 a RF925).** O clique na linha abre o item na gaveta da direita. O painel de informações ganha o grupo "Timesheet" com o "Tempo registrado" e o "?" ("Soma do tempo lançado nas tarefas ligadas a este item."). A pasta Tarefas mostra o total do item no topo, o botão "Ver no timesheet" e o tempo de cada tarefa no cartão. Quando o total tem lançamento travado de uma tarefa que já saiu do item, uma linha diz quanto.
4. **Troca de item na tarefa (RF903 a RF907).** O painel da tarefa ganha o campo "Item", com busca e agrupado por categoria. Na tarefa com lançamentos, trocar ou tirar o item abre a confirmação com a conta: quantos lançamentos abertos passam (ou ficam sem item) e quantos enviados ou aprovados continuam onde estavam, com o tempo de cada grupo. "Cancelar" mantém tudo. A tarefa sem lançamento troca direto, com um aviso no canto da tela.
5. **Agrupar por (RF940 a RF945).** Na grade: Tarefa (a de hoje) ou Item. Na lista de lançamentos: Dia (a de hoje) ou Item. Cada grupo mostra categoria, referência e nome, o total por dia (na grade) e o total do grupo, recolhe e abre, e o nome abre o item. "Sem item" fica no fim. Vale em Meu timesheet e na pessoa aberta no Timesheet da equipe.
6. **Filtros do item (RF946 a RF950, RF952).** Na barra de Meu timesheet e do Timesheet da equipe: Categoria (1 ou mais, mais "Sem item"); com 1 categoria só, 1 filtro por campo de opção, pessoa e relacionamento dela; Item, com busca. O total do período, os totais do dia, a barra contra a jornada e a linha de cada pessoa na equipe somam só o tempo filtrado. "Limpar filtros" aparece quando há filtro em uso.

### Decisões e porquês

- **O item do lançamento é derivado.** O lançamento aberto não guarda item: segue o item da tarefa. Na troca, o lançamento enviado ou aprovado recebe o item de antes e fica nele (RN990 e RN991). Assim a conta da confirmação, o total do item e o agrupamento saem da mesma regra.
- **A tarefa 101 (Revisar contrato de fornecimento) vai para o fornecedor FO-0118 na Fase 4.** Nas fases 1 a 3 ela está em CT-2291 e soma perto de 47h. Com ela, o total de CT-2291 deixaria de bater com os exemplos dos requisitos (RF923, RF924, RF927 e RF928).
- **O 2º lançamento do dia 24 passou da tarefa 107 para a 108** em todas as fases, para CT-2270 somar 4h 15m. Nas fases 1 a 3, a tarefa 107 (Validar dados do contrato de locação) passa de 21h 55m para 1h 55m no período inteiro; a semana atual não muda.
- **O campo "Item" no painel da tarefa é proposta.** Hoje o painel da Tarefa Rápida não troca o item: o formulário da tarefa não leva o item, e a aba Item só mostra. O RF907 diz "como hoje", e o RF903 cita "pelo painel da tarefa".
- **Os filtros e o agrupamento valem para a página inteira.** O filtro escolhido em Meu timesheet continua no Timesheet da equipe, e o "Ver no timesheet" do item chega com o filtro de item, limpando os outros.

### A casca e a proposta

- **Casca (nada aqui é proposta):** a listagem da categoria (barra, EnTable com Ações na 1ª coluna, rodapé "Mostrando") e a gaveta do item (painel de informações, barra de pastas, Visão Geral, pasta Tarefas com 4 colunas por status), copiadas de pasta-de-apontamentos; os filhos de Categorias no menu vêm do mock.
- **Proposta:** a coluna, a ordenação e o filtro de "Tempo registrado"; o grupo "Timesheet" no painel do item; o total, o "Ver no timesheet" e o tempo no cartão da pasta Tarefas; o campo "Item" e a confirmação no painel da tarefa; "Agrupar por" e os filtros do item na página Timesheet.

### Dados do mock

- Categorias: Contratos (Cliente, Tipo de contrato, Responsável), Fornecedores e Reembolsos.
- CT-2291 Contrato Alfa Embalagens: 12h 40m. "Elaborar contrato" tem 5h 20m: 1 lançamento aprovado de 2h e 3 abertos de 3h 20m. "Revisar minuta" tem 7h 20m.
- CT-2305: 5h (Bruna 3h, Caio 2h). CT-2270: 4h 15m. CT-2318: 3h 55m. CT-2310: 0h, com a tarefa "Elaborar contrato" sem lançamento.
- Bruna soma 31h na semana de 30/11.
- Depois de trocar "Elaborar contrato" de CT-2291 para CT-2305: CT-2291 fica com 9h 20m (2h vêm do lançamento aprovado) e CT-2305 com 8h 20m.

### O que os requisitos pedem e o protótipo não mostra

- **RF905:** o exemplo diz "3 lançamentos (5h 20m)", mas 5h 20m é o total da tarefa no RF924, com o aprovado junto. O protótipo mostra "3 lançamentos (3h 20m) passam para CT-2305" e "1 lançamento aprovado (2h) continua em CT-2291".
- **RT900:** o exemplo põe a tarefa 101 em CT-2291, o que quebra os totais dos outros exemplos. Ver a decisão acima.
- **RF907:** o exemplo "Preparar pauta" tem tempo no mock e aparece com tempo no RF942. A troca direta se vê na tarefa "Elaborar contrato" de CT-2310.
- **Sem tela no protótipo:** RF929 (exportar a listagem em horas decimais), RF930 (relatórios), RF951 (exportar o timesheet com categoria e item), RF900 a RF902 (gravação do item pelo timer e pelo Spaceflow, que o modelo derivado cobre sem tela).

### Fronteira

Muda: a listagem da categoria (coluna e filtro), o painel e a pasta Tarefas do item, o painel da tarefa (campo Item e confirmação), a barra e a grade da página Timesheet. Não muda: a casca, as fases 1 a 3, o formulário de lançamento, o envio e Aprovações.

### CSS próprio

Nenhum.

### Ver

`evidencias/proposta-item-lista-da-categoria.jpg` · `evidencias/proposta-item-pasta-tarefas.jpg` · `evidencias/proposta-item-troca-de-item.jpg` · `evidencias/proposta-item-tirar-item-escuro-es.jpg` · `evidencias/proposta-item-grade-por-item.jpg` · `evidencias/proposta-item-grade-por-item-escuro-es.jpg` · `evidencias/proposta-item-lista-por-item.jpg` · `evidencias/proposta-item-filtro-por-campo.jpg` · `evidencias/proposta-item-equipe-filtrada.jpg`

## Cards no ENSPACE · 2026-12-04

- **Pedido da redatora:** depois da rodada 12, atualizar os requisitos e os cards do timesheet, criar card para épico
  novo e ajustar prints e tarefas.
- **Prints dos requisitos** refeitos inteiros pelo `requisitos/prints.json`: 285 prints para 398 requisitos, com os 26
  do épico 8 (9 requisitos sem tela ficam com "Sem print"). O Total do Timesheet da equipe passou a mostrar "0h", como
  os dias, e o print RF950-RF952 foi refeito.
- **Cards** (desenvolvimento-enlighten2, `user_story`, responsável e tarefas com o Raul):

  | Épico | Card | Tarefas |
  |---|---|---|
  | 1. MVP | `USE9FB2D56539054454B868352AE4D6B` (578378) | 27126 a 27130, reescritas com os prints novos |
  | 2. Tempo nas visualizações | `USED87D93740AA14219A08A7CB7868C7` (602577) | sem tarefas |
  | 3. Meu timesheet | `USE004FBD3DB3274672A7264A730B4C4` (602579) | 27131 a 27138, reescritas |
  | 4. Timesheet da equipe | `USEBED7B4ADCBE74594815CBE48CC3D0` (602581) | 27139 a 27141, reescritas |
  | 5. Jornada | `USE07AE6DE6ECFC4A4294CF1F5A1B992` (602583) | 27142 a 27144, reescritas |
  | 6. Envio e aprovação | `USE70AFA2DFA9924B38B63F756B62F9E` (602584) | 27145 a 27149, reescritas |
  | 7. Ritmo de submissão | `USE505C89C3AD4C438EA197C902887DC` (602586) | 27150 a 27154, reescritas |
  | 8. Tempo no item | `USE6FF90F253444418EAB33CAD65064F` (606370), novo | 27819 a 27821 |

- A descrição dos 7 cards que já existiam não mudou: o texto gerado dos épicos 1 a 7 é igual ao do card.
- O card 8 tem prioridade Media, complexidade Complexa, Inovação, e fica em Estórias Relacionadas do MVP, de Meu
  timesheet e do card das feature flags (604758), que também passou a citar o card 8.
