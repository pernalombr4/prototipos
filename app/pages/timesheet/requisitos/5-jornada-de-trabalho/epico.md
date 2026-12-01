# Épico: Jornada de trabalho

**O que é:** o owner define nas Configurações do timesheet as horas esperadas por dia: o padrão do workspace e as
exceções por pessoa, no modelo do "Cronograma de trabalho" do ClickUp. O tempo registrado passa a ser comparado com
essa jornada no painel do timer do topo ("Hoje: 2h 10m de 8h"), no cabeçalho de cada dia da grade, no Total, em
Lançamentos e na tabela da equipe. Tudo aqui é back-end novo.

**Depende de:** épico "Página Timesheet: Meu timesheet", que traz a página, a grade com a barra de cada dia e a lista
de Lançamentos.

**Onde vale:** Tarefas › Timesheet (botão "Configurações", a grade, Lançamentos e a tabela da equipe) e o painel
"Registrar tempo" do timer do topo.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de baixo, que é do protótipo: "Fase" em
"Fase 3" mostra a jornada; "Papel" em Owner mostra "Configurações". No protótipo, a jornada padrão é de 8h de seg a sex,
e Fernanda Kato tem a exceção de 4h por dia. O relógio do protótipo é quinta, 03/12/2026, 10h40. Os textos nos 3
idiomas estão no protótipo (alternador PT, EN e ES).

**Fora do escopo:**
- as abas Envio e Aprovação das Configurações, a coluna Jornada e a coluna "Acima da jornada" da fila de Aprovações e os alertas "Dia de trabalho sem lançamento" e "Acima da jornada" (épico do envio e da aprovação);
- os cartões de resumo da semana ("Total da semana", "Faturável", "Jornada da semana"), que saíram do protótipo: o total contra a jornada fica no cabeçalho de cada dia e na coluna Total.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Configurações e jornada padrão](parte-1-configuracoes-e-jornada-padrao.md) | O botão "Configurações" do owner, o painel "Configurações do timesheet" com a aba "Jornada de trabalho" e o padrão do workspace | | É a base: grava a jornada que as outras partes leem |
| [2. Exceções por pessoa](parte-2-excecoes-por-pessoa.md) | A lista "Exceções por pessoa", com adicionar, editar na linha e remover | 1 | Usa o painel e o editor da parte 1; o padrão sozinho já serve ao workspace |
| [3. A jornada nas telas](parte-3-a-jornada-nas-telas.md) | "Hoje: X de Y" no timer do topo e a jornada na grade, em Lançamentos e na equipe | 1 | Lê a jornada gravada; com a parte 2, lê também a exceção |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN540 | A jornada de uma pessoa é a exceção dela, quando existe; sem exceção, é o padrão do workspace. | Padrão de 8h de seg a sex; Fernanda com exceção de 4h de seg a sex: a jornada de Fernanda na segunda é 4h, e a de Caio é 8h. | Obrigatório |
| RN541 | A jornada de um dia é o número de horas que a jornada da pessoa dá ao dia da semana; um dia é considerado de trabalho quando a jornada dele é maior que 0h. | Padrão de 8h de seg a sex: sábado tem 0h e não é dia de trabalho. | Obrigatório |
| RN542 | Enquanto o owner não salva a jornada, o padrão do workspace é de 8h por dia, de segunda a sexta. | Workspace novo: a quinta tem jornada de 8h, e o sábado, de 0h. | Obrigatório |
| RN543 | A jornada de um período é a soma da jornada de cada dia do período. | Semana de seg a dom com o padrão de 8h de seg a sex: 40h. Fernanda, com 4h de seg a sex: 20h. | Obrigatório |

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
| Jornada | As horas esperadas de 1 pessoa em cada dia da semana (RN540) | "Jornada de trabalho", "Jornada" |
| Padrão do workspace | A jornada de quem não tem exceção | "Padrão do workspace" |
| Exceção por pessoa | A jornada própria de 1 pessoa, que vale no lugar do padrão | "Exceções por pessoa" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Mudar a jornada vale para os dias passados? No protótipo, a barra de cada dia, também das semanas passadas, muda na hora. A regra de envio do épico do envio e da aprovação vale só a partir do próximo período. | Produtos | O back guarda a jornada com data de início, e as barras do passado ficam como estavam |
| P2 | Feriado e folga com 0h, como no ClickUp, entram neste épico? O protótipo deixou o ponto para a fase da jornada e não tem a tela. | Produtos | Parte nova, com a lista de datas sem trabalho do workspace e de cada pessoa |
