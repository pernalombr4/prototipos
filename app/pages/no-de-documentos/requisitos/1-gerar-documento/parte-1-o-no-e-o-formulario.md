# 1. O nó e o formulário

**Objetivo:** quem monta o fluxo adiciona o nó "Gerar documento", escolhe o formato e a origem do arquivo e salva o nó
com o formulário conferido.

**Onde vale:** Configurações › Estrutura › Spaceflow › um fluxo › Adicionar Nó › grupo Documentação; o modal "Gerar
documento"; o card do nó no canvas.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## O nó na paleta e o nó novo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | A paleta "Nós Disponíveis" deve mostrar, no grupo Documentação, o nó "Gerar documento", sem o selo "Em Breve", com a descrição "Gera PDF, DOCX ou XLSX a partir de um modelo, com revisão e chancela.". | O grupo Documentação mostra "Gerar documento" sem "Em Breve". | Essencial | Obrigatório |
| RF002 | Quando quem monta o fluxo clica no nó da paleta ou o arrasta para o canvas, o editor deve adicionar o nó ao canvas e abrir o modal "Gerar documento". | Exemplo: arrastar "Gerar documento" para o canvas cria o card do nó e abre o modal. | Essencial | Obrigatório |
| RF003 | O nó recém-adicionado deve abrir com Nome do Nó, Formato, Origem e Nome do arquivo em branco. | O modal do nó novo não tem nenhum desses 4 campos preenchido. | Essencial | Obrigatório |
| RF004 | O modal deve mostrar as seções na ordem da configuração: Geral, Documento, Arquivo gerado e, com o Formato PDF, Juntar documentos. | As 4 seções aparecem nessa ordem. | Importante | Obrigatório |

## Formato e origem (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF005 | O campo Formato deve oferecer PDF, DOCX (Word) e XLSX (Excel), com a instrução "Chancela e união de documentos só existem em PDF.". | A lista do Formato tem as 3 opções. | Essencial | Obrigatório |
| RF006 | Enquanto o Formato está vazio, o campo Origem deve ficar desligado, com a instrução "Escolha o formato primeiro.". | Exemplo: nó novo; a Origem não abre. | Essencial | Obrigatório |
| RF007 | Quando o Formato é escolhido, o campo Origem deve listar só as origens que o formato aceita (RN901). | Exemplo: DOCX lista "Modelo de documento da categoria" e "Tabela de itens da categoria". | Essencial | Obrigatório |
| RF008 | Quando o Formato escolhido aceita só 1 origem, o formulário deve marcar essa origem sozinho. | Exemplo: escolher XLSX marca "Tabela de itens da categoria". | Importante | Obrigatório |
| RF009 | Quando o Formato muda e a origem marcada deixa de ser aceita, o formulário deve limpar a Origem. | Exemplo: Formato PDF com "Arquivo de um campo ou variável"; trocar para DOCX deixa a Origem vazia. | Essencial | Obrigatório |
| RF010 | A instrução do campo Origem deve dizer as origens que o formato escolhido aceita. | Exemplo: com XLSX, a instrução é "XLSX sai de uma tabela de itens. O modelo da categoria é de texto e não gera planilha.". | Desejável | Desejável |

## Ajuda dos campos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF011 | Cada campo que tem ajuda no protótipo deve mostrar o "?" ao lado do rótulo, com o texto da ajuda, no mesmo desenho do "?" de "Nome do Nó". | Exemplo: o "?" do Formato mostra "O tipo de arquivo que o nó gera. Ele define de onde o documento pode vir.". | Importante | Obrigatório |
| RF012 | Cada opção de lista que tem ajuda no protótipo deve mostrar o "?" ao lado da opção, com o texto da ajuda. | Exemplo: a opção PDF do Formato mostra "Converte o documento para PDF. É o único formato que recebe chancela.". | Importante | Desejável |

## Salvar o nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF013 | Quando quem monta o fluxo clica em "Salvar e fechar" com campo obrigatório vazio, o modal deve marcar cada campo com a mensagem de erro dele, rolar até o 1º erro e não salvar. | Exemplo: Formato vazio mostra "Selecione o formato.", e o modal continua aberto. | Essencial | Obrigatório |
| RF014 | O modal deve exigir o Formato, a Origem, o campo próprio da origem escolhida e o Nome do arquivo. | Exemplo: Origem "Modelo de documento da categoria" sem modelo mostra "Selecione um modelo.". | Essencial | Obrigatório |
| RF015 | Quando o formulário não tem erro, "Salvar e fechar" deve gravar a configuração do nó e fechar o modal. | Reabrir o nó mostra os valores salvos. | Essencial | Obrigatório |

## O card no canvas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF016 | O card do nó no canvas deve mostrar o resumo da configuração: a origem, o modelo quando há e o formato. | Exemplo: "Contrato de prestação de serviços em PDF."; "Tabela de Contratos em XLSX, 4 colunas."; "Arquivo do item em PDF.". | Importante | Desejável |
| RF017 | Enquanto a configuração do nó tem campo obrigatório vazio, o card deve mostrar "Escolha o formato e a origem do documento." no lugar do resumo. | Exemplo: nó novo salvo sem formato mostra esse texto no card. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | A descrição do nó na paleta cita revisão e chancela, que chegam em outros épicos. Se este épico for ao ar antes deles, a descrição muda até lá? | produto | O texto do RF001. |
