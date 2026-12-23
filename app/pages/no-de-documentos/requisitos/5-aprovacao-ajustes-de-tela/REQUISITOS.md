# Requisitos: Aprovação: ajustes de tela

**Problema:** na tarefa de aprovação, a seção Ação pede a decisão sem dizer o que conferir nem o que acontece depois. No nó, o campo que vincula um item à tarefa fica entre as permissões, longe da definição da tarefa.

**Proposta:** a Ação ganha um aviso acima da decisão, e "Vincular um item a esta tarefa?" passa para Definição da Tarefa. São mudanças só de tela, com o que o produto já tem.

**Onde vale:** o modal do nó Aprovação (Configurações › Estrutura › Spaceflow › um fluxo); a tarefa que o nó cria, na seção Ação.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, aprovado em 23/12/2026. O nó Aprovação e, na barra da base, "Tarefa de quem aprova" com "Sem arquivo". Os textos em português, inglês e espanhol estão no alternador de idioma.

**Fora do escopo:** o campo Arquivos e a menção aos arquivos no aviso, que são do épico "Aprovação com arquivos"; os outros campos do nó.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## O aviso na Ação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF351 | A seção Ação da tarefa de aprovação deve mostrar, acima da decisão, o aviso "Confira a descrição da tarefa", com o texto "Em seguida, informe se você aprova ou rejeita. Ao concluir a tarefa, o fluxo segue pela saída da opção escolhida.". | O aviso aparece na tarefa pendente e na tarefa em andamento. | Importante | Obrigatório |
| RF352 | Quando a tarefa é concluída, o aviso deve sair da tela. | A tarefa aprovada mostra só a decisão e o resultado. | Importante | Obrigatório |

## O nó Aprovação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF353 | O campo "Vincular um item a esta tarefa?" deve ficar em "Definição da Tarefa", antes de "Tempo de conclusão da tarefa", e sair de "Permissões e Responsabilidade da Tarefa". | O campo aparece 1 vez no modal. | Importante | Obrigatório |
| RF354 | O campo deve manter o nome, a ajuda, as opções e o valor já salvo. | Exemplo: um nó salvo com o item do gatilho abre com o mesmo item. | Essencial | Obrigatório |
| RF355 | O painel "Dados de Saída" da Aprovação deve mostrar "Concluído por" na lista do nó, com o valor que hoje fica dentro do grupo Tarefa. | A variável se arrasta sem abrir o grupo. | Desejável | Opcional |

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
| P351 | Os nós Formulário, Tarefa, Operações CRUD, Start e Assinatura usam o mesmo formulário de tarefa. O campo muda de lugar também neles, para as telas ficarem iguais? | produto | O RF353. |
| P352 | O aviso aparece também na tarefa externa, aberta por quem não é membro? | produto | O RF351. |
