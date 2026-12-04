# Épico: Tempo no item

**O que é:** o tempo lançado numa tarefa rápida passa a contar também no item ligado à tarefa. Cada lançamento grava o
item da tarefa, o item mostra o total no campo de sistema "Tempo registrado", e o timesheet agrupa e filtra pelo item e
pelos campos da categoria dele. Quem gerencia contratos vê quanto tempo foi para cada contrato, mesmo quando as tarefas
têm o mesmo nome em todos ("Elaborar contrato"). Tudo pede back-end novo e usa o lançamento de tempo do épico "MVP".

**Onde vale:** o lançamento de tempo, o painel da tarefa rápida (campo Item), a tela do item (painel de informações e
pasta Tarefas), a listagem da categoria, os relatórios de categoria e Tarefas › Timesheet.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de revisão do pé da tela, que não entra no
produto, escolha Fase "Fase 4". O menu ganha Categorias › Contratos; a página Timesheet ganha "Agrupar por" e o filtro
de categoria.

**Fora do escopo:**
- somar o tempo por campo de relacionamento (do contrato para o cliente);
- lançar tempo direto no item, sem tarefa;
- um catálogo de tipos de trabalho: as tags da tarefa respondem quanto tempo a equipe gasta em cada tipo;
- as Tarefas Agendadas do fluxo antigo da categoria, que não têm timesheet;
- horas contratadas por item e a comparação com as lançadas.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. O item no lançamento](parte-1-o-item-no-lancamento.md) | O lançamento grava o item da tarefa, a troca de item da tarefa leva os lançamentos com aviso, e a leitura devolve o item | | É a base: as partes 2 e 3 somam e filtram pelo item gravado |
| [2. Tempo registrado no item](parte-2-tempo-registrado-no-item.md) | O campo de sistema na tela do item, na pasta Tarefas, na listagem da categoria e nos relatórios de categoria | 1 | Entrega a visão de quem gerencia o item sem esperar a página Timesheet |
| [3. Timesheet pelo item](parte-3-timesheet-pelo-item.md) | "Agrupar por" Item na grade e na lista de lançamentos, e os filtros de categoria, de campo da categoria e de item | 1; épico "Meu timesheet" | Muda a página Timesheet, que vem de outro épico |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN990 | O item de um lançamento é o item ligado à tarefa no momento em que o lançamento é gravado. Lançamento sem tarefa, ou em tarefa sem item, fica sem item. | Bruna para o timer de "Elaborar contrato", ligada a CT-2291: o lançamento fica em CT-2291. | Obrigatório |
| RN991 | O lançamento aberto acompanha a troca de item da tarefa: passa para o item novo. O lançamento travado pelo envio ou pela aprovação fica no item em que estava. | "Elaborar contrato" troca de CT-2291 para CT-2305: 3 lançamentos abertos vão para CT-2305; 1 aprovado fica em CT-2291. | Obrigatório |
| RN992 | O "Tempo registrado" de um item é a soma da duração dos lançamentos com aquele item, de cada pessoa, sem filtro de data, sem o timer que está rodando. | CT-2291 com 2h de Bruna e 1h30m de Caio mostra 3h 30m. | Obrigatório |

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

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Item do lançamento | O item que recebe o tempo de 1 lançamento (RN990) | "Item" |
| Tempo registrado do item | A soma da RN992 | "Tempo registrado" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | O filtro e o agrupamento pelos campos do item usam o valor atual do campo, e não o valor do dia do lançamento, como o Clio faz com o advogado responsável. | Produtos | Com o valor do dia, cada lançamento guarda uma cópia dos campos do item, e o relatório de um mês fechado não muda |
| S2 | Quem vê o item vê o "Tempo registrado" total. O tempo de cada pessoa continua só no timesheet, com as permissões do épico "Timesheet da equipe". | Produtos | Com o total restrito, o campo some para quem não tem "Ver o timesheet da equipe" |
| P1 | O ENSPACE aceita lançar tempo direto no item, sem tarefa? A pasta Tarefas já cria a tarefa; o pedido de lançar tempo direto em lista, no ClickUp, tem 271 votos. | Produtos | Com "sim", o formulário de lançamento ganha o campo Item, e a parte 1 grava o item escolhido |
| P2 | O contrato precisa de horas contratadas para comparar com as lançadas? | Produtos | Épico novo: campo de horas previstas no item e alerta ao passar |
| P3 | O lançamento de uma tarefa na lixeira conta no "Tempo registrado" do item? A exportação de Tarefas Rápidas deixa de fora as tarefas na lixeira e as arquivadas. | Produtos | Com "não", o total do item cai quando a tarefa vai para a lixeira e volta quando ela é restaurada |
| P4 | O Painel de tarefas, que já agrega por item, ganha a soma de tempo por item? | Produtos | Requisito novo no épico do Painel de tarefas |
