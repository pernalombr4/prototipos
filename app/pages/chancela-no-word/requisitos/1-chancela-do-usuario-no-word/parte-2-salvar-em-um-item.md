# 2. Salvar em um item

**Objetivo:** a pessoa envia uma cópia do documento aberto, em DOCX, para um campo de anexos de um item do workspace, com ou sem a chancela inserida antes.

**Depende de:** 1. Chancelar no documento do Word.

**Onde vale:** o botão "Salvar em um item" da barra do documento, no pé do painel; a camada "Salvar em um item"; a seção "Depois de chancelar" da camada "Chancelar documento".

**Protótipo:** https://pernalombr4.github.io/prototipos/chancela-no-word/, botão "Salvar em um item" no pé do painel e a chave "Salvar em um item" em "Chancelar".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN101 | O arquivo salvo no item é uma cópia do documento aberto naquela hora. O documento aberto não muda. | Editar o documento depois de salvar não muda o arquivo do item. | Obrigatório |
| RN102 | O arquivo só pode ser salvo num campo de anexos do item escolhido. | O campo "Contrato chancelado" do CTR-0201 recebe o arquivo; um campo de texto não aparece na lista. | Obrigatório |

## A camada Salvar em um item (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | A barra do documento deve mostrar o botão "Salvar em um item" ao lado de "Chancelar". | O botão aparece em todas as abas. | Essencial | Obrigatório |
| RF102 | O clique em "Salvar em um item" deve abrir a camada "Salvar em um item" por cima das abas, com o botão "Voltar", a descrição "Uma cópia do documento vai para um item do workspace. O documento aberto não muda." e o nome e as páginas do documento (RN101). | "Voltar" fecha a camada e mostra a aba que estava aberta. | Essencial | Obrigatório |
| RF103 | A seção "Onde salvar" deve mostrar o campo "Item", obrigatório, com a busca "Buscar por referência ou nome..." e a ajuda "O item que recebe o arquivo. O documento aberto já indica o item de onde ele veio.". | Exemplo: "CTR-02" mostra os itens com essa referência. | Essencial | Obrigatório |
| RF104 | Se a busca do campo "Item" não acha item, a lista deve mostrar "Nenhum item encontrado.". | Exemplo: "XYZ-9999" mostra a mensagem. | Importante | Obrigatório |
| RF105 | O campo "Campo do item", obrigatório, deve listar os campos de anexos do item escolhido (RN102), com a ajuda "O campo de anexos do item que recebe o arquivo.". Sem item escolhido, o campo fica desligado, com "Escolha o item primeiro.". | Exemplo: escolher um contrato lista os campos de anexos da categoria Contratos. | Essencial | Obrigatório |
| RF106 | A seção "Arquivo" deve mostrar o campo "Nome do arquivo", obrigatório, com o nome do documento aberto, a extensão ".docx" fixa ao lado e a ajuda "O nome do arquivo no item. A extensão entra sozinha.". | Exemplo: o documento "Contrato de prestação de serviços" preenche o nome. | Essencial | Obrigatório |
| RF107 | O botão "Salvar em um item" da camada deve enviar a cópia do documento em DOCX para o campo escolhido do item escolhido, com o nome informado (RN101). | Exemplo: `Contrato de prestação de serviços.docx` aparece no campo "Contrato chancelado" do CTR-0201. | Essencial | Obrigatório |
| RF108 | Enquanto o arquivo é salvo, o botão deve mostrar o carregamento com "Salvando no item...", e os campos ficam desligados. | Os campos não mudam durante o envio. | Importante | Obrigatório |
| RF109 | Depois de salvar, a camada deve mostrar o título "Documento salvo", "<arquivo> foi salvo em <referência>, no campo <campo>.", a hora, o arquivo com a referência e o campo, e os botões "Ver o item no ENSPACE" e "Voltar ao documento". | Exemplo: "Contrato de prestação de serviços.docx foi salvo em CTR-0201, no campo Contrato chancelado.". | Essencial | Obrigatório |
| RF110 | "Ver o item no ENSPACE" deve abrir o item no ENSPACE. | O item abre no navegador. | Importante | Obrigatório |

## Salvar depois de chancelar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF111 | A camada "Chancelar documento" deve mostrar, abaixo da chancela, a seção "Depois de chancelar" com a chave "Salvar em um item", desligada ao abrir a camada, e a descrição "Envia o arquivo chancelado para um campo de um item do workspace.". | A chave aparece desligada. | Essencial | Obrigatório |
| RF112 | Com a chave desligada, a seção deve mostrar "A chancela fica só no documento aberto.". | O texto aparece abaixo da chave. | Importante | Desejável |
| RF113 | Com a chave ligada, a seção deve mostrar os campos "Item", "Campo do item" e "Nome do arquivo", os mesmos da camada "Salvar em um item", e o texto "O item recebe uma cópia do documento em DOCX, já com a chancela.". | Os 3 campos aparecem abaixo da chave. | Essencial | Obrigatório |
| RF114 | Com a chave ligada, o botão deve ser "Inserir chancela e salvar em um item", que insere a chancela no documento aberto e envia ao item a cópia em DOCX já com a chancela. | Exemplo: o CTR-0201 recebe o DOCX com a chancela no rodapé de cada página, e o documento aberto também fica com ela. | Essencial | Obrigatório |
| RF115 | Depois de inserir e salvar, o resultado deve mostrar o texto da chancela inserida, "<arquivo> foi salvo em <referência>, no campo <campo>.", o arquivo e o botão "Ver o item no ENSPACE". | Exemplo: "3 páginas com a sua chancela no canto inferior direito, no rodapé do Word." e "Contrato de prestação de serviços.docx foi salvo em CTR-0201, no campo Contrato chancelado.". | Essencial | Obrigatório |

## Erros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF116 | Se falta o item, o campo do item ou o nome do arquivo, o botão não deve salvar, cada campo vazio mostra o erro ("Escolha o item.", "Escolha o campo do item." ou "Informe o nome do arquivo.") e, acima do botão, "Corrija os campos marcados para continuar.". | Com o nome apagado, o clique mostra "Informe o nome do arquivo." e não salva. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | Quando o campo de anexos já tem arquivo, o arquivo salvo se soma aos que estão lá ou substitui? A mesma pergunta está aberta no nó "Gerar documento" do Spaceflow, e o plugin segue a mesma resposta. | produto | O RF107 e o resultado. |
| P102 | O campo "Item" lista só os itens que a pessoa pode editar? | produto | O RF103 e a busca. |
| S101 | Suposição: o documento aberto no Word guarda o item de onde veio (o documento gerado ou aberto pelo ENSPACE), e o campo "Item" já vem com esse item escolhido. Documento sem item de origem abre o campo vazio. | time técnico | O RF103 e a ajuda do campo. |
