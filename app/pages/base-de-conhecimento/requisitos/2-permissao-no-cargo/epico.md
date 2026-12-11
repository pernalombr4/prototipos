# Épico: Permissão das bases de conhecimento no cargo

**O que é:** quem vê, cria, edita e exclui cada base passa a ser definido na tela de permissões do cargo, como já
acontece com as categorias: "Bases de conhecimento" com Criar, Ver, Editar e Excluir, e a mesma escolha para cada
base. As rotas da base passam a conferir a permissão; hoje, qualquer membro do workspace cria, edita e exclui
qualquer base. A tela mostra e esconde cada ação conforme a permissão.

**Onde vale:** Configurações › Gestão de Membros, a tela de permissões do cargo; as rotas `knowledge-bases`; a tela
Bases de conhecimento e o item do menu.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/, aprovado em 2026-12-11. Na barra de
baixo, o seletor de perfil troca entre Helena Prado (Owner), Rafael Monteiro (Analista jurídico) e Joana Freitas
(Atendente), cada um com acessos diferentes. A tela de permissões do cargo não está prototipada: ela ganha
"Bases de conhecimento" no mesmo formato das categorias.

**Fora do escopo:** permissão por coleção, por grupo ou por membro (decisão de produto: só no cargo); a busca da IA
seguindo a permissão de quem pergunta, do épico "A base nos agentes de IA, no BENI e no MCP"; a permissão das entradas
na tela da base, que o épico "Entradas, coleções e campos da base" aplica com as regras daqui.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Bases de conhecimento na tela do cargo](parte-1-permissao-no-cargo.md) | O grupo "Bases de conhecimento" com Criar, Ver, Editar e Excluir, e as mesmas ações em cada base | | Grava a permissão que a parte 2 confere |
| [2. A permissão nas rotas e na tela](parte-2-permissao-na-tela.md) | As rotas da base conferindo a permissão e a tela mostrando só o que a pessoa pode fazer | 1 | Lê a permissão que a parte 1 grava |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | A permissão das bases segue as regras gerais do cargo: o Owner do workspace pode cada ação; o membro Full pode cada ação quando "Ignorar permissões para membros full" está ligado; o Viewer só pode ver; o membro sem cargo não acessa as bases. | Helena Prado, Owner, edita qualquer base sem regra no cargo. | Obrigatório |
| RN902 | A permissão numa base vale para a base e para as entradas dela. | Com Editar em Respostas a ofícios judiciais, Rafael edita a base e cria, edita, publica e arquiva entradas dela. | Obrigatório |
| RN903 | A tabela a seguir define o que cada ação do cargo permite. Política: Única. | Linha 3: Rafael, com Editar em Respostas a ofícios judiciais, edita o nome da base. | Obrigatório |

| Linha | Ação | O que permite |
|---|---|---|
| 1 | Criar | Criar base nova |
| 2 | Ver | Ver a base na lista, abrir a base e ler as entradas publicadas |
| 3 | Editar | Mudar o nome, a descrição, o dono e os campos da base; criar, editar, publicar, arquivar e ver os rascunhos das entradas |
| 4 | Excluir | Enviar a base e as entradas para a lixeira |

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN904 | A ação marcada em "Bases de conhecimento" vale para toda base do workspace; a ação marcada numa base vale só para a base. | Ver em "Bases de conhecimento" e Editar só em Políticas de RH: Lívia vê as 4 bases e edita só Políticas de RH. | Obrigatório |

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
| P901 | Editar a configuração da base (nome, dono, campos) e editar as entradas ficam na mesma ação Editar, ou a configuração pede uma ação própria? Suposição S901: a mesma ação (RN903, linha 3). | produto | Com ação própria, a tela do cargo ganha 1 coluna, e o "Editar" do menu da base passa a exigir essa ação |
| P902 | No lançamento, que permissão os cargos que já existem recebem nas bases? Suposição S902: nenhuma; só o Owner vê até alguém marcar. | produto | Com Ver para todos, ninguém perde o acesso que tem hoje à tela nativa de perguntas |
