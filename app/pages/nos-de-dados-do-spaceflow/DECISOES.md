# Decisões: Nós de dados no Spaceflow

## Rodada 1 · 2026-12-05 · as 7 telas validadas

- **Pedido (literal):** "com isso que voce vai pesquisar, voce deve fazer um prototipo dos nós novos com /prototipo
  mas antes de fazer isso, deve me sugerir a ideia aqui. se eu validar voce cria o prototipo". A ideia foi sugerida
  com as 7 telas abaixo, e a redatora respondeu "Sim, crie".
- **Base:**
  - `BRIEFING.md`: o fluxo de lembretes e o de encerramento, o que cada nó HTTP faz e o que o código diz;
  - `PESQUISA.md`: n8n, Make, Power Automate, Pipefy, monday e ClickUp, por papel do nó.

### O resultado em números

| Fluxo | Hoje | Proposta |
|---|---|---|
| Lembretes semanais | 20 nós, 3 HTTP | 8 nós, nenhum HTTP |
| Encerramento de pendência | 13 nós, 5 HTTP | 5 nós, nenhum HTTP |

### O que mudou: 7 telas, todas dentro do editor do fluxo

1. **Hoje e proposta na mesma tela.** "Como é hoje" em cima, com os nós HTTP marcados; "Proposta" embaixo, com os nós
   novos marcados, os 2 na mesma escala para o tamanho se comparar. O andaime alterna entre hoje, proposta e os 2.
   Lado a lado, cada fluxo ficava com metade da largura e os cards ilegíveis; empilhados, os 2 ocupam a largura toda.
2. **Operações CRUD › Ler vários itens.** A ação já existe no back e está desativada na tela (print dev-02). Ganha:
   - condições em grupos, com E e OU dentro do grupo e entre grupos;
   - data relativa: "hoje", "hoje + N dias", "hoje - N dias", calculada no fuso do fluxo;
   - ordenar por campo, crescente ou decrescente, e limite de 1 a 1.000;
   - o que fazer quando o valor da condição chega vazio: seguir para Não encontrou, ignorar a condição ou parar com
     erro. Hoje o Ler um item descarta a condição vazia e devolve o primeiro item da categoria;
   - as saídas Encontrou e Não encontrou e as variáveis Itens, Quantidade e Primeiro item;
   - o botão Testar, que mostra quantos itens a busca acha hoje e os primeiros.
3. **Iterador.** Sai do "Em Breve" (print dev-01), com o nome e a descrição que a paleta já mostra. Ganha:
   - a lista de entrada, uma variável de lista;
   - um por vez ou vários ao mesmo tempo, de 2 a 10;
   - o limite de voltas, com a conta dos nós da volta contra o limite de 2.000 nós por execução;
   - o que fazer quando um item dá erro: seguir para o próximo, ir para Terminou ou parar o fluxo;
   - as saídas Cada item e Terminou, e a volta tracejada "Próximo item" no canvas.
4. **Variáveis com Agora e Hoje.** A aba ENTRADA de todo nó abre com o grupo "Data e hora", no fuso do fluxo, e o
   grupo "Funções": adicionarDias, diasEntre, formatarData, inicioDaSemana, contar e juntar, cada uma com exemplo e
   resultado. Clicar copia; arrastar solta no campo.
5. **Tarefas do item.** Nó novo no grupo Ações: listar, concluir ou cancelar as tarefas de um item, filtradas por
   status, pelo fluxo que as criou e por atraso. Concluir e cancelar pedem um comentário ou motivo. A prévia mostra
   quais tarefas do item de exemplo o nó pega. Com "Todos os fluxos do item", ela marca também a tarefa da pesquisa
   de clima, que é de outro fluxo: a prévia existe para a pessoa ver isso antes de salvar.
6. **Operações CRUD › Atualizar.** Ganha 2 coisas:
   - no campo de anexo, no lugar do valor, a escolha entre o mesmo arquivo, uma cópia (como é hoje) e esvaziar o
     campo; o arquivo de origem aparece embaixo quando o campo não é esvaziado;
   - a seção "Acesso ao item": manter, adicionar, remover ou substituir os grupos de membros do item, com a prévia de
     antes e depois.
