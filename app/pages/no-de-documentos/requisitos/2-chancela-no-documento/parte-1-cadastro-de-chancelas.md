# 1. Cadastro de chancelas

**Objetivo:** quem administra o workspace cadastra, num lugar só, as chancelas que os fluxos aplicam nos documentos: as do workspace e as dos membros, com nome, descrição e imagem.

**Onde vale:** Configurações › Chancelas, item novo do menu lateral, abaixo de Gestão de Membros; o botão Chancela do modal do membro em Gestão de Membros.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, botão "Cadastro de chancelas" da barra inferior. A chave "Chancela por membro ligada no workspace" mostra a tela com a opção ligada e desligada.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN937 | Uma chancela do workspace usada em algum fluxo não pode ser excluída. | Jurídico Aurora, usada em 3 fluxos, não sai do cadastro. | Obrigatório |
| RN940 | Cada membro tem no máximo 1 chancela. A quem a chancela pertence (o workspace ou o membro) não muda depois de criada. | Rafaela Montes já tem chancela: uma 2ª chancela para ela é recusada. | Obrigatório |
| RN941 | As chancelas dos membros só aparecem no cadastro com a opção de chancela por membro ligada nas configurações do workspace. Desligada, o cadastro mostra só as chancelas do workspace, e o item Chancelas continua no menu. | Com a opção desligada, Rafaela Montes e Camila Duarte saem da lista. | Obrigatório |
| RN942 | A chancela do membro é uma só no cadastro e no botão Chancela do modal do membro em Gestão de Membros: o que um grava, o outro mostra. A chancela que o membro já tem hoje aparece no cadastro, ligada ao membro. | A chancela que Camila Duarte já tem em Gestão de Membros aparece na lista com "Pertence a" Camila Duarte. | Obrigatório |

## O menu e a lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF621 | O menu lateral deve mostrar o item "Chancelas", com o ícone de carimbo, em Configurações, abaixo de "Gestão de Membros". | O item abre a tela Chancelas, com a trilha "<workspace> › Configurações › Chancelas". | Essencial | Obrigatório |
| RF622 | A tela deve mostrar o título "Chancelas", a descrição e o botão "Nova chancela". Com a opção de chancela por membro ligada, a descrição é "As chancelas do workspace e as dos membros. A chancela do workspace é escolhida no nó, e a do membro entra quando o nó usa a Chancela do usuário. Ao trocar a imagem aqui, os fluxos passam a aplicar a imagem nova."; desligada, é "As imagens que os fluxos aplicam nos documentos. Ao trocar a imagem aqui, todos os fluxos que usam a chancela passam a aplicar a imagem nova." (RN941). | O cabeçalho aparece como no protótipo, nos 2 estados da opção. | Importante | Obrigatório |
| RF623 | A lista deve mostrar, por chancela, as colunas Ações, Chancela (a miniatura, o nome e o nome do arquivo), "Pertence a", Descrição, "Usada em" e "Atualizada em", com Ações em primeiro. "Pertence a" mostra "Workspace", com o ícone de prédio, ou o avatar e o nome do membro, e só aparece com a opção de chancela por membro ligada (RN941). Descrição vazia mostra "-". | Exemplo: "Rafaela Montes", `chancela-rafaela-montes.png`, "Pertence a" Rafaela Montes, "Gerente jurídica.", "Chancela do usuário", 12/08/2026. | Essencial | Obrigatório |
| RF624 | A coluna "Usada em" deve mostrar, na chancela do workspace, quantos fluxos a usam: "Nenhum fluxo", "1 fluxo" ou "<n> fluxos"; na chancela do membro, "Chancela do usuário". | Exemplo: Diretoria financeira mostra "Nenhum fluxo", e Camila Duarte mostra "Chancela do usuário". | Importante | Obrigatório |
| RF626 | O menu ⋮ da coluna Ações deve oferecer Editar e Excluir. | O menu abre com as 2 ações. | Essencial | Obrigatório |
| RF663 | O clique na linha deve abrir o modal "Editar chancela" da chancela. | Exemplo: o clique em Filial Bogotá abre a edição dela. | Importante | Desejável |
| RF638 | O rodapé da lista deve mostrar "Mostrando <início> a <fim> de <total> resultados", a quantidade por página (10, 25, 50 ou 100) e as páginas, como nas tabelas novas do produto. | Exemplo: com 6 chancelas, "Mostrando 1 a 6 de 6 resultados". | Desejável | Desejável |

