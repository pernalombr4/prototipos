# Épico: Origem da tarefa no cartão, gravada na tarefa e com acesso ao fluxo

**Problema:** no quadro de Tarefas Rápidas, nada distingue a tarefa criada por fluxo da criada à mão: a lista de tarefas não devolve o fluxo de cada tarefa. Quando o fluxo é apagado ou a execução sai do histórico, a tarefa perde o caminho até a origem. E quem não pode abrir o fluxo não tem como saber por que o nome não abre.

**Proposta:** o cartão da tarefa criada por fluxo ganha o selo do fluxo, ao lado do selo da prioridade. A tarefa grava a origem na criação, e a sidebar continua dizendo de onde a tarefa veio quando o fluxo é apagado ou a execução sai do histórico. Quem não pode abrir o fluxo vê o nome, a execução e a etapa, com um cadeado que explica como pedir acesso.

**Depende de:** a origem no detalhe da tarefa (Fluxo, Execução e Etapa do Fluxo na sidebar do detalhe, com links e aviso), que este épico amplia.

**Onde vale:** Tarefas › Rápidas (cartão do quadro e detalhe da tarefa) e a API de tarefas.

**Protótipo:** https://pernalombr4.github.io/prototipos/origem-da-tarefa/. A barra de baixo da tela é a barra do protótipo: "Abrir o caso" abre cada tarefa direto, e "Ver como" troca para o perfil que não abre alguns fluxos.

**Fora do escopo:** as Tarefas Programadas; a página e o editor do fluxo; as permissões de cargo do Spaceflow, que este épico só lê.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Selo do fluxo no cartão](parte-1-selo-do-fluxo-no-cartao.md) | O fluxo de origem na lista de tarefas e o selo do fluxo no cartão do quadro | | É o que o membro vê primeiro, e só pede o fluxo na lista |
| [2. Origem gravada na tarefa](parte-2-origem-gravada-na-tarefa.md) | A origem gravada na criação da tarefa e a sidebar, o cartão e o aviso para o fluxo apagado e a execução fora do histórico | 1 | Usa o selo da parte 1 para o fluxo apagado |
| [3. Quem não pode abrir o fluxo](parte-3-quem-nao-pode-abrir-o-fluxo.md) | O nome, a execução e a etapa sem link, o cadeado com a explicação e o aviso de acesso | | Depende da regra de quem pode abrir o fluxo, ainda em aberto |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN951 | Uma tarefa é considerada criada por fluxo quando um nó Tarefa de uma execução do Spaceflow a criou. A tarefa criada de outro jeito fica como hoje, sem os elementos da origem. | Tarefa criada por "Nova tarefa": sem selo no cartão e sem os itens da origem na sidebar. | Obrigatório |
| RN952 | A sidebar mostra no máximo 1 aviso de origem, o primeiro que vale nesta ordem: fluxo apagado, sem acesso ao fluxo, execução fora do histórico, execução com erro, o fluxo espera a tarefa. | Fluxo apagado com a execução em andamento: só o aviso de fluxo apagado. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com os textos do protótipo. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1, também no selo do fluxo apagado. |
| Chamada à API | O quadro carrega com o fluxo de cada tarefa na mesma chamada, sem 1 chamada por cartão. |
| Animação | Os elementos novos entram com a animação curta do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | O selo do cartão tem o texto "Criada pelo fluxo <nome>" para o leitor de tela; o cadeado tem a explicação como nome acessível. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo. Texto sem travessão. |
| Documentação | A documentação de suporte de Tarefas Rápidas cobre o selo, o fluxo apagado e o acesso antes do lançamento. |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P951 | Quem conta como "pode abrir o fluxo"? Hoje a página do fluxo e as execuções abrem para qualquer membro do workspace, e o item Spaceflows do menu depende do cargo. | Produtos | Se a regra continua a de hoje, a parte 3 vale só para o cargo sem Spaceflows no menu |
