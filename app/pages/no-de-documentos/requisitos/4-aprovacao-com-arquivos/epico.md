# Épico: Aprovação com arquivos

**Problema:** o nó Aprovação cria a tarefa, mas não leva o arquivo que a pessoa precisa conferir. Quem aprova procura o documento fora da tarefa. E, quando o prazo final acaba sem decisão, o fluxo fica parado.

**Proposta:** o nó Aprovação ganha o campo Arquivos. Os arquivos aparecem na tarefa, abaixo da descrição, com visualizar e baixar, e seguem no fluxo depois da decisão. O nó ganha também a escolha do que acontece quando o prazo final acaba: manter a tarefa aberta, seguir por uma 3ª saída ou seguir como Rejeitado.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo: o modal do nó Aprovação; a tarefa que o nó cria; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. O nó Aprovação está no meio do fluxo. Na barra da base, "Tarefa de quem aprova" abre a tarefa, e "Sem arquivo", "1 arquivo" e "2 arquivos" mudam o exemplo. Os textos em português, inglês e espanhol estão no alternador de idioma. A barra, o aviso de abertura e as marcas "Nó alterado" são guias do protótipo e não entram no produto.

**Regra de lançamento:** a parte 1 vai ao cliente no MVP. A parte 2 pode sair depois.

**Fora do escopo:** editar o arquivo antes de aprovar, que é do épico "Gerar DOCX"; os ajustes de tela que não dependem dos arquivos, que são do épico "Aprovação: ajustes de tela"; os outros campos do nó, que não mudam de lugar nem de texto; quem aprova escolher o modelo ou a chancela.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Arquivos no nó e na tarefa](parte-1-arquivos-no-no-e-na-tarefa.md) | O campo Arquivos no nó, os arquivos e o aviso na tarefa e a variável de saída |  | É a base: entrega o arquivo a quem aprova |
| [2. Quando o prazo final acabar](parte-2-quando-o-prazo-final-acabar.md) | A escolha do que acontece com a tarefa e com o fluxo quando o prazo final acaba sem decisão |  | Não depende da parte 1 e pode sair em outra entrega |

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
| P901 | A saída "Prazo esgotado" aparece no MVP do protótipo. A divisão a deixa para depois do MVP. Confirma? | produto | A ordem de entrega da parte 2. |
