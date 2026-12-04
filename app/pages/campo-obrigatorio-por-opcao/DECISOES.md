# Decisões: campo obrigatório por opção

## A proposta em 1 parágrafo

A regra mora no campo exigido. Na gaveta do campo, aba Regras e Condições, "Obrigatório" continua nas **Validações
Básicas**, como hoje. Com ele marcado, abre logo abaixo o bloco **Quando é obrigatório**, com 2 escolhas: Sempre (o
Obrigatório de hoje) e **Só em algumas opções**. A 2ª escolhe 1 campo de opções (Status primeiro) e marca as opções
que exigem o campo. A regra guarda o valor interno da opção, então renomear não
quebra; opção removida aparece como "Opção removida" até sair da regra. A regra vale sozinha, sem depender da
visibilidade condicional, e a seção avisa quando as Condicionais escondem o campo na opção marcada. A regra vale em
toda gravação: tela, kanban, API, fluxos do Spaceflow e Beni. A frase "Como fica" diz o efeito antes de salvar. O
resto só lê a regra: as opções do Status mostram "Exige: <campo>", a coluna do kanban ganha o ícone de prancheta com
"Exige: <campos>" ao passar o mouse, e soltar o cartão nela abre a janela "Mover para <opção>" só com os campos que
faltam. O Valor de uma opção salva fica travado, e uma migração leva o Obrigatório + Condicional de hoje para a regra
nova.

## A jornada

```mermaid
flowchart LR
    A["Campos de Demandas"] -->|"Editar no campo"| B["Gaveta do campo › Regras e Condições › Validações Básicas: Obrigatório › Quando é obrigatório"]
    B -->|"Salvar"| C["Status › opções com Exige"]
    C -->|"Exige: <campo>"| B
    B -->|"a regra vale no quadro"| D["Quadro de Demandas › coluna com prancheta"]
    D -->|"soltar o cartão ou Mover para"| E["Janela Mover para <opção>"]
    E -->|"Mover"| F["Cartão na coluna nova"]
    E -->|"Cancelar ou Esc"| G["Cartão volta à coluna de origem"]
    D -->|"abrir o cartão"| H["Formulário do item com o campo obrigatório"]
```

## Critérios de aceite (para o card)

Lista viva: cada rodada atualiza. Vira o card depois da aprovação do protótipo.

**Regra no campo**
1. "Obrigatório" continua como opção das Validações Básicas, na aba Regras e Condições do campo. Com ele marcado,
   aparece logo abaixo o bloco "Quando é obrigatório", com 2 escolhas: Sempre e Só em algumas opções. Sem ele
   marcado, o bloco não aparece e o campo não é obrigatório.
   - Ao marcar "Obrigatório", a escolha começa em Sempre, que se comporta como o Obrigatório de hoje.
   - Ao desmarcar "Obrigatório", a regra das opções sai ao salvar. Se o admin marcar de novo antes de salvar, a
     escolha e as opções marcadas voltam.
2. Em Só em algumas opções, o admin escolhe 1 campo de opções da mesma categoria e marca ao menos 1 opção. Sem campo
   ou sem opção, Salvar fica desabilitado.
3. A regra guarda o valor interno da opção. Renomear o rótulo não muda a regra.
4. Opção removida do campo aparece como "Opção removida: <valor>", com "Tirar da regra", e não cobra nada.
5. A regra vale com o campo escondido pela visibilidade condicional. O bloco mostra o conflito, com "Ver
   Condicionais".

**Onde a regra vale (decisão 1)**
6. A gravação que cria o item numa opção marcada, ou muda o campo de opções para ela, com o campo exigido vazio, é
   recusada em todo caminho:
   - formulário do item, ao criar e ao editar;
   - kanban: soltar o cartão na coluna e "Mover para" no menu do cartão;
   - API REST, na criação e na atualização do item (o SDK e o MCP gravam por ela);
   - Spaceflow: nós de criar e de atualizar item;
   - Beni.
