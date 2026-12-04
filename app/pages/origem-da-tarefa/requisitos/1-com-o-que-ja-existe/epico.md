# Épico: Fluxo e execução de origem na tarefa rápida

**Problema:** a tarefa criada pelo Spaceflow cai em Tarefas Rápidas igual a uma criada à mão. Quem a recebe não sabe de qual fluxo nem de qual execução ela veio. O Logs de Auditoria atribui a criação a quem clicou em Executar. Da tarefa não se chega ao fluxo, e da execução não se chega à tarefa.

**Proposta:** o detalhe da tarefa criada por fluxo mostra o fluxo, a execução e a etapa que a criaram, com link para o fluxo e para a execução, e 1 aviso quando o fluxo espera a tarefa ou parou com erro. Filtros por campo ganha "Fluxo de origem". O Logs de Auditoria mostra o fluxo como autor da criação. Na execução, a trilha mostra nomes, e o nó Tarefa leva à tarefa criada. Tudo com o dado que o back já devolve.

**Onde vale:** Tarefas › Rápidas (Filtros por campo, detalhe da tarefa e aba Logs de Auditoria) e a execução do fluxo em Spaceflows.

**Protótipo:** https://pernalombr4.github.io/prototipos/origem-da-tarefa/. A barra de baixo da tela é a barra do protótipo: "Abrir o caso" abre cada tarefa direto, e "Como é hoje" mostra a tela atual.

**Fora do escopo:** o selo do fluxo no cartão do quadro, o fluxo apagado, a execução fora do histórico e o cadeado para quem não pode abrir o fluxo, que pedem dado novo no back; as Tarefas Programadas, que já mostram "Nome do Fluxo" e "Etapa do Fluxo"; a página e o editor do fluxo.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. A origem no detalhe da tarefa](parte-1-origem-no-detalhe-da-tarefa.md) | Fluxo, Execução e Etapa do Fluxo na sidebar aberta e recolhida, os links para o fluxo e a execução, a linha "Fluxo" no cabeçalho e o aviso | | É a base: as outras partes leem a mesma origem |
| [2. Filtro "Fluxo de origem"](parte-2-filtro-fluxo-de-origem.md) | O item "Fluxo de origem" em Filtros por campo, com 1 opção por fluxo e "Criadas à mão" | | Usa só o filtro que a lista de tarefas já aceita |
| [3. O fluxo no Logs de Auditoria](parte-3-fluxo-no-logs-de-auditoria.md) | O evento de criação com o fluxo como autor, a execução e o gatilho | | Usa só o registro que o log já grava |
| [4. Da execução para a tarefa](parte-4-da-execucao-para-a-tarefa.md) | A trilha da execução com nomes e o bloco "Tarefa criada" no nó Tarefa, com "Abrir a tarefa" | 1 | Fecha o caminho de volta, que abre o detalhe da parte 1 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Uma tarefa é considerada criada por fluxo quando um nó Tarefa de uma execução do Spaceflow a criou. A tarefa criada de outro jeito fica como hoje, sem os elementos da origem. | Tarefa criada por "Nova tarefa": a sidebar, o cabeçalho e o log ficam como hoje. | Obrigatório |
| RN902 | A origem da tarefa é o fluxo, a execução e a etapa que a criaram. A etapa é o nome que quem montou o fluxo deu ao nó Tarefa. A tela mostra o nome atual do fluxo. | Fluxo renomeado de "Retorno" para "Retorno ao cliente": a tarefa mostra "Retorno ao cliente". | Obrigatório |
| RN903 | O link para o fluxo e para a execução segue a permissão que a página do fluxo e a execução têm hoje. | Quem abre a execução pelo menu Spaceflows também a abre pela tarefa. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com os textos do protótipo. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Esqueleto enquanto a origem carrega e aviso de erro com "Tentar de novo". A origem que não carrega não trava o resto do detalhe. |
| Avisos | Copiar mostra o toast de cópia de hoje. O texto de cada aviso está no protótipo. |
| Animação | Os itens novos entram com a animação curta do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Link e botão só de ícone com nome acessível ("Abrir o fluxo <nome>", "Copiar: Execução"); o botão de copiar aparece também no foco do teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo. Texto sem travessão. |
| Documentação | A documentação de suporte de Tarefas Rápidas e do Spaceflow cobre a origem da tarefa antes do lançamento. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Fluxo | O fluxo do Spaceflow cuja execução criou a tarefa | "Fluxo" |
| Execução | A execução do fluxo em que o nó Tarefa criou a tarefa | "Execução" |
| Etapa | O nó Tarefa que criou a tarefa, pelo nome que quem montou o fluxo deu a ele | "Etapa do Fluxo" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | Qualquer membro do workspace abre a página do fluxo e a execução; o item Spaceflows do menu depende do cargo. | Back-end, na tela de um cargo sem Spaceflows no menu | RN903: se o cargo sem o menu não abre o fluxo, o link mostra o aviso de acesso negado de hoje |
