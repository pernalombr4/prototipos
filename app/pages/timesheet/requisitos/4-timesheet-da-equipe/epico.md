# Épico: Timesheet da equipe e lançar por outra pessoa

**O que é:** o cargo ganha 2 permissões novas, "Ver o timesheet da equipe" e "Registrar tempo por outras pessoas", e o
owner tem as 2 sem cargo. Quem vê a equipe abre a aba "Timesheet da equipe", com 1 linha por pessoa, e abre o timesheet
de cada uma. Quem registra por outra pessoa escolhe a pessoa em "Registrar para", no timer do topo, no campo "Tempo
registrado" da tarefa e na grade. Tudo aqui é back-end novo.

**Depende de:** épico "Página Timesheet: Meu timesheet", que traz a página, a grade e o filtro de período.

**Onde vale:** Tarefas › Timesheet, aba "Timesheet da equipe"; o formulário "Registrar tempo" do timer do topo, do
campo "Tempo registrado" da tarefa e da grade; a tela do cargo, em Gestão de Membros.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Na barra de baixo, que é do protótipo: "Papel" troca
entre Owner, "Cargo com as permissões novas" (as 2 juntas), "Membro sem as permissões" e Leitor; "Fase" em "Fase 2" ou
"Fase 3" mostra a página Timesheet. O relógio do protótipo é quinta, 03/12/2026, 10h40. Os textos nos 3 idiomas estão
no protótipo (alternador PT, EN e ES).

**Fora do escopo:**
- quem aprova o tempo: a aprovação não é permissão de cargo, e o aprovador sai das regras de aprovação (padrão, grupo e exceção) do épico do envio e da aprovação;
- o status do envio e o ritmo de cada pessoa na tabela da equipe (épico do envio e da aprovação);
- a jornada configurada pelo owner (épico "Jornada de trabalho"); aqui, a jornada é a que a grade de Meu timesheet já usa;
- ligar o timer de outra pessoa.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Permissões no cargo](parte-1-permissoes-no-cargo.md) | As 2 permissões na tela do cargo, o owner com as 2 e a conferência no back | | É a base: as partes 2 e 3 leem as permissões |
| [2. Timesheet da equipe](parte-2-timesheet-da-equipe.md) | A aba com 1 linha por pessoa, o estado "Sem acesso", os filtros e o timesheet da pessoa aberta, em leitura | 1 | Só lê tempo; entrega o acompanhamento sem esperar a escrita por outra pessoa |
| [3. Registrar por outra pessoa](parte-3-registrar-por-outra-pessoa.md) | "Registrar para" no formulário, editar e excluir o lançamento de outra pessoa e a grade da pessoa aberta editável | 1 e 2 | A grade editável é a da pessoa aberta na parte 2 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN440 | Só o owner e o membro cujo cargo tem "Ver o timesheet da equipe" podem ver o timesheet de outra pessoa: o tempo dela por período, somado de cada tarefa. | Caio, sem a permissão, vê os lançamentos de Débora na tarefa em que os 2 trabalham, mas não abre o timesheet de Débora. | Obrigatório |
| RN441 | Só o owner e o membro cujo cargo tem "Registrar tempo por outras pessoas" podem criar, editar e excluir lançamento de outra pessoa. | Eduardo, com a permissão, lança 2h para Caio; Caio, sem a permissão, não lança para Eduardo. | Obrigatório |
| RN442 | O owner tem "Ver o timesheet da equipe" e "Registrar tempo por outras pessoas" sem cargo. | Bruna, owner, abre a equipe e lança por Caio sem cargo nenhum marcado. | Obrigatório |
| RN443 | A equipe é o conjunto dos membros do workspace que não são leitores (viewer), o owner e quem está vendo incluídos. | Com 7 membros e 1 leitor, a equipe tem 6 pessoas. | Obrigatório |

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
| Timesheet de outra pessoa | O tempo de 1 pessoa por período, em todas as tarefas, na grade ou na linha da equipe | "Timesheet de <nome>" |
| Equipe | Os membros do workspace que não são leitores (RN443) | "Pessoas (n)" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | "Registrar tempo por outras pessoas" vale sem "Ver o timesheet da equipe"? No protótipo, as 2 andam juntas no mesmo papel. | Produtos | Com "não", marcar "Registrar" marca "Ver"; com "sim", quem só registra lança pelo timer do topo e pelo campo da tarefa, sem abrir a grade da pessoa |
| P2 | O leitor (viewer) cujo cargo tem "Ver o timesheet da equipe" vê a equipe? A conferência de permissão de hoje deixa o leitor passar em toda ação de leitura. | Produtos e dev do back | Com "não", o back recusa a leitura ao leitor e a tela do cargo avisa |
| P3 | O lançamento feito por outra pessoa guarda e mostra quem lançou? A pessoa recebe aviso? O protótipo mostra só a origem (timer, digitado, editado). | Produtos | Campo novo no lançamento, ícone ou texto na lista e notificação |
| P4 | Na entrada da funcionalidade, algum cargo recebe as permissões novas? | Produtos | Sem carga, só o owner vê a equipe e lança por outra pessoa no dia da troca |
| S1 | O membro full com a opção de sobrescrever permissões ligada passa nas 2 permissões, como passa hoje em toda permissão de cargo. Confirma: o dev do back, ao usar a mesma conferência das tarefas rápidas. | Dev do back | Se a conferência for outra, o full precisa do cargo |
