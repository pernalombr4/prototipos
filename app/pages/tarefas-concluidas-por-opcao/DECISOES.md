# Decisões: tarefas concluídas por opção

## A proposta em 1 parágrafo

A regra mora no campo de opções, como o Status. Na gaveta do campo, aba Regras e Condições, logo abaixo de Validações
Básicas, o bloco **Exige as tarefas do item concluídas** pergunta 3 coisas: quais opções exigem as tarefas concluídas,
quais tarefas contam (Tarefas Rápidas, Tarefas Programadas) e quais status de tarefa liberam o item. A regra guarda o
valor interno da opção. As opções marcadas mostram "Exige: Tarefas concluídas" na aba Definição, e a coluna do kanban
ganha o ícone de lista com marcas. Quando alguém leva o item a uma opção marcada com tarefa aberta, no quadro ou na
tela do item, abre a janela **Mover para <opção>** com as tarefas que seguram o item: a Tarefa Rápida genérica se
conclui ali; as outras pedem a tela da tarefa, e "Abrir as tarefas do item" leva à aba Tarefas, que mostra a
**mudança pendente** com a contagem e libera "Mover para <opção>" quando nada mais segura o item. A regra vale em toda
gravação do item: tela, kanban, API, MCP, BENI e fluxos.

## A jornada

```mermaid
flowchart LR
    A["Campos de Demandas"] -->|"Editar no Status"| B["Gaveta › Regras e Condições › Exige as tarefas do item concluídas"]
    B -->|"Salvar"| C["Status › opções com Exige: Tarefas concluídas"]
    B -->|"a regra vale no quadro"| D["Quadro de Demandas › coluna com o ícone"]
    D -->|"soltar o cartão ou Mover para, com tarefa aberta"| E["Janela Mover para <opção>"]
    D -->|"sem tarefa aberta"| F["Cartão na coluna nova"]
    E -->|"Concluir nas linhas, depois Mover"| F
    E -->|"Cancelar ou Esc"| G["Cartão volta à coluna de origem"]
    E -->|"Abrir as tarefas do item"| H["Aba Tarefas do item › Mudança pendente"]
    H -->|"concluir as tarefas, depois Mover para <opção>"| F
```

## Critérios de aceite (para o card)

Lista viva: cada rodada atualiza. Vira o card depois da aprovação do protótipo.

**Regra no campo**
1. Num campo de opções da categoria (Lista de Seleção Única ou Botões de Seleção Única, com Lista Personalizada), a aba
   Regras e Condições mostra o bloco "Exige as tarefas do item concluídas", logo abaixo de Validações Básicas.
2. O bloco tem 3 escolhas: as opções que exigem (lista de marcar, 1 por linha); as tarefas que contam (Tarefas Rápidas,
   Tarefas Programadas); os status que liberam o item, por família.
   - Sem opção marcada, a regra não vale, e as outras 2 escolhas não aparecem.
   - Tarefas Rápidas oferecem Em andamento, Bloqueada e Concluída; Tarefas Programadas, Em andamento, Concluída e
     Removida. O status inicial de cada família não entra.
   - Padrão: as 2 famílias contam; liberam a Rápida Concluída e a Programada Concluída ou Removida.
   - Com opção marcada, Salvar só libera com 1 família e 1 status por família marcada.
3. A regra guarda o valor interno da opção. Renomear a opção não muda a regra.
4. A aba Definição mostra "Exige: Tarefas concluídas" ao lado de cada opção marcada, com o botão que abre Regras e
   Condições.

**Onde a regra vale**
5. A regra vale em toda gravação que leva o campo à opção marcada: tela do item, kanban (arrasto e "Mover para"), API,
   MCP, BENI, nó do Spaceflow, fluxo da categoria e assinatura (decisão 5).
6. O servidor recusa a gravação com a lista das tarefas que seguram o item: nome, família, status e responsável.
7. Contam as tarefas que a aba Tarefas do item lista: as da família marcada, fora das arquivadas e da lixeira (decisão 2).
8. Item sem tarefa grava (decisão 3).

**Quadro e tela do item**
9. A coluna de uma opção marcada mostra o ícone de lista com marcas e "Exige as tarefas do item concluídas" ao passar o
   mouse.
10. Soltar o cartão na coluna, ou "Mover para" no menu do cartão, com tarefa aberta, abre a janela "Mover para <opção>":
    o item, "<origem> para <destino>" e as tarefas que seguram o item.
    - Tarefa Rápida genérica: botão "Concluir" na linha, com a permissão de hoje.
    - Tarefa de aprovação, de formulário e Tarefa Programada: a linha diz onde concluir.
    - "Mover" só libera quando nada mais segura o item; Cancelar, Esc, o X e o clique fora devolvem o cartão.
    - "Abrir as tarefas do item" devolve o cartão, guarda a mudança e abre a aba Tarefas do item.