7. Apagar o campo exigido de um item que está numa opção marcada também é recusado.
8. A gravação que muda a opção e preenche o campo exigido na mesma vez passa.
9. Editar outro campo de um item que já estava na opção antes da regra existir passa.
10. Na tela, o usuário preenche o que falta na hora: o formulário marca o campo; o kanban abre a janela "Mover para
    <opção>" só com os campos que faltam, e Cancelar devolve o cartão à coluna de origem.
11. Na API, a resposta é erro de validação com a lista dos campos que faltam (referência técnica e nome).
12. No Spaceflow, a execução registra a falha do nó com a lista dos campos que faltam.
13. O Beni diz quais campos faltam e pede o valor antes de gravar.

**Valor da opção (decisão 7)**
14. Depois de salva, a opção tem o Valor travado, como o Tipo do campo; o Rótulo continua editável. A importação da
    lista e a API de campos também não trocam o Valor de uma opção salva.

**Migração (decisão 8)**
15. Na entrega, uma migração converte, em todos os workspaces:
    - campo com "Obrigatório" nas Validações Básicas: continua com ele marcado e recebe a escolha Sempre;
    - bloco de formulário obrigatório com visibilidade condicional "<campo de opções> Igual <valor>" (só Igual, ligadas
      por Ou, sobre 1 campo de opções): o campo ganha "Obrigatório" nas Validações Básicas e a escolha Só em algumas
      opções, com esses valores marcados.
16. A visibilidade condicional continua como está.
17. O que a migração não converte (outro operador, condição E, mais de 1 campo, o mesmo campo com regras diferentes
    em formulários diferentes) fica como está e entra num relatório por workspace.

**Fora deste card (decisão 9)**
18. Ação em lote na tabela: sem tela própria. A gravação em lote segue o critério 6.

## Rodada 1 · 2026-12-03

- **Pedido (literal):** "pode fazer a proposta de salvar no campo do modo correto. e aí pode chamar um subagente pra
  prototipar essa configuraçao com /prototipo [...] e com base nisso o card será criado."
- **Mudou:**
  - pasta nova `campo-obrigatorio-por-opcao`, com a casca do `construtor-de-expressoes` conferida no develop;
  - seção Obrigatoriedade na aba Regras e Condições, acima de Validações Básicas;
  - "Obrigatório" sai da lista de Validações Básicas e vira a escolha "Sempre obrigatório" da seção nova;
  - na 3ª escolha: o campo de opções (campos de lista carregada aparecem desabilitados), as opções em cartões de
    marcar com a cor da opção, busca quando há mais de 12 opções, o contador "1 de 10 marcadas";
  - aviso "Opção removida: <valor>" com a ação "Tirar da regra";
  - aviso "Conflito com a visibilidade condicional" com "Ver Condicionais", que rola até o bloco e o destaca;
  - frase "Como fica": "Quem mover um item de Demandas para Cancelado precisa preencher Motivo do cancelamento.";
  - "Mudança sem tela (API e automação)": "Deixar passar e seguir os fluxos" (Padrão) ou "Barrar a mudança";
  - Salvar fica desabilitado enquanto a 3ª escolha não tem campo e opção;
  - aba Definição do Status: "Exige: <campo>" em cada opção marcada, com o botão que abre a regra no campo exigido;
  - quadro de Demandas (`EnKanbanBoard` do SDK): o ícone de prancheta na coluna que exige dado, com "Exige: <campos>"
    no tooltip; o mesmo ícone no submenu "Enviar para" do cartão;
  - janela "Mover para <opção>": o item, "<origem> para <destino>", 1 caixa de texto por campo que falta, Cancelar e
    Mover; Mover vazio mostra "Preencha para mover"; Cancelar, Esc e X devolvem o cartão;
  - formulário do item: o campo exigido ganha o asterisco e o aviso "<campo> passou a ser obrigatório porque o Status
    é <opção>";
  - andaime: Ir para (4 pontos), os 3 rótulos da 3ª escolha (A, B, C) e 3 cenários (visibilidade que esconde o campo,
    renomear Cancelado para Descartado, remover a opção Bloqueado).
