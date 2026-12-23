# 7. Formato XLS

**Objetivo:** quem envia a planilha a um sistema antigo gera o arquivo do Excel 97 a 2003.

**Depende de:** 1. O nó com o relatório da categoria.

**Onde vale:** campo "Formato do arquivo" do modal do nó Gerar planilha; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Gerar planilha, seção "Arquivo gerado".

## O formato (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF741 | O campo "Formato do arquivo" deve oferecer XLS, entre XLSX e CSV, com a ajuda "O formato do Excel 97 a 2003. Use quando o sistema que recebe o arquivo não abre XLSX.". | A lista mostra as 3 opções. | Importante | Desejável |
| RF742 | Com XLS, a execução deve gerar um arquivo do Excel 97 a 2003, com o conteúdo igual ao do XLSX e a extensão ".xls". | O arquivo abre no Excel sem aviso de formato. | Importante | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P741 | O XLS é necessário para o cliente? A extração de relatório de hoje não gera esse formato, e é desenvolvimento novo. | produto | A relevância desta parte. |
