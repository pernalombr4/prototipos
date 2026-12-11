# Épico: Importar entradas e aposentar a tela antiga de perguntas

**O que é:** quem edita uma base traz entradas de fora em 3 passos: de onde (categoria, planilha, arquivos em lote ou a
tela antiga de perguntas), o que cada campo da origem vira na base e com que status as entradas entram. A Nova base
ganha "Como começar", que cria a base e já abre a importação. A tela nativa de perguntas sai do menu: as perguntas
públicas respondidas viram a base "Perguntas respondidas".

**Onde vale:** "Importar entradas", na engrenagem da tela da base e no estado vazio da base; a Nova base; a tela
nativa de perguntas (`/KnowledgeBase`).

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/, aprovado em 2026-12-11. "Base de
ofícios", engrenagem › "Importar entradas"; "Lista de bases" › "Nova base" › "Como começar"; a base Perguntas
respondidas mostra o resultado da tela antiga.

**Fora do escopo:** a validade que a entrada importada recebe, do épico "Validade, versões e o que pede atenção";
importação agendada ou que se repete.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Importar de uma categoria](parte-1-importar-de-categoria.md) | O assistente de 3 passos, a origem categoria com o mapa de campos e "Importar de uma categoria" na Nova base | | Monta o assistente que as outras origens usam |
| [2. Planilha e arquivos](parte-2-planilha-e-arquivos.md) | As origens planilha (XLSX e CSV) e arquivos em lote, e "Importar de uma planilha" na Nova base | 1 | Entra no assistente da parte 1 |
| [3. A tela antiga vira base](parte-3-tela-antiga.md) | A origem "Da tela antiga de perguntas", a base Perguntas respondidas e a saída da tela nativa do menu | 1 | Usa o assistente da parte 1; a tela antiga só sai com as perguntas já na base |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Importar entradas pede Editar na base de destino. | Rafael importa em Respostas a ofícios judiciais; Joana, só com Ver, não vê "Importar entradas". | Obrigatório |
| RN902 | A entrada importada guarda a origem "importação", com o nome da categoria, da planilha ou da tela antiga. | Entrada vinda da categoria Modelos · Peru guarda "importação" e "Modelos · Peru". | Obrigatório |
| RN903 | A entrada importada tem como dono o dono da base. | Importadas em Respostas a ofícios judiciais: o dono de cada uma é Rafael Monteiro. | Obrigatório |
| RN904 | A importação grava as entradas sem apagar nem mudar a origem. | Depois de importar Modelos · Peru, os itens da categoria continuam iguais. | Obrigatório |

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
| P901 | Importar a mesma origem 2 vezes duplica as entradas? Suposição S901: duplica; o assistente não confere. | produto | Sem duplicar, o assistente precisa saber o que já veio de cada item ou linha |
| P902 | A importação de centenas de itens roda em segundo plano, com aviso no fim? | dev do back | Em segundo plano, o toast do fim vira notificação, e a lista mostra as entradas aos poucos |
