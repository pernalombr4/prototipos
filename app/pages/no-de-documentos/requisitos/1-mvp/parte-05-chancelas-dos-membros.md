# 5. Chancelas dos membros

**Objetivo:** quem administra o workspace cadastra a chancela de cada membro no mesmo lugar das chancelas do workspace.

**Depende de:** 4. Chancelas do workspace.

**Onde vale:** Configurações › Chancelas; o botão Chancela do modal do membro, em Gestão de Membros.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, botão "Cadastro de chancelas" da barra da base.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN131 | Cada membro tem no máximo 1 chancela. | Uma 2ª chancela para Rafaela Montes é recusada. | Obrigatório |
| RN132 | A quem a chancela pertence, o workspace ou um membro, não muda depois de criada. | A chancela de Rafaela Montes não passa para o workspace. | Obrigatório |
| RN133 | O cadastro e o botão Chancela do modal do membro mostram e gravam a mesma imagem. A chancela que o membro já tem hoje entra no cadastro. | A chancela enviada em Gestão de Membros aparece na lista. | Obrigatório |

## A lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF131 | A lista deve ter a coluna "Pertence a", com "Workspace" ou o avatar e o nome do membro. | Exemplo: a chancela de Rafaela Montes mostra o avatar e o nome dela. | Essencial | Obrigatório |
| RF132 | Na chancela de um membro, "Usada em" deve mostrar "Por variável". | Exemplo: Camila Duarte mostra "Por variável". | Importante | Obrigatório |

## Criar, editar e excluir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF133 | O modal "Nova chancela" deve ter o campo "Pertence a" antes do Nome, com Workspace, marcado no início, e os membros do workspace. | A lista mostra Workspace e, abaixo, os membros. | Essencial | Obrigatório |
| RF134 | Ao escolher um membro com o Nome vazio, o modal deve preencher o Nome com o nome do membro. | Exemplo: escolher Otávio Prado preenche "Otávio Prado". | Desejável | Desejável |
| RF135 | Se o membro já tem chancela, Salvar deve mostrar "<nome> já tem uma chancela. Edite a chancela existente." (RN131). | Exemplo: Rafaela Montes mostra o erro. | Essencial | Obrigatório |
| RF136 | Em "Editar chancela", "Pertence a" deve aparecer desligado, com "A quem a chancela pertence não muda depois de criada." (RN132). | Exemplo: a edição de Rafaela Montes não deixa trocar o membro. | Importante | Obrigatório |
| RF137 | Ao trocar a imagem da chancela de um membro, o modal deve mostrar "A imagem nova vale para as próximas execuções que usarem a chancela de <nome>. Os documentos já gerados não mudam.". | Exemplo: em Camila Duarte, o aviso traz o nome dela. | Importante | Desejável |
| RF138 | Ao excluir a chancela de um membro, a confirmação deve mostrar "<nome> fica sem chancela. O fluxo que precisar dela para no nó Carimbar arquivos e informa o motivo.", com o botão Excluir ligado. | Exemplo: Camila Duarte fica sem chancela também no modal do membro. | Essencial | Obrigatório |

## Gestão de Membros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF139 | O botão Chancela do modal do membro deve continuar como é hoje na tela e passar a mostrar e gravar a chancela do membro no cadastro (RN133). | Exemplo: enviar a chancela de Otávio Prado pelo modal faz ela aparecer na lista. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P131 | Onde o back guarda as chancelas? Hoje, a chancela do membro é um campo do próprio membro. | time técnico | Só onde o dado fica; a tela não muda. |
| P132 | Quando o membro sai do workspace, a chancela dele sai do cadastro? | produto | A lista e a RN133. |
