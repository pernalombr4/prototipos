# Épico: Pontuação de tarefas por lista de regras de peso

**Problema:** hoje só a tarefa criada pelo Spaceflow recebe pontos, e só por uma expressão no campo de pontos do nó, que exige conhecer `math()`. A tarefa criada direto nas Tarefas Rápidas nasce com 0 pontos, e ninguém sabe dizer de onde saiu o número de uma tarefa.

**Proposta:** quem administra o workspace monta, na aba Pontuação do painel de regras das Tarefas Rápidas, os pontos base, o mínimo e o máximo e uma lista de regras (campo, condição, valor e peso), sem escrever fórmula. Toda tarefa rápida nova recebe os pontos calculados por essas regras na criação, com ou sem fluxo, e guarda a explicação do cálculo, que aparece no selo e no painel da tarefa. O nó "Criar tarefa rápida" escolhe entre as regras do workspace, regras próprias e o número ou variável de hoje.

**Depende de:** o épico "Pontos nas Tarefas Rápidas e totalizador no quadro", que põe o selo de pontos no cartão e o campo Pontos no painel da tarefa e no modal "Nova tarefa".

**Onde vale:** Tarefas › Rápidas (botão "Regras", aba Pontuação, modal "Nova tarefa", selo e painel da tarefa) e o nó "Criar tarefa rápida" do Spaceflow.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. A barra de baixo da tela é a barra do protótipo: "Ir para › Abrir as regras de pontuação" abre a aba, "Ir para › Abrir o nó Criar tarefa rápida no Spaceflow" abre o nó, e "Papel › Membro" mostra as regras sem edição.

**Fora do escopo:** recalcular os pontos de tarefas que já existem; as Tarefas Programadas; a aba Bloqueio por tarefas do mesmo painel, que é outra demanda.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Regras de pontuação do workspace](parte-1-regras-de-pontuacao-do-workspace.md) | A aba Pontuação no painel de regras: pontos base, mínimo, máximo, a lista de regras, o aviso de regra inválida e o salvar com confirmação | | É a base: as outras partes usam as regras salvas |
| [2. Cálculo e explicação na tarefa](parte-2-calculo-e-explicacao-na-tarefa.md) | O cálculo dos pontos na criação da tarefa, a explicação gravada, o tooltip do selo, "Como a pontuação foi calculada" no painel e o cálculo no modal "Nova tarefa" | 1 | Usa as regras da parte 1 |
| [3. Pontos no nó Criar tarefa rápida](parte-3-pontos-no-no-criar-tarefa-rapida.md) | "Como pontuar" no nó, com Regras do workspace, Regras deste nó e Número ou variável | 2 | Depende da pergunta sobre as regras próprias do nó |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN951 | Os pontos de uma tarefa pelas regras são calculados como os pontos base mais a soma dos pesos das regras atendidas. | Base 1, cliente VIP 3 (+3), prioridade validada Urgente (+2) e tipo validado Bug (+5): 11 pontos. | Obrigatório |
| RN952 | Cada regra atendida soma o próprio peso, e a ordem das regras não altera o total. | Trocar a ordem das 9 regras: o mesmo total. | Obrigatório |
| RN953 | Com mínimo, o total abaixo do mínimo passa a ser o mínimo. | Mínimo 2, a conta dá 1: 2 pontos. | Obrigatório |
| RN954 | Com máximo, o total acima do máximo passa a ser o máximo. | Máximo 10, a conta dá 11: 10 pontos. | Obrigatório |
| RN955 | O total menor que 0 passa a ser 0, com ou sem mínimo. | Base 1 e chamado interno (-2), sem mínimo: 0 pontos. | Obrigatório |
| RN956 | Uma regra é considerada atendida quando o valor do campo, na tarefa ou no item ligado, cumpre a condição. | Tier "VIP 3" com a condição "é igual a VIP 3": atendida. | Obrigatório |
| RN957 | Uma regra sem campo, sem condição ou sem valor, ou com o campo removido da categoria, fica fora da conta. | A regra com "Canal" removido não soma nem subtrai. | Obrigatório |
| RN958 | Uma regra sobre o item ligado só pode ser atendida pela tarefa que tem item ligado. A relação sem item não atende a regra e não interrompe o cálculo. | Tarefa criada no quadro, sem item: só a base e as regras sobre a tarefa contam. | Obrigatório |
| RN959 | Os pontos de uma tarefa são definidos na criação. Mudar as regras, a tarefa ou o item depois não recalcula os pontos. | Salvar uma regra nova: as tarefas que já existem ficam com os pontos que tinham. | Obrigatório |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1, também nos avisos de regra inválida e de limite. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. Cada controle da linha de regra tem nome com o número da regra ("Peso da regra 3"). |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P951 | Quem altera as regras de pontuação: só quem administra o workspace? O protótipo propõe só quem administra. | Produtos | Outro papel edita: a aba deixa de ficar em leitura para ele. |