11. Sem tarefa aberta, o cartão move direto, como hoje.
12. Na tela do item, Salvar com o Status numa opção marcada e tarefa aberta abre a mesma janela.
13. A aba Tarefas do item mostra a mudança guardada: "Mudança pendente: Status para <opção>", a contagem "N de M
    tarefas concluídas" e "Mover para <opção>", que só libera quando nada mais segura o item; "Descartar" esquece a
    mudança.
14. Se a recusa vier do servidor (outra sessão criou tarefa, API), o quadro abre a mesma janela com a lista que o
    servidor devolveu, no lugar do texto fixo de erro de hoje.

## Rodada 1 · 2026-12-05

- **Pedido (literal):** "Sim, prototipe", depois da recomendação do relatório
  `pesquisa-de-mercado\runs\2026-12-05-trava-de-status-por-tarefas-abertas\RELATORIO.md`.
- **Mudou:**
  - pasta nova `tarefas-concluidas-por-opcao`, com a casca e a tela de Campos copiadas do `campo-obrigatorio-por-opcao`
    (sem a proposta dele) e a tela do item copiada do develop em 2026-12-05;
  - gaveta do Status, Regras e Condições: o bloco "Exige as tarefas do item concluídas", no estilo da rodada 6 do
    vizinho;
  - gaveta do Status, Definição: "Exige: Tarefas concluídas" nas opções marcadas e a nota abaixo da lista;
  - quadro de Demandas: o ícone na coluna Em produção; a janela "Mover para <opção>" com as tarefas abertas;
  - tela da demanda: painel da esquerda, abas, Visão Geral (maquete), aba Tarefas com as 2 visões e a mudança
    pendente no topo;
  - andaime: Ir para (4 pontos) e Voltar ao começo.
- **Fronteira:** muda a aba Regras e Condições dos campos de opções (bloco novo), a lista de opções na aba Definição (o
  "Exige"), o cabeçalho da coluna do kanban (ícone e tooltip), a janela ao mover e o topo da aba Tarefas do item (a
  mudança pendente); não muda a casca, a tabela de Campos, as outras abas da gaveta, o cartão do kanban, o menu do
  cartão, o quadro e a tabela das tarefas.
- **Por que assim:**
  - a regra mora no campo de opções, ao lado de onde o vizinho mostra "Exige: <campo>": o quadro só lê um campo de
    opções, e o admin acha num lugar só o que 1 opção exige (recomendação, item 6);
  - opção marcada, não "fechamento" fixo: a demanda pede "um valor específico", e nenhum produto pesquisado deixa
    escolher a opção (PESQUISA, "O que nenhum deles faz");
  - os status que liberam são configuráveis: a demanda pede "ou em outro status que se configure", e o Jira deixa o
    admin escolher;
  - a janela lista as tarefas e conclui as genéricas ali: o ClickUp e o Dynamics mostram só a contagem e mandam para
    outra tela; o caso das 28 tarefas abertas à mão pede concluir sem sair do quadro;
  - a mudança pendente na aba Tarefas fecha o caminho de volta: quem sai do quadro para concluir não precisa voltar
    ao quadro para mover.
- **Decisões em aberto para a redatora** (as 7 perguntas do relatório; o protótipo escolhe um padrão para cada uma e
  marca aqui):
  1. **Onde a regra mora:** no campo de opções (o protótipo) ou numa regra da categoria? Freshservice usa a
     configuração do service desk; Jira, a transição; Pipefy, o campo de conexão.
  2. **O que conta como concluída:** o protótipo deixa o admin escolher os status. Arquivadas e lixeira ficam fora,
     porque a aba Tarefas as esconde por padrão; Programada Removida libera por padrão, porque o encerramento do
     fluxo marca as abertas como Removida e elas não voltam. Confirmar os 3.
  3. **Quais tarefas contam:** o protótipo escolhe por família (Rápidas, Programadas), não por origem (manual,
     Spaceflow, externa, assinatura) nem por tipo. Item sem tarefa passa. Nenhum produto pesquisado filtra por tipo.
  4. **Passar por cima:** o protótipo não tem papel de exceção, como Freshservice e Jira. A alternativa é escolher, por
     regra, entre aviso (o ClickUp) e trava.
  5. **Gravação de sistema:** o protótipo cobra em toda gravação, como o vizinho decidiu para o obrigatório por
     opção. Hoje o nó do Spaceflow pula a cobrança de obrigatórios; um fluxo que leva o item a Em produção com tarefa
     aberta passa a falhar.
  6. **Quantos campos e valores:** o protótipo deixa marcar várias opções em qualquer campo de opções da categoria;
     mostra só o Status.
  7. **O caminho inverso:** fora do protótipo. Avançar o item sozinho quando a última tarefa conclui pede uma consulta
     que o Spaceflow não tem hoje.
  8. **Concluir na janela:** a Tarefa Rápida genérica se conclui na janela, com a permissão de hoje. Confirmar se a
     janela pode concluir tarefa de outra pessoa (hoje a aba Tarefas permite a quem pode editar a tarefa).
  9. **"Enviar para" ou "Mover para":** o mesmo ponto da decisão 5 do vizinho.