7. **Execução por item.** O painel do fluxo ganha "Fuso do fluxo" e a seção EXECUÇÃO, com a chave "Uma execução por
   item de cada vez" e o que fazer com o disparo novo do mesmo item: esperar a vez ou ignorar. O nome e o texto da
   chave vêm do protótipo `protecoes-do-spaceflow`.

### Por que assim

- **Ler vários itens, não um nó "Buscar" novo.** A ação já está no menu do CRUD, desativada. Ligar o que existe custa
  menos à pessoa que já conhece o nó. O nome segue "Ler vários itens", como o develop mostra hoje; o protótipo
  `spaceflow` propôs "Buscar vários itens" e a escolha entre os 2 fica com a redatora.
- **Data relativa dentro da condição.** O n8n, o Make e o Power Automate resolvem "hoje + 7 dias" numa expressão. A
  pessoa que monta fluxo no ENSPACE não escreve expressão; a condição já oferece "hoje + N dias" e mostra a data.
- **Iterador com limite visível.** O Power Automate põe o teto no próprio laço (Do until: 60 voltas e 1 hora). O
  ENSPACE já tem o limite de 2.000 nós por execução; a conta na tela avisa antes de salvar.
- **Tarefas do item como nó próprio.** Nenhum nó de hoje lista ou fecha tarefa; o fluxo de encerramento usa 2 HTTP
  para isso. Nenhum dos 6 produtos pesquisados tem essa ação (o ClickUp só tem o gatilho "subtarefas resolvidas"):
  é uma lacuna do mercado, e o ENSPACE tem tarefa como objeto próprio.
- **Acesso no Atualizar, não num nó à parte.** O acesso é um dado do item; a ação que grava o item é o Atualizar.

### A fronteira

- **Muda:** o menu de ações do CRUD (Ler vários itens ativo), o modal do Atualizar (anexo e Acesso ao item), o Iterador
  na paleta, o nó Tarefas do item, a aba ENTRADA dos nós e o painel do fluxo (fuso e execução).
- **Não muda:** a casca das Configurações, o resto do editor, os outros nós, a tela de execuções e o Agregador e o Loop,
  que seguem "Em Breve".

### Descartado

- **Um nó de código (JavaScript) como no n8n.** Resolve qualquer conta, mas é outro HTTP para quem não programa.
- **Expressões livres com Agora e Hoje sem fuso.** O `format` de hoje só formata em UTC; Hoje sem fuso erra o dia
  depois das 21h no horário de Brasília.
- **Percorrer a lista sem nó, como o n8n e o Make**, em que cada nó roda 1 vez por item recebido. Fica mais curto,
  mas o canvas deixa de mostrar o que roda por item, e o Spaceflow passa a ter 2 regras de execução.

### Não deu

- **Explorar n8n, Make e os outros por dentro.** O cadastro do n8n Cloud travou; a pesquisa ficou só na documentação.
- **Notion e Twenty** ficaram fora da pesquisa.

### Maquete (o que o protótipo simula e o produto faria de outro jeito)

- O canvas é estático: não arrasta nó nem liga aresta; os itens da paleta não se arrastam.
- O texto do cartão no canvas resume a configuração; o develop mostra a descrição do tipo do nó.
- Trocar a Ação no modal do Ler vários itens não troca o corpo do modal.
- O nó Condicionais e os outros nós sem mudança não abrem painel.
- A aba ENTRADA mostra a mesma lista de variáveis em todo painel.
- A linha "Agora" da execução por item é fixa.
- O motivo padrão das tarefas é o mesmo texto em português nos 3 idiomas.
- O selo HTTP, o selo Novo e as faixas "Como é hoje" e "Proposta" são anotação de avaliação, não interface.
- As cores dos grupos da paleta são as do develop, copiadas como no protótipo `no-de-documentos`.
- Os nomes do fluxo, da categoria e dos campos são inventados: o fluxo de origem é de cliente.

### Crítica e acessibilidade

