# 15. Modelo no nó: mostrar apenas se

**Objetivo:** quem monta o fluxo define quando um trecho aparece no documento, sem escrever código.

**Depende de:** 14. Modelo no nó: o texto com variáveis.

**Onde vale:** campo "Texto do documento" do nó Gerar PDF, botão "Blocos lógicos"; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Gerar PDF, com "Modelo montado neste nó". Em "Ver a proposta completa", o nó Gerar DOCX mostra um texto pronto com o bloco.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN531 | A tabela a seguir define as condições de cada tipo de variável. Política: Única. | Vigência em meses, que é número, aceita "maior que". | Obrigatório |

| Linha | Tipo de variável | Condições |
|---|---|---|
| 1 | Número e data | igual a, diferente de, maior que, maior ou igual a, menor que, menor ou igual a, está preenchido, está vazio |
| 2 | Texto e os demais tipos | igual a, diferente de, está preenchido, está vazio |

## O bloco (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF531 | O editor deve ter o botão "Blocos lógicos", com a opção "Mostrar apenas se", que insere o bloco no ponto do cursor. | O bloco aparece com o cursor no 1º campo. | Essencial | Obrigatório |
| RF532 | Com um texto selecionado, o bloco deve entrar em volta do texto. | Exemplo: selecionar um parágrafo e inserir o bloco põe o parágrafo dentro dele. | Importante | Desejável |
| RF533 | O bloco deve ter o campo a verificar, a condição (RN531), o valor esperado e a área do texto exibido. | Exemplo: "Vigência em meses", "maior que", "12". | Essencial | Obrigatório |
| RF534 | O campo a verificar deve aceitar 1 variável arrastada, e o valor esperado, texto ou variável. | Exemplo: comparar Valor mensal com um número digitado. | Essencial | Obrigatório |
| RF535 | Com "está preenchido" ou "está vazio", o valor esperado deve sair do bloco. | O bloco fica com 2 campos. | Importante | Obrigatório |
| RF536 | "Adicionar condição" deve acrescentar 1 condição e, a partir da 2ª, mostrar a escolha entre "Todas as condições forem atendidas" e "Ao menos 1 condição for atendida". | Exemplo: 2 condições mostram o campo "Exibir o trecho quando". | Importante | Obrigatório |
| RF537 | "Adicionar texto para quando a condição não é atendida" deve abrir no bloco uma 2ª área de texto, que pode ser removida. | Exemplo: "O valor é fixo durante toda a vigência.". | Importante | Obrigatório |
| RF538 | Se um bloco tem campo vazio, "Salvar e fechar" deve marcar o campo, mostrar "Preencha os campos obrigatórios dos blocos lógicos." e manter o modal aberto. | Exemplo: bloco sem valor esperado. | Essencial | Obrigatório |

## A geração (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF539 | O documento deve trazer o trecho, quando a condição é atendida, ou o texto alternativo, quando não é. Bloco sem texto alternativo não deixa linha no documento. | Exemplo: vigência de 24 meses traz o reajuste pelo IPCA; de 12 meses, o valor fixo. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P531 | A geração de documentos aceita "está preenchido" e "está vazio"? As 2 não estão na documentação dos Templates de Documentos. | time técnico | A RN531. |
