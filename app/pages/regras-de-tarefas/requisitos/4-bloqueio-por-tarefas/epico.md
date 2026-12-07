# Épico: Bloqueio por tarefas

**Problema:** um item pode ir para um status final, como Em produção ou Cancelado, com Tarefas Rápidas ainda abertas.
Nada no quadro, na tela do item, na API ou no Spaceflow impede a gravação, e as tarefas ficam esquecidas.

**Proposta:** nas Tarefas Rápidas, o botão "Regras" abre o painel "Regras das Tarefas Rápidas", com a aba "Bloqueio por
tarefas". Cada regra de bloqueio diz a categoria dos itens, quando o item recebe certos valores de campo (grupos de
condições) e quais status ou ações das Tarefas Rápidas liberam o item. O servidor cobra a regra antes de gravar qualquer
item. No quadro e na tela do item, a gravação barrada abre uma janela com as tarefas que seguram o item; a aba Tarefas
do item guarda a mudança até as tarefas serem liberadas. No Spaceflow, o nó Atualizar escolhe entre falhar e ignorar a
regra.

**Onde vale:** Tarefas › Rápidas, painel "Regras das Tarefas Rápidas"; visualização em quadro (kanban) das categorias;
tela do item e a aba Tarefas dela; API de itens, MCP e BENI; nó Operações CRUD › Atualizar do Spaceflow.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas, aprovado em 07/12/2026. Na barra inferior,
escolha Épico › Bloqueio por tarefas e use o menu "Ir para". Os textos em português, inglês e espanhol estão no
alternador de idioma do protótipo. A barra inferior do protótipo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** o caminho inverso (o item avançar sozinho quando a última tarefa é concluída); as Tarefas
Programadas, que não contam para a regra; a gravação feita por Assinaturas; a pontuação das tarefas, que é do épico de
pontos e divide o mesmo painel.