Revisão com as skills design-critique, accessibility-review e ux-copy, sobre as capturas e o código: 12 achados, os
12 corrigidos na mesma rodada.

| Achado | Correção |
|---|---|
| A consequência de cada opção só aparecia no "?" da lista, que abre com o mouse | a ajuda da opção escolhida fica escrita embaixo do campo (Ação, Valor vazio, Como percorrer, Erro em um item, Arquivo, disparo novo) |
| O "?" ao lado do rótulo não recebia foco | virou botão: abre pelo Tab e no toque, e o leitor de tela lê a ajuda |
| Contraste abaixo de 4,5:1 em 3 lugares | rótulo de saída no canvas com texto neutro e a cor na borda; status das tarefas na variante subtle; "Nenhum grupo" num alerta |
| A chave "Uma execução por item" aparecia ligada no fluxo agendado | aparece desligada, com a nota de que vale só para fluxo disparado por item |
| Na prévia, o estado de cada linha dependia de opacidade e risco | linha que entra ganha fundo e negrito, a que fica de fora fica em cinza legível; o leitor de tela ouve "Entra no nó" ou "Fica de fora" e "removido" |
| 3 sintaxes na aba ENTRADA | os exemplos das funções vêm entre chaves, como entram no campo; as chaves usam o nome do rótulo (`item atual`, `primeiro item`) |
| "Quando o mesmo item dispara de novo" sem ligação com o campo | rótulo do campo |
| O 2º campo do Acesso ao item sem rótulo | "Grupos a adicionar", "Grupos a remover" ou "Novos grupos", conforme a ação |
| Resultado do teste, conta do Iterador e "Copiado" sem anúncio | região `role="status"` nos 3 |
| A escolha do arquivo ficava embaixo do valor, e "Esvaziar" repetia "O campo fica vazio." | a escolha ocupa o lugar do valor; "Arquivo de origem" aparece só quando o campo não é esvaziado |
| "4 tarefas vão ser canceladas" no futuro e na passiva | "Cancela 4 tarefas", "Conclui", "Lista" |
| "Hoje no item", "Agora: PND-0142" e "Como é hoje" confundiam com as variáveis Hoje e Agora | "Antes deste nó", "Execuções de PND-0142" e a ajuda da cópia sem "Como é hoje" |

Não conferido: ordem de foco, foco preso no modal, zoom de 200% e leitor de tela real.

## Rodada 2 · 2026-12-05 · retorno da redatora

- **Pedido (literal):** "o jeito que voce fez nao ta dando pra enxergar nada sem muito zoom. tire a chave "hoje e
  proposta"", "exclua o que voce botou de TESTAR nos nós. nao podem ter isso hoje." e "no print 2 tem a informaçao do
  iterator, nao precisa colocar essa info rosa.".

### O que mudou

1. **Sem o modo "Hoje e proposta".** O andaime alterna só entre "Como é hoje" e "Proposta", e a página abre na
   Proposta. Cada fluxo ocupa a área de montagem inteira, com zoom inicial maior: 0,8 em "Como é hoje" e 0,68 na
   Proposta, os cards legíveis sem aproximar.
2. **Ler vários itens sem Testar.** Saem o botão "Testar a busca", o resultado e a lista dos itens achados. O texto das
   saídas Encontrou e Não encontrou fica como nota no fim do modal, como no Iterador.
3. **Iterador sem o quadro rosa.** Saem a barra e a conta dos nós por volta, e a linha "11 itens no teste da busca"
   embaixo da Lista de itens. Quando o limite de voltas passa de 2.000 nós por execução, o aviso aparece como erro do
   próprio campo.

### Fica para decidir

- A prévia de Tarefas do item (rodada 4: Operações de tarefas) e a prévia de antes e depois do Acesso ao item também calculam sobre um item de exemplo.
  Ficaram, porque o pedido falou do Testar; se valem a mesma regra, saem na próxima rodada.

## Rodada 3 · 2026-12-05 · título do modal