- **Fronteira:** muda a aba Regras e Condições (seção nova, Obrigatório fora das Validações Básicas), a lista de opções
  na aba Definição (o "Exige"), o cabeçalho da coluna do kanban (ícone e tooltip), a janela ao mover e o aviso no
  formulário; não muda a casca, a tabela de Campos, as outras abas da gaveta, o bloco Condicionais, o cartão do
  kanban nem o menu do cartão.
- **Por que assim:**
  - a redatora escolheu o campo como lugar ("especificamente no campo"); a regra mora num lugar só, e Status e
    quadro só leem;
  - opção marcada, não "a partir de": Cancelado e Bloqueado não seguem a ordem das colunas (PESQUISA, RD Station);
  - a regra guarda o valor, não a posição nem o rótulo: o monday antigo guardava pela posição e quebrava;
  - a regra vale com o campo escondido: hoje o obrigatório só conta quando o campo aparece; amarrar a regra nova à
    visibilidade repetiria o problema; o aviso de conflito mostra a outra fonte, o que Zoho e ServiceNow não fazem.
- **Decisões em aberto para a redatora:**
  1. **Mudança sem tela:** o padrão é "Deixar passar e seguir os fluxos" (o que o produto faz hoje, e a tarefa em
     segundo plano continua). "Barrar a mudança" quebra integração e fluxo que hoje gravam o Status sem o motivo.
  2. **Rótulo da 3ª escolha:** A "Obrigatório em opções específicas", B "Obrigatório só em algumas opções" (o
     protótipo abre nele), C "Obrigatório conforme outro campo". Recomendo o B: diz o efeito sem jargão.
  3. **Campo de lista carregada** (como Cliente): fica fora da 3ª escolha, desabilitado na lista. Liberar pede regra
     para opção que vem de outra categoria.
  4. **Sinal na coluna:** o SDK 0.21 não tem slot no cabeçalho da coluna; o protótipo usa o `icon` e a `description`
     da coluna. Isso troca o ícone que a coluna já tivesse. Um slot no SDK resolve sem trocar.
  5. **"Enviar para" ou "Mover para":** o menu do cartão do SDK diz "Enviar para"; a janela diz "Mover para", como
     no pedido. Escolher 1 dos 2 para o produto.
  6. **Nome da categoria na frase:** a categoria não tem nome no singular; a frase usa "um item de Demandas". Com um
     campo "nome no singular" na categoria, a frase vira "uma demanda".
  7. **Editar o Valor de uma opção salva:** a regra guarda o valor. Se a tela deixa editar o Valor depois de salvo, a
     regra perde a opção. Confirmar no código antes do card.
  8. **Migração:** quem hoje usa Obrigatório + Condicional (o formulário de Demandas) passa para a 3ª escolha
     sozinho, ou o admin refaz? O protótipo mostra o resultado já migrado.
  9. **Ação em lote** (mudar o Status de vários itens na tabela): fica fora desta rodada; pede 1 janela com os campos
     de cada item ou "Deixar passar".
- **Descartado:**
  - regra na coluna do kanban ou na opção do Status. Motivo: o quadro só lê um campo de opções (redatora), e seria
    uma 2ª fonte da regra, o problema do HubSpot e do Zoho;
  - "Obrigatório condicional" amarrado à visibilidade. Motivo: não existe no código, e a visibilidade só conta com o
    campo em tela;
  - regra na transição (de X para Y), como no Blueprint do Zoho. Motivo: a demanda pede a opção de destino; a
    transição multiplica as combinações.