**Prioridade e relevância** (nas colunas das tabelas): a prioridade é Essencial, Importante ou Desejável. A relevância
diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. As regras de bloqueio](parte-1-as-regras-de-bloqueio.md) | O botão "Regras", o painel com a aba "Bloqueio por tarefas", a lista de regras e a regra com categoria, condições e o que libera | | É a base: as outras partes leem as regras |
| [2. Cobrança na gravação do item](parte-2-cobranca-na-gravacao-do-item.md) | A recusa da gravação no servidor, em todo caminho, com as regras e as Tarefas Rápidas que seguram o item | 1 | É a garantia da regra; as telas usam a mesma resposta |
| [3. Janela no quadro e na tela do item](parte-3-janela-no-quadro-e-na-tela-do-item.md) | O ícone na coluna do quadro e as janelas "Mover para <opção>" e "Salvar o item", com Concluir na linha | 1, 2 | Usa as regras e a recusa do servidor |
| [4. Mudança pendente na aba Tarefas](parte-4-mudanca-pendente-na-aba-tarefas.md) | "Abrir as tarefas do item" na janela e a mudança guardada na aba Tarefas, que grava quando nada mais segura o item | 3 | Começa na janela da parte 3 |
| [5. Nó Atualizar do Spaceflow](parte-5-no-atualizar-do-spaceflow.md) | A seção "Bloqueio por tarefas" no nó, com Falhar o nó ou Ignorar a regra neste nó, o log e o aviso da regra que o nó aciona | 1, 2 | Usa as regras e a recusa do servidor; independe das telas |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN961 | Cada regra de bloqueio trata dos itens de 1 categoria do workspace. | A regra "Em produção exige as tarefas concluídas" trata só das Demandas. | Obrigatório |
| RN962 | Um item atende a regra quando atende a 1 dos grupos de condições da regra; dentro do grupo, o item atende a todas as condições. | Regra com o grupo 1 (Tipo Bug e Status Cancelado) e o grupo 2 (Prioridade Crítica e Status Cancelado): uma demanda Crítica em Cancelado atende pelo grupo 2. | Obrigatório |
| RN963 | Uma condição é atendida quando o campo de opções da condição tem 1 dos valores aceitos. | Condição "Status é um de Em produção": a demanda em Em produção atende. | Obrigatório |
| RN964 | Contam para a regra todas as Tarefas Rápidas ligadas ao item, de qualquer origem: tela, Spaceflow, API e tarefa externa. As Tarefas Programadas não contam. | A DEM-4109 tem 2 Tarefas Rápidas criadas pelo Spaceflow e 1 Tarefa Programada: contam as 2 Rápidas. | Obrigatório |
| RN965 | Uma Tarefa Rápida libera o item quando está num status marcado na regra (Em andamento, Bloqueada ou Concluída) ou com uma ação marcada (Arquivada ou Na lixeira). Uma Tarefa Rápida Pendente nunca libera o item. | Regra com Concluída e Arquivada marcadas: a tarefa Concluída libera; a Bloqueada segura. | Obrigatório |
| RN966 | Uma gravação de item é recusada quando muda um campo de uma regra ativa, deixa o item atendendo a essa regra e o item tem ao menos 1 Tarefa Rápida que a regra não libera. | Mudar a DEM-4109 para Em produção com 2 Tarefas Rápidas abertas é recusado. | Obrigatório |
| RN967 | Uma gravação que não muda nenhum campo de uma regra ativa é aceita, mesmo com o item atendendo à regra e com Tarefa Rápida aberta. | A DEM-4115 já está em Em produção com tarefa Pendente; mudar o Responsável dela é aceito. | Obrigatório |
| RN968 | Um item sem Tarefa Rápida ligada é gravado sem cobrança da regra. | Mudar para Em produção a DEM-4107, sem Tarefa Rápida, é aceito. | Obrigatório |
| RN969 | Uma regra desativada fica salva e não cobra nenhuma gravação. | Com "Em produção exige as tarefas concluídas" desativada, a DEM-4109 vai para Em produção com tarefa aberta. | Obrigatório |
| RN970 | A regra guarda o valor interno de cada opção. Renomear o rótulo da opção não muda a regra. | Em produção renomeada para Publicada continua cobrada pela regra. | Obrigatório |
| RN971 | A regra não cobra a gravação de item feita por Assinaturas. | O retorno do assinador grava o Status da demanda mesmo com Tarefa Rápida aberta. | Obrigatório |
| RN972 | Uma Tarefa Rápida libera o item só se cada regra ativa atendida na gravação a libera, quando a gravação atende a 2 ou mais regras. | Regra A (Status Em produção) libera Concluída e Bloqueada; regra B (Prioridade Crítica) libera só Concluída. Levar uma demanda Crítica para Em produção atende às 2: a tarefa Bloqueada segura o item pela regra B, e a tarefa Concluída libera. | Obrigatório |
| RN973 | A regra cobra a gravação de cada pessoa do workspace, inclusive de quem administra. | Quem administra o workspace e move a DEM-4109 para Em produção, com 2 Tarefas Rápidas abertas, recebe a mesma recusa que o membro. | Obrigatório |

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

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Regra de bloqueio | Regra do workspace que impede o item de receber certos valores de campo enquanto as Tarefas Rápidas dele não estão liberadas. | "Regra de bloqueio" |
| Segurar o item | Uma Tarefa Rápida segura o item quando a regra atendida não a libera (RN965). | "Tarefas Rápidas que liberam o item" |
| Mudança pendente | A mudança que a janela guardou para gravar depois, na aba Tarefas do item. | "Mudança pendente" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P963 | Uma opção marcada na regra e depois removida do campo de opções continua cobrando? | produto | Uma RN nova e a parte 1. |
| S961 | Suposição: as partes 1 e 2 vão ao cliente na mesma entrega; a parte 1 sozinha mostraria uma regra que o servidor não cobra. | produto | A ordem de entrega. |
