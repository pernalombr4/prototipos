# 3. PDF em Salvar em um item

**Objetivo:** em "Salvar em um item", a pessoa escolhe o formato do arquivo, PDF ou DOCX, e no PDF pode ligar a chancela.

**Depende de:** 2. Cópia em PDF.

**Onde vale:** a camada "Salvar em um item" do painel do ENSPACE no Word.

**Protótipo:** https://pernalombr4.github.io/prototipos/chancela-no-word/, botão "Salvar em um item", formato PDF e DOCX.

## O formato e a chancela (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF701 | O botão "Salvar em um item" da barra do documento deve ter o "?" com "Salva uma cópia do documento num item do workspace, em PDF ou DOCX, com ou sem chancela.". | O "?" mostra o texto. | Desejável | Desejável |
| RF702 | A seção "Arquivo" da camada "Salvar em um item" deve mostrar, antes do nome, o campo "Formato do arquivo", com o "?" "O tipo de arquivo salvo no item. A chancela só existe em PDF.", e as opções "PDF", marcada ao abrir a camada, com a ajuda "Converte uma cópia do documento para PDF. É o único formato que recebe chancela.", e "DOCX (Word)", com a ajuda "Documento editável. Não recebe chancela.". | As 2 opções aparecem, cada uma com o "?"; a extensão ao lado do nome acompanha o formato. | Essencial | Obrigatório |
| RF703 | Com o formato PDF, a camada deve mostrar a seção Chancela com a chave "Aplicar chancela", desligada ao abrir a camada, e a descrição "Insere a sua chancela ou uma chancela do workspace no PDF.". | A chave aparece desligada. | Essencial | Obrigatório |
| RF704 | Com a chave "Aplicar chancela" ligada, a seção deve mostrar os campos da chancela da camada "Chancelar documento" numa cópia em PDF: "Tipo de chancela", a chancela, "Páginas", "Posição da chancela" e, na chancela do workspace, "Tamanho da chancela". | Os campos aparecem recuados abaixo da chave. | Essencial | Obrigatório |
| RF705 | Com o formato DOCX, a seção Chancela deve mostrar só o aviso "A chancela só se aplica em PDF. Escolha PDF no formato para inserir a chancela." (RN953). | Exemplo: escolher DOCX esconde a chave e mostra o aviso. | Essencial | Obrigatório |
| RF706 | O botão da camada deve ser "Chancelar e salvar em um item" com a chancela ligada e "Salvar em um item" com a chancela desligada ou com DOCX. | Exemplo: desligar a chancela troca o botão para "Salvar em um item". | Essencial | Obrigatório |
| RF707 | Com o formato PDF sem chancela, o carregamento deve mostrar "Convertendo para PDF e salvando no item...", e o resultado, o título "Documento salvo". | Exemplo: o PDF sem chancela aparece no campo do item. | Essencial | Obrigatório |

## Erros (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF708 | Se a chancela deixou de existir ou a imagem não pode ser lida, a camada deve mostrar "A chancela não foi aplicada." com o motivo, "O PDF não foi salvo no item." e o botão "Tentar de novo" (RN954). | Exemplo: "A chancela Filial Bogotá não existe mais em Configurações › Chancelas. O PDF não foi salvo no item.". | Essencial | Obrigatório |