- **Pedido (literal):** "os nomes dos nós na hora de abrir voce nao deve ter colocado um título deles. deve ser o
  nome do nó mesmo, pra facilitar a leitura e compreensao de que tipo de nó é. exemplo: o titulo do nó iterador deve
  ser ITERADOR mesmo. ler varios itens o nome deve ser (crud - ler vários) ou algo assim, que indique que é o nó de
  crud".
- **O que mudou:** o título do modal é o tipo do nó, com o nome da paleta, e não o nome dado a ele no fluxo:
  - "Iterador" e "Tarefas do item";
  - no CRUD, o tipo e a ação: "Operações CRUD › Ler vários itens" e "Operações CRUD › Atualizar".
- O nome dado ao nó ("Para cada pendência", "Buscar pendências") continua no campo Nome do Nó e no card do canvas.

## Rodada 4 · 2026-12-05 · Tarefas do item vira Operações de tarefas

- **Pedido (literal):** "o nó que mexe diretamente com as tarefas do item realmente é necessário? e, se sim,
  realmente ele deve ter somente as funçoes que voce previu? ou ele deveria poder deletar tarefas tambem, bloquear,
  EDITAR as tarefas do item (que essa é uma funçao que nao temos hoje). e aí meio que ele seria um nó de crud, mas nao
  de item. seria um crud de tarefas. e aí poderíamos achar as tasks por vários critérios pra buscar ali pra fazer a
  açao, e um deles seria estar vinculada ao item X." Depois da avaliação, "Sim, refaça".
- **Base:** a leitura do código da tarefa e a pesquisa de mercado em
  `pesquisa-de-mercado/runs/2026-12-05-crud-de-tarefas-no-fluxo/`.

### O que mudou

- O nó **Tarefas do item** (listar, concluir, cancelar) virou **Operações de tarefas**, no grupo Ações, com o
  desenho do CRUD de itens: título "Operações de tarefas › <operação>" e as operações:
  - **Ler várias tarefas:** devolve a lista, a quantidade e a primeira tarefa; saídas Encontrou e Não encontrou;
  - **Atualizar:** muda só os campos ligados (status, responsável, prazo, prioridade);
  - **Excluir:** manda para a lixeira, de onde dá para restaurar.
- **Quais tarefas:** item vinculado (vazio = qualquer item), status, tipo, responsável, prazo (atrasadas, sem
  prazo), como foi criada (por fluxo, à mão) e até quantas.
- **Tarefa que um fluxo está esperando:** Excluir recusa (a API já recusa hoje); Atualizar só muda responsável e
  prazo. Concluída só vale para tarefa comum: aprovação e formulário ficam com quem responde. Atualizar e Excluir
  devolvem a lista das recusadas.
- Status **Bloqueada** entra no filtro e no Atualizar (existe no produto, sem regra).
- O mock trocou o tipo `FlowTask` (a tarefa do fluxo antigo da categoria) pelo `Task` do SDK, que é a tarefa do
  Spaceflow e a tarefa rápida.
- O fluxo de encerramento: "Cancelar tarefas abertas" virou "Excluir tarefas abertas". Na versão de hoje, o nó HTTP
  passou a dizer DELETE, 1 tarefa por vez, como no fluxo real.
- A prévia marca cada tarefa: entra, fica de fora, só responsável e prazo, ou recusada, com o motivo. O motivo fica
  em texto neutro e a cor no ícone (contraste no fundo rosa).

### Por que assim

- **CRUD e não ações estreitas:** Salesforce, ServiceNow, Dataverse, Jira e HubSpot tratam a tarefa como registro,
  com busca por filtro e depois atualizar ou excluir; o n8n usa recurso e operação. A API de tarefas do ENSPACE já
  tem buscar, editar, excluir e restaurar, com as regras de permissão.
- **Sem Cancelar:** o produto não tem status de cancelada; o fluxo real "cancela" excluindo.
- **Bloquear não é operação:** é um valor de status, sem efeito no produto.
- **Sem Criar:** o nó Tarefa já cria e espera; 2 portas para a mesma coisa confundem.
- **A tarefa que um fluxo espera fica protegida:** nenhum concorrente deixa a automação editar ou excluir à vontade
  uma aprovação em andamento, e concluir por fora faria o outro fluxo andar no lugar de uma pessoa.

