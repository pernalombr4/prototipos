# Épico: Operações de tarefas no Spaceflow

**Problema:** nenhum nó do Spaceflow lê, muda ou exclui tarefas. O fluxo de encerramento lista as tarefas abertas do
item num nó HTTP e exclui 1 tarefa por vez em outro, na API de tarefas. Também não há como mudar o responsável, o prazo
ou a prioridade das tarefas de um item pelo fluxo.

**Proposta:** o nó novo "Operações de tarefas", no grupo Ações, busca tarefas por critérios (o item vinculado é um
deles) e faz 1 de 3 operações com as que achou: Ler várias tarefas, Atualizar ou Excluir. A tarefa que um fluxo está
esperando fica protegida.

**Onde vale:** Configurações › Dados › Spaceflows › um fluxo: a paleta "Nós Disponíveis", grupo Ações; o modal
"Operações de tarefas".

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/, aprovado em 07/12/2026. No
andaime, fluxo "Encerramento" e "Abrir um nó..." › "5. Operações de tarefas". Os textos em português, inglês e espanhol
estão no alternador de idioma. A barra inferior do protótipo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** criar tarefa (o nó Tarefa já cria e espera); cancelar tarefa, que pede um status novo; concluir
tarefa de aprovação ou de formulário pelo fluxo; a tarefa do fluxo antigo da categoria.

**Relevância:** Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes.
Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. O nó e Ler várias tarefas](parte-1-o-no-e-ler-varias-tarefas.md) | O nó na paleta, os critérios de busca, a operação Ler várias tarefas, as saídas e as variáveis | | É a base: as outras operações agem sobre as tarefas que a busca acha |
| [2. Atualizar tarefas](parte-2-atualizar-tarefas.md) | Mudar status, responsável, prazo e prioridade das tarefas achadas | 1 | Usa a busca da parte 1 |
| [3. Excluir tarefas](parte-3-excluir-tarefas.md) | Mandar as tarefas achadas para a lixeira | 1 | Usa a busca da parte 1 |
| [4. Prévia das tarefas](parte-4-previa-das-tarefas.md) | A lista das tarefas de um item com o que o nó faz com cada uma | 1 | Ajuda a conferir; o nó funciona sem ela |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN951 | Na tarefa que um fluxo está esperando, o nó só muda o responsável e o prazo e não exclui. | A aprovação que o fluxo "Avaliação de 90 dias" espera fica; o nó Excluir a recusa. | Obrigatório |
| RN952 | O status Concluída só se aplica a tarefa comum; aprovação e formulário ficam com quem responde. | Atualizar para Concluída recusa a tarefa de aprovação. | Obrigatório |
| RN953 | A tarefa que o nó recusa vai para a variável Recusadas, e o nó segue com as outras. | Excluir 5 tarefas, 2 esperadas por um fluxo: 3 vão para a lixeira e 2 entram em Recusadas. | Obrigatório |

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

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P951 | O nó age como o sistema ou com a permissão de quem disparou o fluxo? Hoje só quem criou a tarefa a exclui pela API. | produto | Quantas tarefas cada operação recusa. |
| P952 | A aprovação que outro fluxo espera fica aberta no encerramento, e aquele fluxo continua esperando. Um status "cancelada", com uma saída no nó que espera, resolve? | produto | Uma operação Cancelar, num épico novo. |
