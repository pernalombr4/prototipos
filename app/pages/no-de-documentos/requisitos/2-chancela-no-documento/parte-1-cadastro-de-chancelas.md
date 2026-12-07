# 1. Cadastro de chancelas

**Objetivo:** quem administra o workspace cadastra as chancelas que os fluxos aplicam nos documentos, com nome, descrição e imagem, e troca a imagem num lugar só.

**Onde vale:** Configurações › Chancelas, item novo do menu lateral, abaixo de Gestão de Membros.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, botão "Cadastro de chancelas" da barra inferior.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN937 | Uma chancela usada em algum fluxo não pode ser excluída. | Jurídico Aurora, usada em 3 fluxos, não sai do cadastro. | Obrigatório |

## O menu e a lista (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF621 | O menu lateral deve mostrar o item "Chancelas", com o ícone de carimbo, em Configurações, abaixo de "Gestão de Membros". | O item abre a tela Chancelas, com a trilha "<workspace> › Configurações › Chancelas". | Essencial | Obrigatório |
| RF622 | A tela deve mostrar o título "Chancelas", a descrição "As imagens que os fluxos aplicam nos documentos. Ao trocar a imagem aqui, todos os fluxos que usam a chancela passam a aplicar a imagem nova." e o botão "Nova chancela". | O cabeçalho aparece como no protótipo. | Importante | Obrigatório |
| RF623 | A lista deve mostrar, por chancela, as colunas Ações, Chancela (a miniatura, o nome e o nome do arquivo), Descrição, "Usada em" e "Atualizada em", com Ações em primeiro. | Exemplo: "Filial Buenos Aires", `chancela-filial-buenos-aires.png`, "1 fluxo", 25/11/2026. | Essencial | Obrigatório |
| RF624 | A coluna "Usada em" deve mostrar quantos fluxos usam a chancela: "Nenhum fluxo", "1 fluxo" ou "<n> fluxos". | Exemplo: Diretoria financeira mostra "Nenhum fluxo". | Importante | Obrigatório |
| RF625 | O campo "Pesquisar chancelas..." deve filtrar a lista pelo nome e pela descrição. | Exemplo: "bogo" deixa só Filial Bogotá. | Importante | Desejável |
| RF638 | O rodapé da lista deve mostrar "Mostrando 1 a <n> de <total> resultados". | Exemplo: com 4 chancelas, "Mostrando 1 a 4 de 4 resultados". | Desejável | Desejável |
| RF626 | O menu ⋮ da coluna Ações deve oferecer Editar e Excluir. | O menu abre com as 2 ações. | Essencial | Obrigatório |

## Criar e editar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF627 | "Nova chancela" deve abrir o modal "Nova chancela" com os campos Nome (obrigatório, com a instrução "O nome que aparece nos fluxos. A chancela por variável procura por ele."), Descrição (com a instrução "Opcional.") e Imagem (obrigatória, por clique ou arrastando, com a instrução "Imagem PNG ou JPEG, até 5 MB"). | O modal abre com os 3 campos e os botões Cancelar e Salvar. | Essencial | Obrigatório |
| RF628 | Salvar sem nome ou sem imagem não deve fechar o modal, e cada campo vazio mostra o erro: "Informe o nome." e "Envie a imagem da chancela.". | Com o modal vazio, os 2 erros aparecem juntos. | Essencial | Obrigatório |
| RF629 | Salvar com o nome de outra chancela deve mostrar "Já existe uma chancela com esse nome." (RN936). | Exemplo: "filial bogotá" com Filial Bogotá no cadastro. | Essencial | Obrigatório |
| RF630 | Se o arquivo enviado não é PNG nem JPEG ou passa de 5 MB, o campo Imagem deve recusar o arquivo e dizer o motivo. | Exemplo: um GIF é recusado. | Importante | Obrigatório |
| RF631 | Editar deve abrir o modal "Editar chancela" com o nome, a descrição e a imagem atual da chancela e o botão "Trocar a imagem". | Exemplo: Editar em Filial Bogotá mostra o nome, a descrição e a imagem dela. | Essencial | Obrigatório |
| RF632 | Ao trocar a imagem de uma chancela usada em fluxos, o modal deve mostrar "A imagem nova vale para o fluxo que usa a chancela a partir da próxima execução. Os documentos já gerados não mudam.", com "os <n> fluxos que usam" no plural (RN935). | Exemplo: em Jurídico Aurora, "os 3 fluxos que usam". | Importante | Obrigatório |
| RF633 | Ao mudar o nome de uma chancela usada em fluxos, o modal deve mostrar "A chancela por variável procura pelo nome. Ao renomear, atualize o valor nos itens.". | O aviso aparece ao editar o nome de Filial Bogotá. | Importante | Desejável |
| RF634 | Salvar deve mostrar o toast "Chancela criada." na chancela nova e "Chancela salva." na editada. | Exemplo: a chancela nova mostra "Chancela criada.". | Importante | Obrigatório |
| RF637 | Depois de salvar, a lista deve mostrar a chancela criada ou alterada. | Exemplo: a chancela nova aparece na lista com "Nenhum fluxo". | Importante | Obrigatório |

## Excluir (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF635 | Excluir deve abrir o modal "Excluir a chancela <nome>?" com "A chancela sai do cadastro e não pode ser recuperada.", Cancelar e Excluir; ao confirmar, mostra o toast "Chancela excluída.". | Exemplo: Diretoria financeira, sem fluxo, sai da lista. | Essencial | Obrigatório |
| RF636 | Se a chancela é usada em algum fluxo, o modal deve mostrar "Usada em <n> fluxos. Troque a chancela nesses fluxos antes de excluir." e o botão Excluir desligado (RN937). | Exemplo: Jurídico Aurora mostra "Usada em 3 fluxos." e não exclui. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P932 | Quem pode ver e editar o cadastro de chancelas? A proposta supõe quem administra o workspace, como em Gestão de Membros. | produto | O RF621 e quem vê a tela. |