### Fica para decidir

- **Em nome de quem o fluxo age.** Hoje só quem criou a tarefa a exclui. Como sistema, o nó pode tudo; como quem
  disparou, falha muito.
- **Status "cancelada".** No fluxo de encerramento, a aprovação que outro fluxo espera fica aberta e aquele fluxo
  continua esperando. Resolver isso pede status novo, com uma saída "cancelada" no nó que espera.
- **Criar sem esperar**, se o nó Tarefa não tiver essa opção.
- A tarefa do fluxo antigo da categoria é outra entidade e fica fora deste nó.

## Rodada 5 · 2026-12-05 · o que os cards antigos pediam

- **Pedido (literal):** "procure por cards de user story que ja peçam por essas melhorias no spaceflow e edite-os.
  [...] ou edite-os ou leia a demanda deles e absorva nos novos, depois exclua os antigos (mais recomendado) mas veja
  se seu prototipo cobre as demandas detalhadas lá nos cards antigos."
- **Base:** busca nos cards de user story do workspace de desenvolvimento, só leitura. 3 cards pedem o que este
  protótipo propõe; os outros do Spaceflow pedem outra coisa e ficam.

### O que mudou, na tela 6 (Operações CRUD › Atualizar)

- **Esvaziar o campo**, em todo campo que não é anexo (o anexo já tinha a opção). Marcado, o valor fica desligado e
  aparece o aviso "O fluxo apaga o valor deste campo. O item continua, com os outros campos como estão."
- **Na lista do item**, no campo de relação múltipla: Substituir a lista (padrão, como é hoje), Acrescentar à lista
  ou Remover da lista.
- O fluxo de encerramento ganhou 2 linhas de exemplo: "Último lembrete" esvaziado e "Pendências relacionadas"
  acrescentando a pendência seguinte.

### Os cards antigos, detalhe por detalhe

**"[SPACEFLOW] Tratar dados em lista (vários itens de uma só vez)"** (USE81E19377F4D94488A2B8A97203DF3): coberto.

| O card pede | No protótipo |
|---|---|
| nó de repetição sobre uma lista de uma busca por filtro (a opção preferida) | Ler vários itens + Iterador (telas 2 e 3) |
| ação em lote no CRUD sobre os itens que atendem a um filtro | pelo Iterador com o Atualizar dentro; o Atualizar em lote direto fica fora (ver "Fica para decidir") |
| o caso: fechar a janela do ciclo e marcar as avaliações sem resposta | o mesmo desenho do fluxo de lembretes: buscar, percorrer, atualizar |
| a execução por API com uma lista inicia 1 execução só | fora: o Iterador resolve dentro do fluxo |

**"[SPACEFLOW] acrescentar um item a um campo de relacionamento sem apagar o que já existe"**
(USEE11674034BD245969090F4590CF6E): coberto na tela, com 2 requisitos sem tela.

| O card pede | No protótipo |
|---|---|
| Substituir a lista, como padrão | "Na lista do item: Substituir a lista", padrão |
| Acrescentar à lista | "Acrescentar à lista", sem repetir o que já está lá |
| Remover da lista | "Remover da lista" |
| aceitar várias referências de uma vez, sem vírgula | sem tela: o valor aceita uma variável de lista (requisito) |
| avisar na execução quando uma referência não foi gravada ("2 de 3 referências não foram encontradas") | sem tela: o log da execução marca o nó com alerta (requisito) |
| na API, `add` e `remove` no PUT, com o formato de hoje intacto | sem tela: back-end (requisito) |

**"[v2.5] Melhoria em nó de CRUD"** (USE138FFCBB58D541AC8BBCD2154DDEE, em Block): coberto, em outro lugar.

| O card pede | No protótipo |
|---|---|
| escolher campos para limpar, sem excluir o item | "Esvaziar o campo" no Atualizar, 1 linha por campo, quantos campos quiser |
| a escolha mora na ação Excluir | mora no Atualizar: Excluir continua tirando o item; limpar campo é mudar o item |
| confirmar com mensagem de aviso antes de apagar | o fluxo roda sem pessoa para confirmar; o aviso aparece na configuração, ao marcar |
| os outros campos ficam como estão | o aviso diz isso, e é critério de aceite |

