# Decisões: campo obrigatório por opção

## A proposta em 1 parágrafo

A regra mora no campo exigido. Na gaveta do campo, aba Regras e Condições, a seção nova **Obrigatoriedade** tem 3
escolhas: Não obrigatório, Sempre obrigatório e **Obrigatório só em algumas opções**. A 3ª escolhe 1 campo de opções
(Status primeiro) e marca as opções que exigem o campo. A regra guarda o valor interno da opção, então renomear não
quebra; opção removida aparece como "Opção removida" até sair da regra. A regra vale sozinha, sem depender da
visibilidade condicional, e a seção avisa quando as Condicionais escondem o campo na opção marcada. A frase "Como
fica" diz o efeito antes de salvar. O resto só lê a regra: as opções do Status mostram "Exige: <campo>", a coluna do
kanban ganha o ícone de prancheta com "Exige: <campos>" ao passar o mouse, e soltar o cartão nela abre a janela "Mover
para <opção>" só com os campos que faltam.

## A jornada

```mermaid
flowchart LR
    A["Campos de Demandas"] -->|"Editar no campo"| B["Gaveta do campo › Regras e Condições › Obrigatoriedade"]
    B -->|"Salvar"| C["Status › opções com Exige"]
    C -->|"Exige: <campo>"| B
    B -->|"a regra vale no quadro"| D["Quadro de Demandas › coluna com prancheta"]
    D -->|"soltar o cartão ou Enviar para"| E["Janela Mover para <opção>"]
    E -->|"Mover"| F["Cartão na coluna nova"]
    E -->|"Cancelar ou Esc"| G["Cartão volta à coluna de origem"]
    D -->|"abrir o cartão"| H["Formulário do item com o campo obrigatório"]
```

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
