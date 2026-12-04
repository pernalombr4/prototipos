# 2. Configurar a flag no admin

**Objetivo:** Produtos define no admin quais níveis mudam o valor da flag e controla a lista de workspaces, sem deploy e
sem dev.

**Onde vale:** o en-admin, em Product › Features: a tela da flag, abas Dados e Workspaces.

## Regras da flag, na aba Dados (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | O formulário da flag deve mostrar o "Valor no ambiente" (Ligada ou Desligada) só para leitura, com a origem "Admin de ambientes", conforme RN910. Os campos de ativar e de ocultar a flag saem do formulário. | Bruna abre a flag do timesheet: "Valor no ambiente" mostra Desligada, com o cadeado e "Admin de ambientes", sem como editar. | Essencial | Obrigatório |
| RF116 | O formulário da flag deve ter o grupo "Quem pode mudar", com 2 chaves: "Muda por workspace" e "Muda pelo usuário", conforme RN902. | Bruna liga "Muda pelo usuário" no timesheet e salva; a flag passa a "Ambiente, workspace e usuário". | Essencial | Obrigatório |
| RF119 | Embaixo de "Quem pode mudar", a frase "Resultado" deve dizer o valor nível por nível (ambiente, workspace, usuário) e atualizar a cada troca de chave, antes de salvar. | Com Desligada no ambiente e 1 workspace ligado na lista, o resultado diz "Ligada só no workspace ligado na lista." | Importante | Desejável |
| RF102 | O campo "Valor inicial para o usuário" deve aparecer só com "Muda pelo usuário" ligada (RN903.4). | Com "Muda pelo usuário" desligada, o campo não aparece; ligada, aparece. | Importante | Obrigatório |
| RF117 | O campo "URL da Docs" deve aparecer só com "Muda pelo usuário" ligada, fora de "Informações Gerais". | Com "Muda pelo usuário" desligada, o campo não aparece em lugar nenhum do formulário. | Importante | Desejável |
| RF118 | Desligar "Muda pelo usuário" deve guardar o valor inicial e a URL da Docs, conforme RN914. | Bruna desliga e religa a chave; o valor inicial e a URL voltam como estavam. | Importante | Obrigatório |
| RF113 | O formulário da flag deve ter o campo "Porte", com as 3 opções da RN907. | Bruna marca a flag do timesheet como "Grande" e salva; a tela mostra "Grande". | Importante | Obrigatório |

## Confirmação ao salvar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF103 | Antes de salvar uma mudança que desliga "Muda por workspace" ou "Muda pelo usuário", o admin deve pedir confirmação, com 1 linha por chave desligada. | Bruna desliga as 2 chaves e salva; a confirmação mostra 2 linhas, e nada grava sem "Confirmar". | Essencial | Obrigatório |
| RF120 | A linha de "Muda por workspace" na confirmação deve dizer quantos workspaces saem da lista e os nomes deles, até 4 e "e mais N". | Com 2 workspaces na lista, a linha diz que os 2 saem da lista, com os 2 nomes. | Importante | Obrigatório |

## Aba Workspaces (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF104 | A tela da flag deve ter a aba "Workspaces", com 1 linha por workspace da lista e as colunas Nome, Referência, Valor, Membros e "Incluído em". | A flag do timesheet com 2 workspaces mostra 2 linhas, cada uma com o valor. | Essencial | Obrigatório |
| RF105 | O botão "Incluir workspaces" deve incluir na lista os workspaces escolhidos numa busca por nome ou referência, entre os workspaces do ambiente, com o valor Ligada ou Desligada. | Bruna busca "piloto", marca `cliente-piloto` e `cliente-b`, escolhe Ligada e inclui; as 2 linhas aparecem Ligada. | Essencial | Obrigatório |
| RF106 | A busca de "Incluir workspaces" deve deixar de oferecer o workspace que já está na lista. | `enspace-interno` já está na lista; a busca por "interno" não o oferece. | Importante | Desejável |
| RF121 | A coluna Ações deve ser a 1ª da aba, com "Ligar neste workspace" ou "Desligar neste workspace", "Abrir o workspace" e "Tirar da lista", também no clique direito na linha. | O clique direito na linha de `cliente-b` abre o mesmo menu da coluna Ações. | Importante | Obrigatório |
| RF107 | "Ligar neste workspace" e "Desligar neste workspace" devem trocar o valor do workspace na lista, depois de confirmação. | Bruna desliga `cliente-b` e confirma; os membros de `cliente-b` passam a receber a flag Desligada. | Essencial | Obrigatório |
| RF108 | "Tirar da lista" deve tirar o workspace da lista, depois de confirmação. | Bruna tira `cliente-b` e confirma; a linha some, e os membros de `cliente-b` passam a seguir o valor no ambiente. | Essencial | Obrigatório |
| RF109 | Na flag que não muda por workspace, a aba deve mostrar "Esta flag vale igual para todos os workspaces" e o botão "Abrir a aba Dados", sem tabela e sem "Incluir workspaces" (RN908). | Na flag "Só o ambiente", a aba Workspaces mostra o aviso, e "Abrir a aba Dados" leva ao formulário. | Importante | Obrigatório |
| RF129 | Cada coluna com dado da aba Workspaces deve ter um ícone "i" ao lado do rótulo, que mostra a ajuda da coluna num tooltip, com o mouse ou com o foco do teclado, sem ordenar a coluna. Os textos de ajuda estão no protótipo. | O mouse sobre o "i" de "Valor" mostra que o valor do workspace vence o do ambiente. | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| S1 | O admin não cria flag: a flag nasce no deploy, como hoje (RN904). | Produtos | Com criação no admin, o formulário ganha a chave e o botão de criar |
| P1 | O porte é obrigatório ao salvar a flag, ou a flag de hoje fica sem porte até alguém preencher? | Produtos | Com porte obrigatório, a migração das flags de hoje precisa de um porte para cada uma |
