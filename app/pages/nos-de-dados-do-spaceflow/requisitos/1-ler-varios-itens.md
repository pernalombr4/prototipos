# Requisitos: Ler vários itens no CRUD

**Problema:** no nó Operações CRUD, a ação "Ler vários itens" aparece como "(desativado)". O back já executa essa
busca, mas a tela não deixa escolher a ação. Quem precisa de mais de 1 item no fluxo monta um nó HTTP na API.

**Proposta:** a ação "Ler vários itens" fica ativa no nó Operações CRUD, com as mesmas condições do "Ler um item", e
devolve a lista de itens e a quantidade. Usa só o que o back já faz hoje.

**Onde vale:** Configurações › Dados › Spaceflows › um fluxo › nó Operações CRUD › campo Ação.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/, aprovado em 07/12/2026. No
andaime, "Abrir um nó..." › "2. Ler vários itens". Os textos em português, inglês e espanhol estão no alternador de
idioma. A barra inferior do protótipo é ferramenta de revisão e não entra no produto. O protótipo já mostra o que o
épico "Listas no fluxo" acrescenta: grupos E e OU, data relativa a hoje, ordem, limite, campos que voltam, valor vazio e
as saídas Encontrou e Não encontrou.

**Fora do escopo:** tudo o que o épico "Listas no fluxo" acrescenta ao Ler vários itens; o Iterador.

**Relevância:** Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes.
Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | A busca traz só itens da Categoria de Referência do nó que não estão na lixeira. | Item de Pendências na lixeira não entra na lista. | Obrigatório |
| RN002 | As condições da busca se juntam com E: cada item da lista atende a cada condição. | "Status igual a Aberta" e "Área igual a Compras" trazem só as pendências abertas de Compras. | Obrigatório |
| RN003 | A condição cujo valor chega vazio fica fora da busca. | Com a variável do responsável vazia, a busca roda só com as outras condições. | Obrigatório |

## A ação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | O campo Ação do nó Operações CRUD deve mostrar "Ler vários itens" como opção ativa, sem "(desativado)". | Escolher "Ler vários itens" troca o corpo do modal para as condições. | Essencial | Obrigatório |
| RF002 | A opção "Ler vários itens" deve ter a ajuda "Devolve a lista de itens que atendem às condições e a quantidade.". | A ajuda aparece ao lado da opção. | Importante | Desejável |

## Condições (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF003 | Quando a Ação é "Ler vários itens", o modal deve mostrar as condições com Campo, Operação e Valor, com os mesmos operadores que o "Ler um item" oferece, como "diferente de" e "contém" (RN002). | Exemplo: "Responsável contém Ana" grava a condição com o operador de conter. | Essencial | Obrigatório |
| RF004 | O Valor de cada condição deve aceitar texto e variáveis arrastadas do painel Variáveis de Entrada (RN003). | Exemplo: a variável "Responsável" do gatilho arrastada para o Valor. | Essencial | Obrigatório |
| RF005 | O modal deve ter "Adicionar condição" e, em cada condição, o botão "Remover a condição". | 3 condições adicionadas e 1 removida deixam 2. | Essencial | Obrigatório |

## Saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF006 | O painel Variáveis de Saída do nó deve listar "Itens" (lista) e "Quantidade" (número). | As 2 variáveis aparecem e se arrastam para o nó seguinte. | Essencial | Obrigatório |
| RF007 | Quando o nó executa, a saída deve trazer os itens que atendem às condições, cada um com o link do item, e a quantidade (RN001). | Exemplo: 11 pendências abertas; "Itens" traz as 11 e "Quantidade" vale 11. | Essencial | Obrigatório |
| RF008 | Se a busca não acha item, o nó deve terminar como concluído, com "Itens" vazio e "Quantidade" 0. | Exemplo: "Área igual a Jurídico" sem item; o nó termina, e a execução segue para o nó seguinte. | Essencial | Obrigatório |
| RF009 | Se a Categoria de Referência não existe mais quando o nó executa, o nó deve parar com o erro de categoria que o Ler um item já mostra. | Categoria apagada depois de salvar o fluxo; a execução mostra o erro no nó. | Importante | Obrigatório |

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
| P001 | Sem limite no nó, quantos itens a busca devolve no máximo hoje? O back não passa limite; vale o padrão da consulta. | time técnico | Se o padrão corta a lista, a tela avisa o máximo, ou o limite do épico "Listas no fluxo" sobe de prioridade. |
| P002 | Com todas as condições vazias, a busca traz a categoria inteira (RN003). Isso fica até o épico "Listas no fluxo" trazer a opção "Se o valor de uma condição vier vazio"? | produto | A RN003, ou um bloqueio ao salvar o nó sem condição. |