- **Não deu:**
  - ver o kanban de itens ao vivo. Por quê: o workspace de exploração não tem visualização kanban, e a sessão não
    grava no ENSPACE; o quadro segue o código do SDK 0.21 (BRIEFING, "O kanban");
  - explorar produtos de fora no uso e cobrir o Twenty CRM. Por quê: a pesquisa veio pronta dos 2 relatórios de
    2026-12-03 e não foi refeita (PESQUISA, lacunas);
  - conferir no develop se o Valor de uma opção salva é editável (decisão 7).
- **Maquete:**
  - tudo grava em memória; recarregar a página volta ao começo;
  - o SDK guarda ordem e colunas ocultas do quadro no `localStorage` (`storage-key` do protótipo);
  - as abas Visual, Interface e Formatação, Eventos de Campo e Ajuda; os botões Adicionar das Condicionais e da
    Lista Personalizada; Validações Básicas, Valor Inicial e Preservar Dados (só exibição);
  - o cartão não se arrasta pelo teclado (comportamento do SDK);
  - o formulário do item mostra só Título, Status, Tipo, Prioridade, Descrição e os 2 motivos.
- **Crítica e acessibilidade:**
  - o que chama o olho primeiro na gaveta é a seção Obrigatoriedade (borda da cor primária e o selo "Novo"), que é a
    novidade; a seção fica alta, com 2 decisões (as opções e a mudança sem tela). Ficou assim: as 2 só aparecem com
    a 3ª escolha marcada;
  - o sinal da coluna só explica o que exige no tooltip, que pede mouse. Ficou sem correção: o SDK não oferece outro
    lugar no cabeçalho (decisão 4); a janela ao soltar e o "Exige" no Status dizem o mesmo por outro caminho;
  - a cor da opção nunca vem sozinha: todo ponto de cor tem o rótulo ao lado;
  - a janela abre com o foco na caixa do motivo; o erro "Preencha para mover" vem em texto, não só na borda vermelha;
  - no cenário "remover a opção Bloqueado", a condicional de hoje do Motivo do bloqueio continua com `bloqueado` sem
    aviso; é o comportamento das Condicionais, fora da fronteira;
  - contraste medido com `ferramentas/medir-contraste.js` na gaveta, nos 2 temas. Corrigido: o fundo rosa da seção
    saiu (o texto de apoio ficava em 4,4:1) e as descrições e o valor da condicional passaram a `text-toned` ou
    `text-default`. Ficou sem correção, por ser cópia do develop: Salvar branco no verde (2,49:1), o placeholder "Por
    favor selecione" (3,03:1) e a aba ativa rosa (3,39:1);
  - o tema escuro foi conferido na tela e no contraste, sem print.
- **CSS próprio:** nenhum (`<style>`, `:deep()` e `!important` não aparecem nos arquivos da pasta).
- **Ver:** http://localhost:3000/campo-obrigatorio-por-opcao (a publicação depende do push) · prints em `evidencias/`:
  - `proto-01-campo-obrigatorio-em-opcoes.jpg`: a seção com Status e Cancelado marcados e o "Como fica";
  - `proto-02-campo-conflito-com-visibilidade.jpg`: o aviso de conflito;
  - `proto-03-campo-opcao-removida.jpg`: a opção Bloqueado removida do Status;
  - `proto-04-status-opcoes-com-exige.jpg`: o "Exige" nas opções do Status;
  - `proto-05-quadro-sinal-na-coluna.jpg`: a prancheta em Bloqueado e Cancelado;
  - `proto-06-janela-mover-para-cancelado.jpg`: a janela ao soltar o cartão;
  - `proto-07-formulario-do-item.jpg`: o aviso e o asterisco no formulário.

## Rodada 2 · 2026-12-03

- **Pedido (literal):** "1 tem que validar por api e automaçao tambem (spaceflow, nós de crud, beni...). tudo isso
  tem que estar em criterio. 7 pode confirmar com /investigar-codigo 8 passa sozinha pra nova, tem que fazer uma
  migraçao. 9 pode deixar fora mesmo. sobre botar o kanban pra funcionar em develop pra testar: pode configurar um
  kanban de acordo com en-docs como é ensinado. aí voce testa."