### Ficam como estão (pedem outra coisa)

- "[v2.5] nó de Loop": repetir nós anteriores até uma condição, um limite ou um tempo (nova tentativa, "até aprovar").
  O Iterador percorre uma lista; não repete até uma condição. O Loop continua "Em breve" na paleta.
- Agregador; limite contra laço e execuções simultâneas; interromper uma execução; dias úteis no Delay; Atraso até
  uma data; o erro de fuso do Atraso; campos de relação nas ações; exclusão de chamado e tarefa no backlog.

### Fica para decidir

- **Atualizar em lote direto**, sem Iterador: "atualizar todos os itens que atendem a este filtro" num nó só. Mais
  rápido para o caso simples; o Iterador cobre o caso com condição e e-mail por item.

## Rodada 6 · 2026-12-05 · o que faltava dos cards antigos

- **Pedido (literal):** "sim, 3 épicos. mas garanta que o que ta sendo pedido na junçao do card novo com o antigo
  realmente é atendido no prototipo. senao tem que incrementar o prototipo e aguardar eu validar."
- **Base:** a releitura dos 3 cards da rodada 5 e do card "[SPACEFLOW] Finalização do nó de crud"
  (USE61F762D3C5B8439B8A7B122579BBD), que define o Ler vários itens. Esse card está "Em Produção", mas o develop
  ainda mostra Ler vários itens desativado (print `dev-02`); ele não entra na lista de exclusão.
- **Fronteira:** a lista e a tela da execução copiam o develop; só o alerta é proposta. O resto das telas não muda.

### O que entrou

| O card antigo pede | Antes desta rodada | Agora |
|---|---|---|
| avisar na execução quando uma referência não foi gravada (USEE11674) | requisito sem tela | **tela 8, a execução:** selo "1 alerta" na lista de Execuções e no topo; o nó fica amarelo com triângulo; o painel do nó abre a seção ALERTAS com "2 de 3 referências não foram gravadas", quais e o que entrou; o log ganha o evento "Nó Concluído com alerta" |
| aceitar várias referências de uma vez, sem vírgula (USEE11674) | requisito sem tela | ajuda no campo de relação: "O valor aceita 1 referência ou uma lista, como {{Buscar pendências.itens}}" |
| confirmar com aviso antes de apagar (USE138FFCBB) | o aviso aparecia ao marcar | marcar "Esvaziar o campo" abre a confirmação "Esvaziar <campo>?", com Cancelar e Esvaziar; Cancelar desmarca |
| operadores `!=` e `contains` (USE61F762) | só "igual a" no texto | "diferente de" e "contém" no campo de texto |
| campo de retorno opcional; vazio traz todos (USE61F762) | não tinha | "Campos que voltam" no Ler vários itens, com "Todos os campos" quando vazio |
| limite com padrão 50 (USE61F762) | não dizia | a ajuda do limite diz "O nó novo começa com 50" |
| dados retornados visíveis no log da execução (USE61F762) | não tinha execução | tela 8: CONEXÕES, CONFIGURAÇÃO e JSON BRUTO de entrada e saída, como no develop |

A tela 8 abre pela aba Execuções do editor (na Proposta) e pelo andaime "Abrir um nó...": "Execução com alerta
(Encerramento)" e "Execução dos lembretes".

### Requisito sem tela

- **API:** `add` e `remove` no PUT do campo de relação, com o formato de hoje intacto (USEE11674).
- **Operadores de número** (`>`, `<`, `>=`, `<=`, USE61F762): a categoria do exemplo não tem campo de número; nas
  datas, os operadores "é antes de", "é a partir de" e "é até" fazem o mesmo papel.
- **Erros do Ler vários itens** (USE61F762): categoria que não existe, campo de filtro inválido e limite acima de
  1.000 barram a gravação do nó.

### Desvios do develop

