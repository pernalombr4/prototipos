# 4. Editar antes de aprovar

**Objetivo:** quem monta o fluxo permite que quem revisa corrija o documento no editor antes de decidir; o fluxo segue
com a versão corrigida.

**Depende de:** 3. A tarefa de revisão.

**Onde vale:** seção Execução do modal "Gerar documento", com o modo Manual; a linha do documento na seção "Ação" da
tarefa.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/

## A opção no nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF851 | Com o modo Manual, o formulário deve mostrar a opção "Permitir que quem revisa edite o documento antes de aprovar", desligada no nó novo, com a ajuda "Abre o documento no editor. O arquivo que segue no fluxo é a versão salva.". | O nó novo no modo Manual mostra a opção desligada. | Importante | Obrigatório |
| RF852 | Enquanto a origem não é "Modelo de documento da categoria" nem "Arquivo de um campo ou variável", a opção deve ficar desligada e mostrar "Disponível com modelo de texto ou arquivo DOCX.". | Exemplo: com a Tabela de itens, a opção não liga. | Importante | Obrigatório |

## A edição na tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF853 | Com a opção ligada, a linha do documento na tarefa deve mostrar o botão "Editar no editor", que abre o documento no editor de documentos do ENSPACE. | O botão aparece ao lado de Visualizar e Baixar e abre o editor. | Importante | Obrigatório |
| RF854 | Quando quem revisa salva no editor, a linha do documento na tarefa deve mostrar a versão salva. | Exemplo: a cláusula corrigida aparece ao clicar em Visualizar. | Importante | Obrigatório |
| RF855 | Quando quem revisa conclui a tarefa, o arquivo que segue no fluxo deve ser a última versão salva no editor. | A variável "Arquivo gerado" traz a cláusula corrigida. | Essencial | Obrigatório |
| RF856 | Depois da conclusão, a linha do documento não deve mostrar o botão "Editar no editor". | A tarefa concluída mostra só Visualizar e Baixar. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P851 | Com o Formato PDF, o editor abre o DOCX antes da conversão, e a conversão para PDF acontece ao concluir? | time técnico | O RF853 e o RF855. |
| P852 | Com a origem "Arquivo de um campo ou variável" e um arquivo PDF, a opção fica desligada? O PDF não se edita no editor de documentos. | produto | O RF852. |
