# Requisitos: Tempo nas visualizações

**Objetivo:** a pessoa escolhe, no construtor de visualizações das Tarefas Rápidas, mostrar o tempo registrado da
tarefa como tag do cartão do quadro ou como coluna da tabela, com o timer na célula da tabela. Pede o total por tarefa
vindo da API e a tag de duração no quadro do SDK.

**Depende de:** épico "MVP", que cria o lançamento de tempo, o total de tempo da tarefa, o timer de 1 por pessoa e o
campo "Tempo registrado" da tarefa rápida.

**Onde vale:** Tarefas › Rápidas: o modal "Nova Visualização" e "Editar visualização", o quadro (tipo Kanban) e a tabela
(tipo Tabela).

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de revisão do pé da tela (Fase, Papel,
Cenário), que não entra no produto, escolha Fase "MVP". A visualização "Com tempo registrado" mostra a tag no quadro, e
"Lista com tempo" mostra a coluna na tabela. Os textos nos 3 idiomas estão no arquivo de textos da pasta do protótipo:
https://github.com/pernalombr4/prototipos/tree/main/app/pages/timesheet.

**Fora do escopo:** o campo "Tempo registrado" no painel da tarefa e a coluna "Timesheet" na extração (épico "MVP"); a
página Timesheet (épico "Meu timesheet"); total de tempo no pé da raia do quadro (RN151); filtro e ordenação por tempo
registrado.

**Relevância:** Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes.
Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN150 | O tempo registrado de uma tarefa é o total do épico "MVP": a soma dos lançamentos de tempo da tarefa, de cada pessoa, mais o tempo dos timers que estão rodando nela. | Tarefa com 2h de Bruna, 30m de Caio e o timer de Débora rodando há 10m mostra 2h 40m. | Obrigatório |
| RN151 | O tempo registrado é da tarefa: o quadro não tem total de tempo por raia. | A raia "Em andamento" não mostra soma de horas no rodapé. | Obrigatório |

## Construtor de visualizações (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF152 | No tipo Kanban, a lista de "Adicionar tag" do "CONSTRUTOR VISUAL DE CARTÃO" deve oferecer "Tempo registrado", com o selo "Novo", depois das 5 tags de hoje. | A lista mostra Status, Responsável, Responsável externo, Colaboradores, Prioridade e "Tempo registrado"; escolhida, a tag entra na prévia do cartão com o valor de exemplo "2h 30m". | Essencial | Obrigatório |
| RF153 | No tipo Tabela, "CAMPOS DISPONÍVEIS" deve oferecer "Tempo registrado", com o selo "Novo"; marcado, o campo entra em "COLUNAS SELECIONADAS". | Marcar "Tempo registrado" soma 1 em "COLUNAS SELECIONADAS (n)" e põe a coluna na lista da direita. | Essencial | Obrigatório |
| RF154 | Salvar a visualização deve gravar a tag ou a coluna "Tempo registrado" com as outras escolhas, que "Editar visualização" mostra ao reabrir. | Exemplo: visualização "Com tempo registrado" salva com Prioridade e "Tempo registrado"; recarregar a tela e abrir "Editar visualização" mostra as 2 tags na prévia. | Essencial | Obrigatório |
| RF155 | A lista "Agrupar por" do quadro deve continuar só com os campos de opção de hoje, sem "Tempo registrado". | Com a tag "Tempo registrado" na visualização, "Agrupar por" não oferece "Tempo registrado". | Importante | Obrigatório |

## Tag de tempo no cartão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF156 | Com a tag "Tempo registrado" na visualização, o cartão de cada tarefa com tempo registrado deve mostrar a tag com o ícone de timer e o total da tarefa no formato "2h 30m" (RN150). | Exemplo: tarefa com 3h 35m registradas mostra a tag "3h 35m" no cartão, em cada raia, inclusive em "Concluída". | Essencial | Obrigatório |
| RF157 | O cartão da tarefa sem tempo registrado deve aparecer sem a tag de tempo. | "Preencher dados do novo fornecedor", sem lançamento, aparece só com a tag de Prioridade. | Importante | Obrigatório |
| RF158 | Enquanto um timer roda na tarefa, a tag deve aparecer na cor primária e somar o tempo do timer. | "Atualizar planilha de horas faturáveis do cliente Gama", com o timer de Débora rodando, mostra a tag na cor primária; as outras tags de tempo ficam em cinza. | Importante | Desejável |
| RF159 | Enquanto um timer roda na tarefa, o total da tag deve subir a cada 1 min, sem recarregar a tela. | Com o timer rodando, a tag passa de "1h 10m" para "1h 11m" em até 1 min. | Desejável | Desejável |

