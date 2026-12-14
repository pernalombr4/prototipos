# Épico: Distribuir tarefas pelo botão nas Tarefas Rápidas

**Problema:** hoje, para dividir as tarefas rápidas sem responsável entre uma equipe, o membro abre cada tarefa e troca o responsável, uma por vez, contando de cabeça quantas cada pessoa já recebeu.

**Proposta:** nas Tarefas Rápidas, o botão "Distribuir" divide as tarefas pendentes sem responsável entre os membros ativos de um grupo de membros, e a barra de seleção da tabela faz o mesmo com as tarefas selecionadas. O sistema sorteia o responsável de cada tarefa pelo critério escolhido, mostra a prévia de quantas cada membro recebe e só grava na confirmação. Usa o que o produto já tem: os grupos de Gestão de Membros e a gravação do responsável da tarefa.

**Onde vale:** Tarefas › Rápidas, no quadro da aba Tarefas Rápidas e em cada visualização em tabela.

**Protótipo:** https://pernalombr4.github.io/prototipos/distribuicao-de-tarefas/. A barra de baixo da tela é a barra do protótipo: "Ir para" abre as Tarefas Rápidas ou a janela Distribuir, e "Voltar ao começo" restaura os dados. A aba "Tabela" mostra a seleção.

**Fora do escopo:** a distribuição na criação da tarefa pelo Spaceflow, que é o épico "Distribuir tarefas no fluxo do Spaceflow"; as Tarefas Agendadas do fluxo da categoria; a ausência do membro (férias, licença) como critério do sorteio.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Distribuir as tarefas sem responsável](parte-1-distribuir-as-tarefas-sem-responsavel.md) | O botão "Distribuir" da barra e a janela Distribuir inteira: grupo, critério do sorteio, prévia, "Sortear de novo", confirmação e "Desfazer" | | É a base: a parte 2 abre a mesma janela |
| [2. Distribuir as tarefas selecionadas](parte-2-distribuir-as-tarefas-selecionadas.md) | O "Distribuir" da barra de seleção da tabela e a escolha entre manter ou trocar o responsável das selecionadas que já têm um | 1 | Reaproveita a janela da parte 1 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Só entra no sorteio o membro do grupo que está ativo no workspace e tem acesso à categoria do item ligado à tarefa. Tarefa sem item ligado pede só o membro ativo. | Grupo com 9 membros, 1 inativo e 1 sem acesso à categoria: o sorteio usa 7. | Obrigatório |
| RN902 | No critério "Revezamento", os membros recebem 1 tarefa por vez, em ordem sorteada, e a diferença entre o que cada membro recebe na mesma distribuição é de no máximo 1 tarefa. | 28 tarefas e 9 membros: 1 membro recebe 4 e 8 recebem 3. | Obrigatório |
| RN903 | No critério "Menos tarefas pendentes", cada tarefa vai para o membro do grupo com menos tarefas pendentes naquele momento, contando as que o membro acabou de receber. No empate, vai para quem recebeu tarefa há mais tempo; o empate que sobra se resolve por sorteio. | Ana e Bruno com 2 pendentes, Ana recebeu ontem e Bruno hoje: a tarefa vai para Ana. | Obrigatório |
| RN904 | No "Revezamento", a 1ª tarefa de um ciclo vai para um membro diferente de quem recebeu a última tarefa do ciclo anterior. | Ciclo terminou em Ana: o sorteio do ciclo novo não começa por Ana. | Obrigatório |
| RN905 | Com 2 ou mais membros ativos, a próxima tarefa vai para um membro diferente de quem recebeu a última, nos 2 critérios. Vale também sobre o RN903. | Ana com 0 pendentes e Bruno com 3: a 1ª tarefa vai para Ana, a 2ª para Bruno e a 3ª para Ana. | Obrigatório |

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
| Grupo de membros | O grupo cadastrado em Gestão de Membros › Grupos; até aqui, usado só em permissão | "Grupo de membros" |
| Critério do sorteio | Como o sistema escolhe o membro de cada tarefa (RN902, RN903) | "Critério do sorteio" |
| Prévia | Quantas tarefas cada membro recebe, antes de gravar | "Prévia" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | O ENSPACE tem sinal de ausência do membro (férias, licença)? Sem ele, só o membro inativo fica fora do sorteio. | Produtos | Novo critério de quem entra no sorteio |