- **"JSON BRUTO: ENTRADA"** troca o travessão do develop por dois-pontos (regra 33).
- **Detalhes e Comentários** da execução mostram o canvas: o protótipo não copiou essas abas.
- **Status do nó:** o back-end não tem status de alerta (pending, working, completed, deleted, error e canceled); o
  log já tem o nível `warn`. O alerta é status novo ou marca no nó concluído: decisão do dev.

### Correção de passagem

- A execução anterior dos lembretes caía 1 dia antes; o fluxo é semanal, e ela passou para 7 dias antes.

## Requisitos · 2026-12-07 · protótipo aprovado

- **Pedido (literal):** "Validated, go ahead", em resposta a "O protótipo está validado, ou você tem ajustes?".
- **Base:** as 8 telas, as rodadas 1 a 6 e a leitura do código do develop (enlighten-api@develop fcf3b733a): o CRUD
  já executa `read_many`, com condições em E (`campo` + operador `_eq`, `_ne`, `_contains`, `_gt` e os outros) e
  saída `items` e `count`, sem limite e sem ordem, e ignora a condição vazia. O front oferece a opção com `disabled:
  true` (en-space@develop daefc10b5).

### 4 cards, não 3

A redatora aprovou 3 épicos. A regra "Épico pelo esforço" da skill `requisitos` (decisão da redatora em 2026-11-24)
separa, sem pedir confirmação, o que já dá para fazer com o que o produto tem. Ligar o Ler vários itens na tela é isso:
o back já faz. Virou um card pequeno, sem tarefas, e o épico Listas no fluxo depende dele.

| Card | Documento | Partes | Absorve |
|---|---|---|---|
| Ler vários itens no CRUD (o que já existe) | `requisitos/1-ler-varios-itens.md` | 1 | parte do card de finalização do CRUD (USE61F762), que fica |
| Listas no fluxo | `requisitos/2-listas-no-fluxo/` | 5 | USE81E19377 e o resto do USE61F762 |
| Mais opções no Atualizar do CRUD | `requisitos/3-atualizar/` | 5 | USEE11674 e USE138FFCBB |
| Operações de tarefas no Spaceflow | `requisitos/4-operacoes-de-tarefas/` | 4 | nenhum card antigo |

### Corte das partes

- **Listas no fluxo:** a parte de condições tinha 20 linhas (1,9 vez a mediana). Ordem, limite e campos que voltam
  saíram para a parte 2, que se entrega sozinha. Ficaram acima da mediana a parte 1 (condições em grupos e saídas) e a
  parte 3 (Iterador): cada uma é 1 funcionalidade.
- **Operações de tarefas:** a parte 1 (o nó, os critérios e Ler várias tarefas) tem 15 linhas; é a base, e as outras 3
  partes agem sobre o que ela busca.
- **Uma execução por item de cada vez** ficou como parte 5 de Listas no fluxo. É um objetivo que se lança sozinho; se
  a redatora preferir, vira um card à parte (ou se junta ao protótipo `protecoes-do-spaceflow`, que propõe a mesma
  chave).

### Relevância proposta pelo agente (para a redatora confirmar)

- **Desejável:** RF002 (ajuda da ação), RF104 (grupo sai com a última condição), RF112 (campos que voltam), RF207
  (vários ao mesmo tempo), RF211 (ligação tracejada), RF305 e RF307 (copiar e arrastar função), RF404 (execução
  Ignorada na lista), RF705 (aviso de nenhum grupo), RF753 (título com a operação), RF759 (filtro Criada).
- **Opcional:** RF704 (prévia do acesso) e RF881 a RF883 (prévia das tarefas). As 2 prévias calculam sobre um item de
  exemplo; a rodada 2 deixou a pergunta "valem a regra do Testar?" em aberto.

### Prints dos requisitos

`node ferramentas/prints-de-requisito.mjs app/pages/nos-de-dados-do-spaceflow`: 54 prints para 79 requisitos em
`evidencias/requisitos/`, o detector de seta deu ok em todos. Sem print, com o motivo no `requisitos/prints.json`: o
que só acontece na execução e o que o exemplo do protótipo não mostra (RF002, RF008, RF009, RF111, RF116, RF306,
RF404, RF505, RF506, RF554, RF604, RF703, RF705, RF763, RF804, RF852). A RI601 (rota da API) entrou como "sem" depois,
ao gerar as tarefas.