- **Mudou:**
  - seção "Critérios de aceite (para o card)" no topo, com 18 critérios;
  - decisão 1: sai a escolha "Mudança sem tela (API e automação)"; no lugar, o aviso "Vale em toda mudança" com
    tela, kanban, API, fluxos do Spaceflow e Beni;
  - decisão 5: o menu do cartão diz "Mover para", como o kanban do develop; o protótipo troca o texto do SDK só
    neste quadro, pelo contexto de idioma do `EnApp`;
  - decisão 7: a engrenagem da opção abre a janela "Definição" do develop, com o Rótulo editável e o Valor travado
    (cadeado e a ajuda "O valor não muda depois de salvo");
  - decisão 8: a migração entrou nos critérios 15 a 17;
  - decisão 9: fora deste card (critério 18).
- **Visto no develop:** categoria `qa_cfg_campo_exigido_por_status` no `enspace-releases`, com Status (5 opções), os
  2 motivos e o formulário com os motivos obrigatórios e visíveis só no status deles, montada como a doc ensina
  (Campos, Formulários, visualização Kanban agrupada por Status):
  - o formulário do item barra Cancelado sem o motivo: "Motivo do cancelamento é obrigatório.";
  - "Mover para > Bloqueado" no menu do cartão grava sem o motivo, sem pergunta;
  - o PUT na API grava Cancelado sem o motivo (resposta 200);
  - o menu do cartão é Ver Detalhes, Editar, "Mover para" (com as colunas), Enviar para Lixeira e Copiar Link;
  - o cabeçalho da coluna tem o ícone, a contagem com o rótulo e o ponto da cor à direita.
- **Lido no código (decisão 7):** na versão de develop, o campo Valor da opção não tem trava depois de salvo (o Tipo
  do campo tem); a API grava as opções como lista livre e não mexe nos itens. Trocar o Valor deixa os itens, as
  condicionais e os fluxos com o valor antigo.
- **Fronteira:** muda a seção Obrigatoriedade (sem a escolha da mudança sem tela), o texto do menu do cartão e a
  janela da opção; não muda a casca, a tabela de Campos, o quadro, a janela "Mover para <opção>" nem o formulário do
  item.
- **Descartado:**
  - "Deixar passar e seguir os fluxos" na mudança sem tela. Motivo: a redatora quer a regra na API e na automação;
  - a regra seguir o Valor quando ele muda. Motivo: travar o Valor resolve itens, condicionais e fluxos de uma vez,
    como o Tipo do campo já faz.
- **Decisões em aberto para a redatora:**
  1. Rótulo da 3ª escolha (decisão 2 da rodada 1): recomendo o B, "Obrigatório só em algumas opções".
  2. Campo de lista carregada fora da 3ª escolha (decisão 3).
  3. Sinal na coluna pelo `icon` da coluna, que troca o ícone que ela já tiver (decisão 4). No develop, a coluna tem
     ícone; o SDK precisa de um lugar próprio para o sinal.
  4. Nome da categoria no singular para a frase "Como fica" (decisão 6).
  5. Critério 9: item que já estava em Cancelado sem motivo pode ser editado sem preencher o motivo. A outra saída é
     cobrar o motivo em qualquer edição desse item.
  6. Critério 18: com a regra valendo na API, a mudança em lote recusa os itens sem o campo, sem janela para
     preencher.
- **Não deu:**
  - arrastar o cartão no develop pela automação. Por quê: o arrasto do Chrome automatizado não move o cartão;
    "Mover para" faz a mesma gravação e foi testado;
  - ver o Beni gravando o Status. Por quê: o teste ficou no formulário, no kanban e na API.
