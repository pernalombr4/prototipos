# 7. Unir documentos

**Objetivo:** quem monta o fluxo junta ao PDF gerado os PDFs de um campo de anexos, num arquivo só.

**Depende de:** 1. O nó e o formulário; 2. Arquivo gerado.

**Onde vale:** seção "Juntar documentos" do modal "Gerar documento"; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## A seção Juntar documentos (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | A seção "Juntar documentos" deve ter a chave "Unir documentos em um PDF", desligada no nó novo. | O nó novo com o Formato PDF mostra a chave desligada. | Essencial | Obrigatório |
| RF502 | Enquanto o Formato não é PDF, o modal não deve mostrar a seção "Juntar documentos" (RN902). | Exemplo: com o Formato DOCX, a seção não aparece. | Essencial | Obrigatório |
| RF503 | Com a chave ligada, o formulário deve mostrar o campo "Documentos a juntar", que aceita a variável de um campo de anexos arrastada do painel Variáveis de Entrada. | Exemplo: a variável "Documentos anexos" do gatilho aparece no campo. | Essencial | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF504 | Quando o nó executa com a chave ligada, a execução deve juntar os PDFs do campo depois do documento gerado, na ordem em que estão no campo, num PDF só. | Exemplo: contrato de 2 páginas e a proposta de 1 página saem num PDF de 3 páginas, com a proposta no fim. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P501 | O arquivo do campo que não é PDF é convertido antes de juntar, ou fica de fora? | produto e time técnico | O RF504. |
| P502 | A união segue os limites do módulo novo de assinatura (de 2 a 20 arquivos e o limite de tamanho)? | time técnico | Uma linha de limite e o erro quando passa dele. |
| P503 | Com a chave ligada e o campo sem nenhum PDF na execução, o nó entrega só o documento gerado? | produto | O RF504. |
