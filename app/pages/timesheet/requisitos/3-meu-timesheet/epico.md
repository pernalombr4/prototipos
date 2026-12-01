# Épico: Meu timesheet

**O que é:** Tarefas › Timesheet é uma página nova, com a aba Meu timesheet. A pessoa vê e corrige o próprio tempo numa
grade com 1 linha por tarefa e 1 coluna por dia, em qualquer período, ou numa lista de lançamentos por dia. O timer do
topo ganha o atalho para a página e o alerta de timer esquecido, e o formulário de lançamento avisa a sobreposição de
horário. Tudo pede back-end novo e usa o lançamento de tempo do épico "MVP".

**Onde vale:** o menu Tarefas › Timesheet (rota nova), a aba "Meu timesheet", o painel "Registrar tempo" do timer do topo
e o formulário de lançamento do épico "MVP", em cada porta.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de revisão do pé da tela (Fase, Papel,
Cenário), que não entra no produto, escolha Fase "Fase 2" e clique em Tarefas › Timesheet. A Fase 3 mostra também
jornada, envio e aprovação, que são de outros épicos. Os textos nos 3 idiomas estão no arquivo de textos da pasta do
protótipo: https://github.com/pernalombr4/prototipos/tree/main/app/pages/timesheet.

**Fora do escopo:** a aba Timesheet da equipe e lançar tempo por outra pessoa (épico "Timesheet da equipe"); a jornada
de trabalho e a meta do dia (épico "Jornada de trabalho"); o envio para aprovação, o status de envio, Meus envios e
Aprovações (épico "Envio e aprovação"); as Configurações do timesheet.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Grade da semana](parte-1-grade-da-semana.md) | O subitem Timesheet, o atalho no timer do topo, a aba Meu timesheet com a grade da semana, o ▶ da linha e digitar na célula para somar tempo | | É a base: as outras partes mudam ou somam à grade |
| [2. Corrigir lançamentos na grade](parte-2-corrigir-lancamentos-na-grade.md) | O valor menor na célula e os menus do lançamento e da linha: Alterar data, Mover para outra tarefa, Remover da tarefa, Excluir | 1 | Corrige o que a parte 1 mostra e soma |
| [3. Período](parte-3-periodo.md) | O filtro de período das listas do ENSPACE, com os períodos de calendário, Dia único, Intervalo, as setas e as colunas por dia, semana ou mês | 1 | Troca o período que a grade mostra |
| [4. Adicionar tarefas e lançamentos](parte-4-adicionar-tarefas-e-lancamentos.md) | "Adicionar tarefa" com "+ Nova tarefa", os 3 atalhos da grade vazia e mais um lançamento na célula | 1 | Soma linhas e lançamentos à grade |
| [5. Visualização Lançamentos](parte-5-visualizacao-lancamentos.md) | A troca Grade ou Lançamentos e a lista por dia, com Editar, Excluir e "Adicionar lançamento" | 1 | Outra forma de ver o período da grade |
| [6. Filtros](parte-6-filtros.md) | Faturável, Ordenar e Exibir (ocultar tarefas concluídas e fins de semana) | 1 e 5 | O filtro Faturável vale também na lista de Lançamentos |
| [7. Exportar](parte-7-exportar.md) | O botão Exportar, que põe o arquivo do período na fila de Relatórios | 1 | Depende de decisões em aberto sobre o arquivo; nada espera por ela |
| [8. Timer esquecido e sobreposição](parte-8-timer-esquecido-e-sobreposicao.md) | O alerta do timer ligado há mais de 8 h, com Ajustar o fim, Manter e Descartar, e o aviso de horário sobreposto no formulário de lançamento | | Usa só o timer e o formulário do épico "MVP"; sobe a qualquer momento |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN340 | A semana do timesheet vai de segunda-feira a domingo. | Quinta, 03/12/2026, cai na semana de 30/11 a 06/12. | Obrigatório |
| RN341 | O Meu timesheet de uma pessoa mostra só os lançamentos de tempo dela. | O lançamento de Caio na tarefa de Bruna não entra no Meu timesheet de Bruna. | Obrigatório |
| RN342 | Um lançamento pertence ao dia em que começa. | O timer de terça, 23:00, parado na quarta, 01:00, conta 2h na terça. | Obrigatório |
| RN343 | Um lançamento pode ter data futura. | Na quinta, 2h digitadas na sexta da mesma semana são gravadas. | Obrigatório |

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
| Exceção deste épico | Na tela estreita, os filtros da faixa quebram em mais linhas e a grade rola na horizontal. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Grade | A tabela da aba Meu timesheet, com 1 linha por tarefa e 1 coluna por dia, semana ou mês | Grade |
| Célula | O cruzamento de uma linha com uma coluna: o tempo da pessoa naquela tarefa naquele dia | (sem nome na tela) |
| Linha "Sem tarefa" | A linha dos lançamentos sem tarefa | Sem tarefa |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P340 | A barra do total do dia compara com 8 h por dia útil, como o protótipo na Fase 2, até o épico "Jornada de trabalho" trocar pela jornada? Ou a barra só entra com a jornada? | produto | Só com a jornada, as barras das partes 1 e 5 saem deste épico |
| P341 | O período, a visualização (Grade ou Lançamentos) e os filtros ficam guardados por pessoa ao sair e voltar, como nas listas do produto? No protótipo, a página abre na semana atual, na Grade e com os filtros no padrão. | produto | Guardando, as partes 3, 5 e 6 gravam a escolha por pessoa |