- **Maquete:** a janela da opção grava o Rótulo em memória; Color Scheme, Icon e Descrição ficam fora dela.
- **Crítica e acessibilidade:**
  - o aviso "Vale em toda mudança" usa `UAlert` neutro, abaixo das opções e acima do "Como fica": lê-se antes da
    frase de conferência;
  - o Valor travado tem o cadeado e a ajuda em texto, não só o campo cinza;
  - o texto "Color Scheme, Icon e Descrição ficam como hoje" usa `text-toned`.
- **CSS próprio:** nenhum.
- **Ver:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao · prints em `evidencias/`:
  - `proto-01-campo-obrigatorio-em-opcoes.jpg`: a seção com o aviso "Vale em toda mudança" (substitui o da rodada 1);
  - `proto-08-opcao-valor-travado.jpg`: a janela da opção com o Valor travado;
  - `proto-09-quadro-menu-mover-para.jpg`: o menu do cartão com "Mover para" e o sinal em Bloqueado e Cancelado;
  - `develop-12-quadro-itens-sem-motivo.jpg`: o quadro do develop com itens em Bloqueado e Cancelado sem motivo;
  - `develop-13-cartao-menu-mover-para.jpg`: o menu do cartão do develop;
  - `develop-14-formulario-barra-sem-motivo.jpg`: o formulário do develop barrando Cancelado sem motivo.

## Rodada 3 · 2026-12-03

- **Pedido (literal):** "a obrigatoriedade hoje é uma validaçao básica, entao opções de labilidade na propria
  obrigatoriedade devem ser condicionadas a essa opção ter sido selecionada nas validaçoes basicas"
- **Visto no develop:** campo Título da `qa_cfg_campo_exigido_por_status`, aba Regras e Condições, sem salvar:
  - Validações Básicas é uma lista de marcação múltipla com 10 itens, "Obrigatório" em 1º; depois Somente E-mail,
    Somente Link, Somente Letras (Com acentuações), Somente Números, Letras e Espaço (Sem Acentuações), Letras e
    Números, Validar Máscara, Valor Único e CPF Válido;
  - o item marcado vira uma etiqueta com X dentro da caixa, e a lista tem "Selecionar Todos" e "Remover Todos".
- **Mudou:**
  - "Obrigatório" volta a ser o 1º item das Validações Básicas, com a ajuda "Depois, escolha se é sempre ou só em
    algumas opções.";
  - a seção Obrigatoriedade no topo da aba sai; no lugar, o bloco "Quando é obrigatório" logo abaixo de Validações
    Básicas, recuado e ligado a ela pela borda, só com "Obrigatório" marcado;
  - o bloco tem 2 escolhas: Sempre e Só em algumas opções; "Não obrigatório" sai, porque é "Obrigatório" desmarcado;
  - o resto da 2ª escolha fica igual: campo de opções, opções marcadas, "Vale em toda mudança", "Como fica",
    opção removida e conflito com a visibilidade;
  - desmarcar "Obrigatório" com opções marcadas mostra o aviso "Sem Obrigatório, o campo deixa de ser cobrado. Se
    marcar de novo antes de salvar, as opções marcadas voltam.";
  - a lista das Validações Básicas ganha os 3 itens que faltavam na cópia (Validar Máscara, Valor Único, CPF
    Válido) e as etiquetas com X, como no develop;
  - critérios 1, 2 e 15 reescritos;
  - andaime: "Rótulo da 2ª escolha" com A "Em opções específicas", B "Só em algumas opções" (padrão) e C "Conforme
    outro campo"; sem o "Obrigatório" antes, porque o bloco já diz "Quando é obrigatório".
- **Fronteira:** muda a aba Regras e Condições (Obrigatório de volta às Validações Básicas, o bloco abaixo dela e o
  texto das escolhas); não muda a casca, a tabela de Campos, a aba Definição, o quadro, a janela "Mover para
  <opção>" nem o formulário do item.
