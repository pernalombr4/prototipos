# Épico: Validade, versões e o que pede atenção

**O que é:** cada entrada pode ter uma data de validade, com o padrão definido na base, e o dono da base recebe o
aviso antes de vencer. A lista de bases mostra, num aviso por base, o que pede atenção: entradas vencidas, que vencem
em breve e rascunhos criados pela IA ou por um fluxo. Cada gravação da entrada vira uma versão, que se vê e se
restaura.

**Onde vale:** a Nova base e o "Configurar"; a entrada; a tabela da tela da base; a lista de bases; a pasta Versões da
entrada.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/, aprovado em 2026-12-11. "Lista de
bases": o aviso "entradas pedem atenção" em Respostas a ofícios judiciais e Procedimentos do atendimento; "Base de
ofícios": a coluna Validade e os botões Vencidas e Vencem em breve; numa entrada, a pasta Versões.

**Fora do escopo:** a IA deixar de ler a entrada vencida, do épico "A base nos agentes de IA, no BENI e no MCP"; o
fluxo que começa quando a entrada vence, do épico "A base no Spaceflow".

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Validade das entradas](parte-1-validade.md) | A validade padrão e o aviso na base, "Tem validade" na entrada, a coluna Validade, os filtros e Renovar validade | | Grava a data que a parte 2 conta |
| [2. O que pede atenção](parte-2-pede-atencao.md) | O aviso por base na lista de bases, com o quadro de cada pendência, e o aviso ao dono | 1 | Conta as vencidas e as que vencem, da parte 1 |
| [3. Versões da entrada](parte-3-versoes.md) | A pasta Versões, com a linha do tempo, Ver versão e Restaurar esta versão | | Independe da validade; pode correr junto da parte 1 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | A tabela a seguir define o estado de validade de uma entrada. Política: Única. N é o maior entre o aviso da base e 15 dias. | Base com aviso de 30 dias e entrada que vence em 20 dias: linha 3, vence em breve. | Obrigatório |

| Linha | Entrada | Estado |
|---|---|---|
| 1 | Sem data de validade | Sem validade |
| 2 | Data de validade antes de hoje | Vencida |
| 3 | Data de validade de hoje até N dias à frente | Vence em breve |
| 4 | Data de validade mais de N dias à frente | Válida |

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN902 | A entrada vencida continua na base e visível para quem a vê. | "Embargo de conta (Peru)", vencida há 3 dias, continua na lista de Joana. | Obrigatório |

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
| P901 | O mínimo de 15 dias para "vence em breve" (RN901) vale também com o aviso da base em "Não avisar"? Suposição S901: vale, como no protótipo. | produto | Sem o mínimo, a base sem aviso só mostra a entrada quando ela vence |