## Criar e editar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF627 | "Nova chancela" deve abrir o modal "Nova chancela" com os campos Nome (obrigatório, com a instrução "O nome que aparece nos fluxos. A chancela por variável procura por ele."), Descrição (com a instrução "Opcional.") e Imagem (obrigatória, por clique ou arrastando, com a instrução "Imagem PNG ou JPEG, até 5 MB"). | O modal abre com os 3 campos e os botões Cancelar e Salvar. | Essencial | Obrigatório |
| RF650 | Com a opção de chancela por membro ligada, o modal deve mostrar antes do Nome o campo "Pertence a" (obrigatório), com Workspace, marcado no início, e os membros do workspace, e a instrução "A chancela de um membro entra quando o nó usa a Chancela do usuário. Cada membro tem 1 chancela.". Desligada, o campo não aparece, e a chancela nova é do workspace (RN941). | O campo aparece com a opção ligada e some com ela desligada. | Essencial | Obrigatório |
| RF657 | Ao escolher um membro em "Pertence a" numa chancela nova, o Nome vazio deve receber o nome do membro. | Exemplo: escolher Otávio Prado preenche o Nome com "Otávio Prado". | Desejável | Desejável |
| RF658 | Salvar uma chancela nova para um membro que já tem chancela deve mostrar no campo "Pertence a" o erro "<nome> já tem uma chancela. Edite a chancela existente." (RN940). | Exemplo: Rafaela Montes mostra "Rafaela Montes já tem uma chancela. Edite a chancela existente.". | Essencial | Obrigatório |
| RF628 | Salvar sem nome ou sem imagem não deve fechar o modal, e cada campo vazio mostra o erro: "Informe o nome." e "Envie a imagem da chancela.". | Com o modal vazio, os 2 erros aparecem juntos. | Essencial | Obrigatório |
| RF629 | Salvar com o nome de outra chancela deve mostrar "Já existe uma chancela com esse nome." (RN936). | Exemplo: "filial bogotá" com Filial Bogotá no cadastro. | Essencial | Obrigatório |
| RF630 | Se o arquivo enviado não é PNG nem JPEG ou passa de 5 MB, o campo Imagem deve recusar o arquivo e dizer o motivo. | Exemplo: um GIF é recusado. | Importante | Obrigatório |
| RF631 | Editar deve abrir o modal "Editar chancela" com o nome, a descrição e a imagem atual da chancela e o botão "Trocar a imagem". | Exemplo: Editar em Filial Bogotá mostra o nome, a descrição e a imagem dela. | Essencial | Obrigatório |
| RF659 | Em "Editar chancela", o campo "Pertence a" deve aparecer desligado, com a instrução "A quem a chancela pertence não muda depois de criada." (RN940). | Exemplo: Editar em Rafaela Montes mostra "Pertence a" Rafaela Montes, sem poder trocar. | Importante | Obrigatório |
| RF632 | Ao trocar a imagem de uma chancela do workspace usada em fluxos, o modal deve mostrar "A imagem nova vale para o fluxo que usa a chancela a partir da próxima execução. Os documentos já gerados não mudam.", com "os <n> fluxos que usam" no plural (RN935). | Exemplo: em Jurídico Aurora, "os 3 fluxos que usam". | Importante | Obrigatório |
| RF660 | Ao trocar a imagem da chancela de um membro, o modal deve mostrar "A imagem nova vale para as próximas tarefas que <nome> aprovar. Os documentos já gerados não mudam.". | Exemplo: em Camila Duarte, "as próximas tarefas que Camila Duarte aprovar". | Importante | Desejável |
| RF633 | Ao mudar o nome de uma chancela usada em fluxos, o modal deve mostrar "A chancela por variável procura pelo nome. Ao renomear, atualize o valor nos itens.". | O aviso aparece ao editar o nome de Filial Bogotá. | Importante | Desejável |
| RF634 | Salvar deve mostrar o toast "Chancela criada." na chancela nova e "Chancela salva." na editada. | Exemplo: a chancela nova mostra "Chancela criada.". | Importante | Obrigatório |
| RF637 | Depois de salvar, a lista deve mostrar a chancela criada ou alterada. | Exemplo: a chancela nova de Otávio Prado aparece na lista com "Pertence a" Otávio Prado e "Chancela do usuário". | Importante | Obrigatório |

## Excluir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF635 | Excluir deve abrir o modal "Excluir a chancela <nome>?" com "A chancela sai do cadastro e não pode ser recuperada.", Cancelar e Excluir; ao confirmar, mostra o toast "Chancela excluída.". | Exemplo: Diretoria financeira, sem fluxo, sai da lista. | Essencial | Obrigatório |
| RF636 | Se a chancela do workspace é usada em algum fluxo, o modal deve mostrar "Usada em <n> fluxos. Troque a chancela nesses fluxos antes de excluir." e o botão Excluir desligado (RN937). | Exemplo: Jurídico Aurora mostra "Usada em 3 fluxos." e não exclui. | Essencial | Obrigatório |
| RF661 | Excluir a chancela de um membro deve mostrar, abaixo do texto do RF635, o aviso "<nome> fica sem chancela. Nas tarefas com a Chancela do usuário, <nome> só aprova depois de cadastrar uma chancela nova.", com o botão Excluir ligado. | Exemplo: Camila Duarte sai da lista e fica sem chancela também no modal do membro (RN942). | Essencial | Obrigatório |

## A chancela do membro em Gestão de Membros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF662 | O botão Chancela do modal do membro, em Gestão de Membros, deve continuar como é hoje na tela e passar a gravar e mostrar a chancela do membro no cadastro de chancelas (RN942). | Exemplo: enviar a chancela de Otávio Prado pelo modal do membro faz ela aparecer na lista com "Pertence a" Otávio Prado. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P932 | Quem pode ver e editar o cadastro de chancelas? A proposta supõe quem administra o workspace, como em Gestão de Membros. | produto | O RF621 e quem vê a tela. |
| P934 | Onde mora a tabela das chancelas no back: junto dos membros ou junto da assinatura? Hoje, a chancela do membro é um campo do próprio membro, com a nota de trocá-la por uma tabela própria. | time técnico | Nada na tela; só onde o dado fica. |