- **Por que assim:**
  - "Obrigatório" fica no lugar em que o admin já o procura hoje (regra 20 da spec: destaque soma, não substitui);
  - a migração fica menor: o campo que já tem "Obrigatório" continua igual e só recebe Sempre.
- **Descartado:** "Não obrigatório" como escolha do bloco. Motivo: repete "Obrigatório" desmarcado; 2 controles para
  o mesmo estado podem discordar.
- **Decisões em aberto para a redatora:**
  1. Rótulo da 2ª escolha: recomendo o B, "Só em algumas opções".
  2. Lugar do bloco: logo abaixo da lista, entre Validações Básicas e Valor Inicial. A outra saída é dentro da lista,
     no item "Obrigatório", mas a lista fecha a cada clique e não cabe a escolha das opções.
  3. As decisões abertas da rodada 2 (campo de lista carregada, sinal na coluna, nome no singular, critérios 9 e
     18) seguem como estavam.
- **Maquete:** as outras Validações Básicas só aparecem marcadas e desmarcadas; "Selecionar Todos" e "Remover Todos"
  do develop não estão na lista.
- **Crítica e acessibilidade:**
  - o bloco aparece colado à lista, com a seta e a borda da cor primária, para ler como continuação do "Obrigatório";
  - o X da etiqueta tem nome para leitor de tela ("Remover: Obrigatório"), mas não recebe foco pelo teclado; pelo
    teclado, desmarca-se na lista;
  - contraste medido com `ferramentas/medir-contraste.js` no bloco, nos 2 temas: nada reprova. Na gaveta reprovam só
    o Salvar (2,49:1) e a aba ativa (3,39:1), cópias do develop já registradas na rodada 1;
  - conferido em espanhol no tema escuro, sem texto cortado.
- **CSS próprio:** nenhum.
- **Ver:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao · prints em `evidencias/`:
  - `develop-15-validacoes-basicas-obrigatorio-marcado.jpg`: o develop com "Obrigatório" marcado nas Validações Básicas;
  - `proto-01-campo-obrigatorio-em-opcoes.jpg`: o bloco "Quando é obrigatório" em Só em algumas opções (substitui o
    da rodada 2);
  - `proto-10-lista-validacoes-com-obrigatorio.jpg`: a lista com "Obrigatório" em 1º e a ajuda;
  - `proto-11-obrigatorio-sempre.jpg`: o Título com Sempre;
  - `proto-12-sem-obrigatorio-sem-bloco.jpg`: a Descrição, sem "Obrigatório" e sem o bloco.

## Rodada 4 · 2026-12-03

- **Decisão da redatora:** a 2ª escolha do bloco "Quando é obrigatório" se chama **Só em algumas opções** (B).
- **O que mudou:**
  - o rótulo fica fixo nos 3 idiomas: "Só em algumas opções", "Only in some options", "Solo en algunas opciones";
  - o andaime perde a troca "Rótulo da 2ª escolha" (A, B, C), que só servia para essa decisão.
- **Fronteira:** muda só o rótulo e o andaime; a tela fica igual à da rodada 3 com o B, que já era o padrão.
- **Descartados:** A "Em opções específicas" e C "Conforme outro campo".
- **Decisões em aberto:** as da rodada 3, menos o rótulo (lugar do bloco e as abertas da rodada 2).
- **Ver:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao · os prints da rodada 3 seguem
  válidos, porque já mostravam o B.

## Rodada 5 · 2026-12-03

- **Pedido da redatora:** o bloco "Quando é obrigatório" estava exagerado. Os campos têm de usar os tipos do
  ENSPACE, sem inventar; avisos e desenhos ficam.
- **O que o código mostra** (en-space, develop, lido pela skill `investigar-codigo`):
  - campo checkbox: lista de caixas pequenas, uma opção por linha, só com o rótulo;
  - campo radio: bolinha e rótulo, em linhas quando há menos de 3 opções; a descrição da opção aparece só na dica
    ao passar o mouse;
  - lista suspensa: o campo de opções que o drawer já usa.
