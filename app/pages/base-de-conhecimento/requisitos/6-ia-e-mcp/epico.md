# Épico: A base nos agentes de IA, no BENI e no MCP

**O que é:** cada agente de IA escolhe, na tela dele, as bases que consulta, e o chat passa essas bases para a busca.
A IA busca pelo sentido, lê a entrada inteira antes de responder e mostra de onde tirou a resposta. "Perguntar ao
BENI" abre o chat do BENI ao lado da base ou da lista de bases. A aba Onde é usada mostra os agentes de cada base, e o
MCP ganha as ferramentas da base.

**Onde vale:** a tela do agente, em Configurações › Agentes de IA; o chat dos agentes e do BENI; o painel "Perguntar
ao BENI"; a aba Onde é usada da base; o MCP do ENSPACE.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/, aprovado em 2026-12-11. "Base de
ofícios": o avatar do BENI no topo abre o painel; a aba Onde é usada mostra os agentes. A tela do agente não está
prototipada: ela ganha a escolha das bases.

**Fora do escopo:** o nó e o gatilho do Spaceflow, do épico "A base no Spaceflow"; o custo da IA por pergunta.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. As bases na tela do agente](parte-1-bases-no-agente.md) | A escolha das bases na tela do agente e o chat passando essas bases para a busca | | Diz à busca em que bases procurar |
| [2. Buscar e ler](parte-2-buscar-e-ler.md) | A busca que devolve a entrada, a leitura da entrada inteira e as regras do que a IA lê | 1 | O que o BENI e o MCP usam |
| [3. Perguntar ao BENI](parte-3-perguntar-ao-beni.md) | O painel do BENI ao lado da base e da lista, com exemplos, fontes e "Ler entrada inteira" | 2 | Mostra a busca da parte 2 |
| [4. Onde é usada: agentes de IA](parte-4-onde-e-usada-agentes.md) | A aba Onde é usada, com o cartão dos agentes e "Abrir agente" | 1 | Lê a escolha da parte 1 |
| [5. A base no MCP](parte-5-mcp.md) | As ferramentas da base no MCP do ENSPACE | 2 | Usa a busca e a leitura da parte 2 |
| [6. A IA propõe entradas](parte-6-ia-propoe-entradas.md) | O agente cria rascunho, e atualiza e arquiva com a aprovação de uma pessoa | 2 | Depende da decisão sobre a aprovação; nada das partes 1 a 5 espera por ela |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | A IA lê só a entrada publicada e dentro da validade. | Rascunho, arquivada e vencida ficam fora da resposta do BENI. | Obrigatório |
| RN902 | A IA lê só as bases em que quem pergunta tem Ver. | Joana pergunta sobre férias ao BENI: Políticas de RH fica de fora. | Obrigatório |
| RN903 | Com o módulo Base de conhecimento desligado, a IA não lê base alguma. | Módulo desligado: o agente Respostas a ofícios responde sem a base. | Obrigatório |
| RN904 | O texto dos anexos entra na busca por significado junto com a entrada. | A busca acha o PDF do modelo assinado de "Embargo de conta (Peru)". | Obrigatório |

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
| P901 | O agente rodando num fluxo, sem pessoa perguntando, segue a permissão de quem? | produto e dev do back | Sem regra, a RN902 não decide; pode ser o dono do fluxo ou o dono do agente |
