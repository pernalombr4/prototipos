# 6. Arquivo que já existe

**Objetivo:** quem monta o fluxo usa um arquivo que já está num campo do item ou veio de um nó anterior e recebe o
arquivo em PDF.

**Depende de:** 1. O nó e o formulário; 2. Arquivo gerado.

**Onde vale:** seção "De onde vem o documento" do modal "Gerar documento", com o Formato PDF e a Origem "Arquivo de um
campo ou variável"; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## O arquivo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | Com a Origem "Arquivo de um campo ou variável", o formulário deve mostrar o campo Arquivo, que aceita a variável arrastada do painel Variáveis de Entrada ou a chave digitada, com a instrução "Aceita PDF, DOCX, DOC, ODT ou RTF. O que não é PDF é convertido antes da chancela.". | Exemplo: a variável do campo de anexos do gatilho arrastada aparece no campo. | Essencial | Obrigatório |
| RF402 | Se o campo Arquivo está vazio, "Salvar e fechar" deve mostrar "Informe o arquivo." e não salvar. | O modal continua aberto com a mensagem. | Essencial | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF403 | Quando o nó executa e o arquivo é PDF, a execução deve entregar o PDF como está. | O PDF de saída tem as mesmas páginas do arquivo de origem. | Essencial | Obrigatório |
| RF404 | Quando o nó executa e o arquivo é DOCX, DOC, ODT ou RTF, a execução deve converter o arquivo em PDF. | Exemplo: um DOCX de 3 páginas sai como PDF de 3 páginas. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P401 | Se o arquivo não é PDF, DOCX, DOC, ODT nem RTF, ou se a variável chega vazia, a execução para com erro e diz o motivo? | produto | Uma linha de erro na geração. |
| P402 | Quando a variável traz mais de 1 arquivo (um campo de anexos com 3 arquivos), o nó usa o 1º, junta todos ou para com erro? | produto | O RF403 e o RF404. |