- **O que mudou:**
  - Sempre e Só em algumas opções viram radio simples, um embaixo do outro, sem cartão; a explicação da escolha
    atual vai na ajuda abaixo do radio;
  - Campo de opções fica na lista suspensa, sem ícone;
  - as opções do campo viram a lista de checkbox: uma por linha, só o rótulo, sem cartão e sem a cor da opção;
  - saem o contador "1 de 10 marcadas" e a busca de opção, que o campo checkbox do ENSPACE não tem.
- **Fica igual:** título com a seta e o selo Novo, a borda que liga o bloco ao "Obrigatório", os avisos (Vale em toda
  mudança, Como fica, opção removida, conflito com a visibilidade, nenhuma opção marcada) e as regras.
- **Fronteira:** muda só o desenho dos campos do bloco; critérios de aceite sem mudança.
- **Contraste:** os campos usam as cores padrão do Nuxt UI; não medi de novo.
- **Ver:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao · prints em `evidencias/`
  (substituem os da rodada 3):
  - `proto-01-campo-obrigatorio-em-opcoes.jpg`: o bloco em Só em algumas opções, com a lista de checkbox;
  - `proto-11-obrigatorio-sempre.jpg`: o bloco em Sempre, no Motivo do cancelamento.

## Rodada 6 · 2026-12-03

- **Pedido da redatora:** simplificar ainda mais o bloco "Quando é obrigatório".
- **O que saiu:**
  - a borda rosa que ligava o bloco ao "Obrigatório";
  - o selo Novo;
  - o aviso "Vale em toda mudança";
  - o aviso "Como fica", com a frase de conferência.
- **Fica:** o título com a seta, a frase "Aparece porque...", o radio com a ajuda, o campo de opções, a lista de
  checkbox e os avisos de exceção (opção removida, conflito com a visibilidade, nenhuma opção marcada).
- **Fronteira:** muda só a tela. A regra continua valendo em toda mudança (tela, kanban, API, Spaceflow e Beni),
  como dizem os critérios de aceite, que não mudam; o admin deixa de ler isso no bloco.
- **Ver:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao · prints em `evidencias/`
  (substituem os da rodada 5):
  - `proto-01-campo-obrigatorio-em-opcoes.jpg`: o bloco em Só em algumas opções;
  - `proto-11-obrigatorio-sempre.jpg`: o bloco em Sempre.

## Cards no ENSPACE · 2026-12-04

- **Pedido da redatora:** escrever o card no ENSPACE. Campos confirmados por ela ("Pode criar").
- **Requisitos** em `requisitos/`, em 2 épicos pelo esforço:
  - `1-valor-da-opcao-na-tela/REQUISITOS.md`: só tela, com o que o produto já tem; demanda pequena, sem tarefas;
  - `2-campo-obrigatorio-por-opcao/`: `epico.md` e 7 partes (a regra no campo, cobrança na API e no Spaceflow,
    formulário do item, kanban, Beni, Valor da opção travado na API, migração).
- **Prints dos requisitos** em `evidencias/requisitos/` (23 prints, 1 por grupo), pelo `requisitos/prints.json`.
- **Cards** (desenvolvimento-enlighten2, `user_story`, Melhoria, To Do, critério de aceite no campo próprio):
  - `USEC793DD3FE0F24D44A6298D5B45762` (606302), "[CAMPOS] Valor da opção travado na tela", prioridade Media,
    complexidade Simples, sem tarefas;
  - `USEE75A1EB91151407A81C2A5C296BA0` (606307), "[CAMPOS] Campo obrigatório por opção", prioridade Alta,
    complexidade Muito complexa, 7 tarefas (uma por parte), ligado ao primeiro em Estórias Relacionadas.
- **Em aberto para produto:** P901, P902, P101, P102, P301, P501, P601, P001 e P201, nas tarefas e no épico.
