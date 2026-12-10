# Épico: Paginação da tabela de itens e contagens no quadro de Tarefas Rápidas

**Problema:** entre a última linha da tabela de itens e a paginação sobra uma tira vazia de 8 px, que parece espaço
reservado. No quadro de Tarefas Rápidas, o pé da coluna calcula só sobre Pontos: quem acompanha o quadro não vê quantas
tarefas da coluna estão sem responsável ou sem vencimento.

**Proposta:** a paginação encosta na tabela de itens, com 1 borda só entre as 2. No pé de cada coluna do quadro de
Tarefas Rápidas, os outros campos da tarefa entram na lista de cálculos, com Preenchidos e Vazios. As 2 partes usam o
que o produto já tem: a tabela de hoje e a contagem de tarefas com o filtro de campo vazio.

**Onde vale:** Categorias › <categoria>, visualização em tabela da tela nova de itens; Tarefas › Rápidas, visualização
em quadro (kanban), pé de cada coluna.

**Protótipo:** https://pernalombr4.github.io/prototipos/totalizadores/, aprovado em 2026-12-10. A barra de baixo é a
barra do protótipo: "Ir para" leva a cada tela, "Papel" troca entre quem edita a visualização e quem só usa, e o
seletor de idioma mostra os textos em português, inglês e espanhol.

**Fora do escopo:** os cálculos sobre Pontos no pé do quadro de Tarefas Rápidas, a engrenagem "Mais opções" desse
quadro e a configuração por coluna, que vêm do épico "Pontos nas Tarefas Rápidas e totalizador no quadro"; a linha de
totais das tabelas e o pé do kanban de itens, que são do épico "Totalizadores nas tabelas e no kanban de itens"; a
paginação do kanban de itens, que continua separada do quadro.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial,
Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev
faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande
para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Paginação encostada na tabela de itens](parte-1-paginacao-encostada-na-tabela-de-itens.md) | A paginação colada na última linha da tabela de itens, sem a tira vazia | | Independente: entra antes ou depois de qualquer outra parte |
| [2. Outros campos no pé do quadro de Tarefas Rápidas](parte-2-outros-campos-no-pe-do-quadro-de-tarefas.md) | Preenchidos e Vazios de cada campo da tarefa no pé da coluna do quadro | Tarefa "2. Totalizador no pé da coluna" do card "Pontos nas Tarefas Rápidas e totalizador no quadro" (https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE28D2535D28D84AB6815003B5C6736) | Usa o pé da coluna que essa tarefa entrega |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. Cada total do pé da coluna tem nome acessível ("Pendente: Vazios · Responsável, 2"). |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |
