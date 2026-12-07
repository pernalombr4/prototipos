# Requisitos: Referência do item no cartão da Tarefa Rápida

**Problema:** no quadro das Tarefas Rápidas, o cartão não diz a que item a tarefa está ligada. Para saber o item, a
pessoa abre a tarefa e procura a Referência do Item no painel dela.

**Proposta:** o cartão da Tarefa Rápida ligada a um item mostra a referência do item (DEM-4109, CHA-1042) num botão
com o ícone de link. Clicar no botão abre o item, sem abrir o painel da tarefa.

**Onde vale:** Tarefas › Rápidas, visualização em quadro (kanban), cartão de cada Tarefa Rápida.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas, aprovado em 07/12/2026, na tela inicial
(Tarefas › Rápidas). Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra
inferior do protótipo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** a referência na visualização em tabela; a regra de bloqueio por tarefas, que é do épico "Bloqueio
por tarefas".

**Prioridade e relevância** (nas colunas das tabelas): a prioridade é Essencial, Importante ou Desejável. A relevância
diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## O cartão da Tarefa Rápida (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF801 | O cartão de cada Tarefa Rápida ligada a um item deve mostrar a referência do item num botão com o ícone de link, abaixo da descrição. | Exemplo: a tarefa "Gravar o tutorial no Tango", ligada à DEM-4109, mostra o botão "DEM-4109" no cartão. | Essencial | Obrigatório |
| RF802 | O cartão da Tarefa Rápida sem item ligado não deve mostrar o botão. | Exemplo: a tarefa "Preparar a pauta da reunião", sem item, não mostra referência. | Essencial | Obrigatório |
| RF803 | Quando a pessoa clica no botão da referência, o sistema deve abrir a tela do item na aba Tarefas. | Exemplo: clicar em "DEM-4106" abre a DEM-4106 na aba Tarefas; o painel da tarefa não abre. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P801 | Quando a pessoa não pode ver o item ligado, o cartão mostra a referência como texto, esconde a referência ou abre o item e deixa a tela do item negar o acesso? O protótipo não tem esse caso. | produto | Um requisito novo para esse caso. |
| P802 | A referência entra também como coluna na visualização em tabela das Tarefas Rápidas? | produto | Um requisito novo. |
| S801 | Suposição: o quadro das Tarefas Rápidas já carrega o item ligado de cada tarefa, e o cartão mostra a referência pela configuração do cartão, sem componente novo no SDK. | time técnico | Se o cartão do SDK não aceitar o botão, a parte vai para o épico das novidades. |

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