- **Descartado:**
  - aviso que deixa passar, como o ClickUp. Motivo: a demanda pede impedir, e o relatório mostra que o aviso não
    resolve (pedido de 2024 no ClickUp por trava de verdade);
  - automação que desfaz o status, como o monday. Motivo: o item muda 2 vezes e o histórico registra as 2;
  - regra só no servidor, com o texto fixo de erro no quadro. Motivo: quem arrasta não saberia o que falta.
- **Não deu:**
  - ver o kanban de itens ao vivo. Por quê: o workspace de exploração não tem visualização kanban de itens; o quadro
    segue o código do SDK 0.21, como no vizinho;
  - explorar Freshservice e Pipefy no uso. Por quê: pedem conta temporária e o sim da redatora (PESQUISA, lacunas);
  - conferir os rótulos "Em andamento", "Concluída" e "Removida" da Tarefa Programada na tela: o item do develop só
    tinha 1 tarefa programada, Aguardando. Os rótulos vêm do código.
- **Maquete:**
  - tudo grava em memória; recarregar a página volta ao começo;
  - o SDK guarda ordem e colunas ocultas dos quadros no `localStorage` (`storage-key` do protótipo);
  - a Visão Geral do item é um formulário curto (Título, Status, Tipo, Prioridade, Responsável de produto), não o
    formulário real da categoria;
  - "Abrir tarefa" na Tarefa Programada conclui a tarefa na hora; no produto, ela abre para executar a ação;
  - o kanban de tarefas do develop confirma antes de gravar o arrasto; o protótipo grava direto;
  - as abas do item fora Visão Geral e Tarefas, as abas da gaveta fora Definição e Regras e Condições, os ícones das
    barras, Nova tarefa, Visualizar e os filtros só mostram o aviso "Fora do protótipo".
- **Crítica e acessibilidade:**
  - conferido no Chrome, em claro e escuro, em PT, EN e ES:
    - a regra na gaveta e o "Exige" na Definição;
    - o ícone na coluna Em produção;
    - a janela pelo "Mover para" do cartão, com "Concluir" na linha;
    - "Abrir as tarefas do item" e a mudança pendente, de 1 a 4 de 4;
    - a Tarefa Programada concluída pela visão Tarefas Programadas e "Mover para Em produção";
    - o DEM-4110, sem tarefa aberta, vai direto para Em produção;
    - Salvar na Visão Geral com tarefa aberta abre a mesma janela;
    - console sem erro;
  - corrigido na conferência:
    - o Mover desabilitado parecia habilitado: passou a neutro e suave;
    - "Aprovada para deploy para Em produção" era ambíguo: origem e destino ficam separados por seta;
    - a Tarefa Programada Concluída mostrava a ampulheta: o ícone segue o status;
  - acessibilidade:
    - status de tarefa com texto, além da cor;
    - o Mover desabilitado explica o motivo no tooltip;
    - o ícone da coluna tem descrição;
    - contraste não medido: as cores são os tokens do tema copiado do en-docs;
  - limites da conferência:
    - o arrasto não foi testado: o arrasto sintético não move cartão no `EnKanbanBoard`. O arrasto e o "Mover para" chamam a mesma função;
    - na Visão Geral, abrir a janela rola a página e esconde a barra do topo. É falha do protótipo, não da proposta.
- **CSS próprio:** nenhum (`<style>`, `:deep()` e `!important` não aparecem nos arquivos da pasta).
- **Ver:** https://pernalombr4.github.io/prototipos/tarefas-concluidas-por-opcao
  - `evidencias/develop-01-aba-tarefas-rapidas.jpg` e `develop-02-aba-tarefas-programadas.jpg`: a aba Tarefas do item no develop;
  - `proto-01-regra-no-campo-status.jpg`: o bloco "Exige as tarefas do item concluídas" na gaveta do Status;
  - `proto-02-opcoes-com-exige.jpg`: "Exige: Tarefas concluídas" nas opções;
  - `proto-03-janela-mover-para.jpg`: a janela com as 3 tarefas que seguram o item;
  - `proto-04-mudanca-pendente.jpg`: a aba Tarefas com a mudança pendente, 1 de 4;
  - `proto-05-pendente-pronta.jpg`: a mudança pendente pronta, com "Mover para Em produção" liberado.
