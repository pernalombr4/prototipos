# Épico: Distribuir tarefas no fluxo do Spaceflow

**Problema:** no Spaceflow, o nó de tarefa atribui cada tarefa a 1 pessoa fixa ou à pessoa de uma variável. Para dividir uma fila de alto volume entre uma equipe, com centenas de tarefas por dia, é preciso montar a alternância à mão no fluxo.

**Proposta:** o "Atribuir a" do nó de tarefa passa a ter 2 escolhas: "Um responsável definido", que é o comportamento de hoje, e "Um membro sorteado de um grupo". Com grupo, cada tarefa que o nó cria vai para um membro ativo do grupo, pelo critério do sorteio do nó; quando o grupo não tem membro ativo, a tarefa vai para o responsável alternativo.

**Onde vale:** Spaceflow, no editor do fluxo, no nó de tarefa, seção "Permissões e Responsabilidade da Tarefa"; a execução do fluxo, quando o nó cria a tarefa.

**Protótipo:** https://pernalombr4.github.io/prototipos/distribuicao-de-tarefas/. A barra de baixo da tela é a barra do protótipo: "Ir para" › "Spaceflow, nó Analisar embargos" abre o nó; "Execução do fluxo" cria 1 ou 20 tarefas pelo nó e mostra o resultado nas Tarefas Rápidas; "Voltar ao começo" restaura os dados.

**Fora do escopo:** o botão "Distribuir" das Tarefas Rápidas, que é o épico "Distribuir tarefas pelo botão nas Tarefas Rápidas"; a ausência do membro (férias, licença) como critério do sorteio; mostrar o sorteio nas Execuções do fluxo.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Atribuir a com grupo no nó](parte-1-atribuir-a-com-grupo-no-no.md) | As 2 escolhas do "Atribuir a", os campos "Responsável", "Grupo" e "Critério do sorteio", os avisos de grupo sem membro ativo, a gravação no fluxo e o selo no canvas | | É a base: a parte 2 lê a configuração que esta grava |
| [2. O sorteio na execução do fluxo](parte-2-o-sorteio-na-execucao-do-fluxo.md) | A atribuição da tarefa na execução, o revezamento guardado por nó, as execuções ao mesmo tempo e o responsável alternativo | 1 | É o back-end novo, com o maior risco |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Só entra no sorteio o membro do grupo que está ativo no workspace e tem acesso à categoria do item ligado à tarefa. Tarefa sem item ligado pede só o membro ativo. | Grupo com 9 membros, 1 inativo e 1 sem acesso à categoria: o sorteio usa 7. | Obrigatório |
| RN902 | No critério "Revezamento", os membros recebem 1 tarefa por vez, em ordem sorteada, e a diferença entre o que cada membro recebe no mesmo ciclo é de no máximo 1 tarefa. | 9 membros: em 18 tarefas, cada um recebe 2. | Obrigatório |
| RN903 | No critério "Menos tarefas pendentes", cada tarefa vai para o membro do grupo com menos tarefas pendentes naquele momento. No empate, vai para quem recebeu tarefa há mais tempo; o empate que sobra se resolve por sorteio. | Ana e Bruno com 2 pendentes, Ana recebeu ontem e Bruno hoje: a tarefa vai para Ana. | Obrigatório |
| RN904 | No "Revezamento", a 1ª tarefa de um ciclo vai para um membro diferente de quem recebeu a última tarefa do ciclo anterior. | Ciclo terminou em Ana: o sorteio do ciclo novo não começa por Ana. | Obrigatório |
| RN905 | Com 2 ou mais membros ativos, a próxima tarefa vai para um membro diferente de quem recebeu a última, nos 2 critérios. Vale também sobre o RN903. | Ana com 0 pendentes acabou de receber, e Bruno tem 3: a próxima tarefa vai para Bruno. | Obrigatório |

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
| Grupo de membros | O grupo cadastrado em Gestão de Membros › Grupos; até aqui, usado só em permissão | "Grupo" |
| Critério do sorteio | Como o sistema escolhe o membro de cada tarefa (RN902, RN903) | "Critério do sorteio" |
| Ciclo | No "Revezamento", o trecho em que cada membro ativo do grupo recebe 1 tarefa; quando todos receberam, começa outro ciclo com nova ordem sorteada (RN904) | |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | O ENSPACE tem sinal de ausência do membro (férias, licença)? Sem ele, só o membro inativo fica fora do sorteio. | Produtos | Novo critério de quem entra no sorteio |
| P3 | O e-flow legado também ganha o grupo no "Atribuir a"? | Dev | Uma parte nova para o e-flow |
