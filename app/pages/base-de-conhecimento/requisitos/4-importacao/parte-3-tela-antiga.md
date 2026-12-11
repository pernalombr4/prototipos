# 3. A tela antiga vira base

**Objetivo:** as perguntas públicas respondidas da tela nativa de perguntas passam para a base "Perguntas
respondidas", e a tela nativa sai do menu.

**Depende de:** 1. Importar de uma categoria.

**Onde vale:** a tela nativa de perguntas (`/KnowledgeBase`); o modal "Importar entradas"; a base Perguntas
respondidas.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Lista de bases" › Perguntas
respondidas: o aviso no topo e as 8 entradas que vieram da tela antiga.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN231 | Vem da tela antiga só a pergunta pública que já tem resposta. | Das perguntas do workspace, 8 são públicas e respondidas: só as 8 viram entradas. | Obrigatório |

## A importação da tela antiga (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF231 | Enquanto o workspace tem perguntas na tela antiga, o passo De onde deve ter "Da tela antiga de perguntas", com o texto "As perguntas públicas respondidas viram entradas publicadas." | O Escritório Modelo mostra a 4ª opção. | Essencial | Obrigatório |
| RF232 | Com essa origem, o passo deve mostrar quantas perguntas entram (RN231) e dizer que a categoria de origem de cada uma vira o campo Categoria de origem. | "8 perguntas públicas respondidas. A categoria de origem de cada uma vira o campo Categoria de origem." | Essencial | Obrigatório |
| RF233 | Cada pergunta deve virar uma entrada com a pergunta no título, a resposta no conteúdo e a categoria da pergunta no campo Categoria de origem, criado na base quando a base ainda não tem o campo. | A pergunta "Como emitir a 2ª via?" vira a entrada com esse título e a resposta no conteúdo. | Essencial | Obrigatório |
| RF234 | Com essa origem, "Entram como" deve vir com Publicada. | O passo Revisar abre com Publicada. | Importante | Obrigatório |

## A base Perguntas respondidas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF235 | A base criada para a tela antiga deve se chamar "Perguntas respondidas", com o Owner do workspace como dono. | A lista de bases ganha Perguntas respondidas, com Helena Prado como dono. | Essencial | Obrigatório |
| RF236 | A tela da base que recebeu a tela antiga deve mostrar, abaixo das abas, o aviso "Estas são as perguntas respondidas da tela antiga..." do protótipo. | Perguntas respondidas abre com o aviso azul. | Importante | Desejável |

## Transição (RT)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RT231 | Enquanto o workspace tem perguntas da tela antiga fora da base, a tela nativa de perguntas deve continuar no menu e no endereço `/KnowledgeBase`. Critério de fim: as perguntas da RN231 estão na base Perguntas respondidas. | Workspace já importado: o menu sai da tela nativa, e o endereço abre a lista de bases. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P231 | A passagem da tela antiga é feita por alguém do workspace, pelo modal, ou por uma migração no lançamento? | produto e dev do back | Com migração, o RF231 sai, e a base nasce pronta em cada workspace que tem perguntas |
| P232 | E as perguntas privadas ou sem resposta: ficam de fora para sempre, ou entram como rascunho? | produto | Como rascunho, a RN231 muda, e a base ganha as perguntas para alguém responder |
| P233 | Quem perguntava pela tela antiga pergunta onde depois? | produto | A tela antiga recebia pergunta; a base não recebe. Sem resposta, a função de perguntar some |
