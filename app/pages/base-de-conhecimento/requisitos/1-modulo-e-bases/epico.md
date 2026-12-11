# Épico: Ligar o módulo Base de conhecimento e criar as bases

**O que é:** a base de conhecimento deixa de ser uma tela que alguém monta em Interface › Telas. Quem administra o
workspace liga o módulo Base de conhecimento em Configurações › Sistema, e o item Bases de conhecimento aparece em
Módulos no menu, com a lista de bases para criar, editar e excluir. Usa o que o produto já tem: a chave de módulos
do workspace e as rotas `knowledge-bases`.

**Onde vale:** Configurações › Sistema, aba Informações Básicas, quadro Módulos; o menu lateral, seção Módulos; a
tela Bases de conhecimento.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/, aprovado em 2026-12-11. Na barra de
baixo, "Sistema" abre Configurações › Sistema e "Lista de bases" abre a lista; o seletor de estado mostra Vazio,
Primeiro acesso, Carregando e Erro. Os textos nos 3 idiomas estão no protótipo: "Idioma" troca entre PT, EN e ES.

**Fora do escopo:** o que fica dentro da base (entradas, coleções, campos, dono), que é do épico "Entradas, coleções e
campos da base"; a permissão por cargo, do épico "Permissão das bases de conhecimento no cargo"; o BENI, os agentes de
IA e o Spaceflow parando de ler as bases quando o módulo desliga, dos épicos 6 e 7.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Módulo em Configurações › Sistema e item no menu](parte-1-modulo-e-menu.md) | O interruptor Base de conhecimento no quadro Módulos, o aviso ao desligar, o item no menu e a tela de módulo desligado | | É a porta de entrada: sem o módulo ligado, nada aparece |
| [2. Lista de bases](parte-2-lista-de-bases.md) | A tela Bases de conhecimento com a lista, Nova base, Editar, Enviar para Lixeira, Copiar Link e os estados | 1 | Abre pelo item do menu que a parte 1 entrega |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O módulo Base de conhecimento só pode ser ligado ou desligado por quem tem a permissão de alterar os módulos do workspace. | Helena Prado, Owner, liga o módulo; Joana Freitas, Atendente, vê o interruptor sem poder mudar. | Obrigatório |
| RN902 | Desligar o módulo mantém as bases guardadas. Ligado de novo, as bases voltam como estavam. | Desligado e religado, as 4 bases do Escritório Modelo continuam na lista. | Obrigatório |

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
| P901 | Este épico vai ao cliente sozinho, ou espera o épico "Entradas, coleções e campos da base"? Sozinho, a base é criada e fica sem conteúdo na tela. | produto | Com a espera, os 2 épicos sobem juntos, atrás do mesmo módulo |
| P902 | Workspace que já tem a tela nativa "Base de Conhecimento" no menu ganha o módulo ligado no lançamento? | produto | Com o módulo ligado de saída, a migração da tela antiga (épico 4) roda no lançamento |