## Coluna na tabela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF160 | Com a coluna "Tempo registrado" na visualização em tabela, a célula de cada tarefa deve mostrar o campo de tempo compacto: o ▶ e o total da tarefa (RN150). | Exemplo: visualização "Lista com tempo"; a linha da tarefa com 3h 35m mostra ▶ e "3h 35m". | Essencial | Obrigatório |
| RF161 | A célula da tarefa sem tempo registrado deve mostrar o ▶ e a seta que abre o painel do tempo, sem total. | "Preencher dados do novo fornecedor" mostra ▶ e a seta para baixo. | Importante | Obrigatório |
| RF162 | O ▶ da célula deve iniciar o timer de quem clica naquela tarefa, pela regra de 1 timer por pessoa do épico "MVP": o timer que rodava em outra tarefa para e grava, com o aviso e "Desfazer". | Com o timer rodando em A, o ▶ na linha de B grava o tempo de A, mostra "Timer de "A" parado: 12m registrados." e começa a contar em B. | Importante | Desejável |
| RF163 | Enquanto o timer de quem vê roda na tarefa, a célula deve mostrar o relógio contando no formato "0:00:23" e o ■, que para o timer e grava o lançamento. | O ▶ da linha vira ■ com "0:00:01", "0:00:02"; o ■ volta a célula ao ▶ com o total somado. | Importante | Desejável |
| RF164 | O clique no total da célula deve abrir o painel "Tempo registrado" do épico "MVP", com o total da tarefa, o formulário e os lançamentos por pessoa. | O clique em "3h 35m" abre o painel com "Total da tarefa 3h 35m". | Importante | Obrigatório |
| RF165 | O clique no ▶, no ■ ou no total deve agir só na célula, sem abrir o painel da tarefa que o clique no resto da linha abre. | O clique no ▶ inicia o timer e não abre o painel da tarefa; o clique no nome abre o painel da tarefa. | Importante | Obrigatório |
| RF166 | Para quem não registra tempo na tarefa pela regra do épico "MVP", o ▶ deve aparecer desabilitado, com a dica "Somente o criador, o Responsável e os colaboradores registram tempo nesta tarefa." | Membro sem vínculo com "Conferir notas fiscais de entrada": o ▶ da linha não inicia o timer e mostra a dica no hover. | Importante | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI150 | A lista de tarefas rápidas que o quadro e a tabela leem | Deve devolver, em cada tarefa, o tempo gravado em minutos e o início de cada timer que roda nela, no campo <a definir>, para a tela somar o timer a cada minuto (RN150). | Obrigatório |
| RI151 | `EnKanbanBoard` do SDK, configuração das tags do cartão | Deve aceitar uma tag do tipo duração, com o valor de cada cartão e sem lista de opções; o "Agrupar por" continua aceitando só campo de opção (RF155). | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P150 | Quando outra pessoa inicia ou para um timer na tarefa, a tag e a célula mudam na hora, pelo canal em tempo real do sino, ou só ao recarregar a tela? | produto e dev do back | Na hora, RI150 ganha o evento do canal em tempo real |
| P151 | A coluna "Tempo registrado" ordena a tabela pela duração, como as outras colunas? | produto | Ordenando, a API ordena pelo tempo registrado |
| P152 | O protótipo mostra o total acima de 24 horas em horas ("26h 15m"). Fica assim na tag e na célula? | produto | Em dias, o formato da tag e da célula muda |
| S150 | As visualizações "Com tempo registrado" e "Lista com tempo" do protótipo são exemplos salvos; o produto não as cria sozinho. | produto | Criando, a migração grava as 2 visualizações em cada workspace |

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
