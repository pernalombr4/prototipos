# Épico: A base no Spaceflow

**O que é:** a base entra no Spaceflow por 2 portas. O nó de Início ganha a base de conhecimento como entidade do
evento, com 4 eventos da entrada: criada, atualizada, excluída e vencida. O nó novo "Base de conhecimento" busca, lê,
cria, atualiza e arquiva entradas. A aba Onde é usada da base lista os fluxos que a usam.

**Onde vale:** o editor do Spaceflow: o nó de Início e a lista de nós; a aba Onde é usada da base; a confirmação de
desligar o módulo.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/, aprovado em 2026-12-11. "Base de
ofícios" › aba "Onde é usada" › "Abrir no Spaceflow" em Responder ofício recebido (nó Base de conhecimento) ou Revisar
procedimentos vencidos (Início com Entrada vencida).

**Fora do escopo:** o agente de IA dentro do fluxo, que já existe; excluir entrada pelo fluxo (decisão de produto: o
nó não exclui).

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. A base no Início](parte-1-inicio.md) | A base de conhecimento como entidade do evento, os 4 eventos, Quando iniciar, Coleções e os Dados de Saída | | Começa o fluxo com o que acontece na base |
| [2. O nó Base de conhecimento](parte-2-no-base-de-conhecimento.md) | O nó com as 6 operações, a ajuda em cada campo e os Dados de Saída | | Independe do Início; pode correr junto da parte 1 |
| [3. Onde é usada: fluxos do Spaceflow](parte-3-onde-e-usada-fluxos.md) | O cartão dos fluxos na aba Onde é usada e os fluxos no aviso de desligar o módulo | 1, 2 | Lista os fluxos que as partes 1 e 2 criam |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | O fluxo não exclui entrada. | O nó Base de conhecimento oferece arquivar, sem excluir. | Obrigatório |
| RN902 | A entrada que o fluxo cria ou atualiza guarda a origem "fluxo do Spaceflow", com o nome do fluxo. | Entrada criada pelo fluxo 701 guarda "Responder ofício recebido". | Obrigatório |
| RN903 | Com o módulo Base de conhecimento desligado, o fluxo que usa a base não lê nem grava nela. | Módulo desligado: o fluxo 702 não começa quando a entrada vence. | Obrigatório |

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
| P901 | O fluxo age na base com a permissão de quem? | produto e dev do back | Sem regra, o fluxo grava em qualquer base, como faz hoje nos itens |
| P902 | Com o módulo desligado, o fluxo que usa a base para com erro ou segue sem o nó? | produto | Com erro, a execução mostra o motivo; seguindo, o nó devolve vazio |