## Cards · 2026-12-07 · criados no desenvolvimento-enlighten2

- **Pedido (literal):** "Sim, crie", em resposta a "Crio os 4 cards como propostos?".
- Campos iguais aos dos cards de protótipo anteriores: Melhoria, branch develop, To Do, teste do PO e o link do
  protótipo. A complexidade é proposta do agente.

| Card | Referência | Prioridade | Complexidade | Tarefas |
|---|---|---|---|---|
| [SPACEFLOW] Ler vários itens no nó CRUD | USECEEB147E711B40398236E70A2AEAF | Alta | Simples | nenhuma; os requisitos em caixas de marcar, com os prints, na descrição |
| [SPACEFLOW] Listas no fluxo | USE85D9B5362D65494E995654B1C3860 | Alta | Complexa | 5 |
| [SPACEFLOW] Mais opções no Atualizar do CRUD | USE1EEC8CAB94D0462CAF954DDA521C5 | Media | Complexa | 5 |
| [SPACEFLOW] Operações de tarefas | USEC726FB48809E430C8348FA4B70917 | Media | Complexa | 4 |

- Conferido na tela: a aba Tarefas do Listas no fluxo mostra as 5 partes, e a tarefa 3 mostra as caixas com o print
  abaixo.
- Correções no caminho: a lista da Proposta do `2-listas-no-fluxo/epico.md` tinha uma linha de continuação que o
  conversor quebrava em 2; e o "Depende de" passou a citar o card pelo título.
- Os 3 cards antigos saíram em 2026-12-07, com o "Sim, exclua" da redatora, pela REST (`DELETE` lógico: o card vai
  para a lixeira, e o `GET` devolve 404): USE81E19377 ("[SPACEFLOW] Tratar dados em lista"), USEE11674 ("acrescentar um
  item a um campo de relacionamento") e USE138FFCBB ("[v2.5] Melhoria em nó de CRUD"). O USE61F762 fica.
- No workspace produtos, o card PRO48601CAE94D14654BD6CEE9D00BF1 ("Garantir que os desenvolvimentos de que o time de
  Produtos precisa cheguem a produção") ganhou o grupo "Nós do Spaceflow no lugar do nó HTTP", com os 4 cards, e 1
  tarefa por card, a pedido da redatora.

## Ver

- `/nos-de-dados-do-spaceflow`, começa na Proposta do fluxo de lembretes;
- a aba Execuções do editor abre a lista; a linha abre a execução (tela 8);
- o andaime "Abrir um nó..." abre cada uma das telas 2 a 6; clicar num card com o selo Novo também abre;
- a tela 7 fica no painel do fluxo, à esquerda, com a versão Proposta.
- Capturas em `evidencias/`:
  - `dev-01` a `dev-05`: o develop hoje (paleta, ações do CRUD, Ler um item, Atualizar);
  - `proposta-01` e `proposta-02`: o fluxo de lembretes como é hoje e com a proposta;
  - `proposta-03` e `proposta-04`: Ler vários itens, condições, ordem e valor vazio;
  - `proposta-05`: Iterador;
  - `proposta-06` e `proposta-07`: ENTRADA com Agora, Hoje e funções;
  - `proposta-08` e `proposta-08b`: Operações de tarefas, Excluir e Atualizar;
  - `proposta-09`: Atualizar com anexo, Esvaziar o campo, Na lista do item e acesso;
  - `proposta-10` e `proposta-11`: execução por item e a paleta com os 2 nós novos;
  - `dev-07` e `dev-08`: a execução no develop hoje (painel do nó e Logs);
  - `proposta-12` e `proposta-13`: a execução com alerta, no painel do nó e nos Logs;
  - `proposta-14`: a confirmação de Esvaziar o campo e a ajuda da lista;
  - `proposta-15`: Ler vários itens com Campos que voltam, no tema escuro.
