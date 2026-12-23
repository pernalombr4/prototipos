# 2. Editar o DOCX antes de aprovar

**Objetivo:** quem aprova corrige o documento na própria tarefa, e a versão corrigida segue no fluxo.

**Onde vale:** seção "Definição da Tarefa" do modal do nó Aprovação; o campo Arquivos da tarefa de aprovação; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, "Ver a proposta completa", nó Aprovação e, na barra da base, "Tarefa de quem aprova".

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN421 | Só um arquivo DOCX pode ser editado na tarefa. PDF, planilha e imagem abrem só para leitura. | Em uma tarefa com 1 DOCX e 1 PDF, só o DOCX tem Editar. | Obrigatório |

## A opção no nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF421 | Com ao menos 1 arquivo no campo Arquivos, o modal do nó Aprovação deve mostrar a opção "Permitir editar os arquivos antes de aprovar", desligada no nó novo. | Sem arquivo, a opção não aparece. | Importante | Obrigatório |

## A edição na tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF422 | Com a opção ligada, a linha de cada DOCX deve ter o botão "Editar", que abre o documento em um editor sem sair da tarefa (RN421). | Exemplo: "Proposta Aurora Logística.docx" abre no editor. | Essencial | Obrigatório |
| RF423 | Abaixo da lista de arquivos, a tarefa deve mostrar "Os arquivos DOCX podem ser editados antes da decisão. A versão editada é a que segue no fluxo.", só quando há arquivo que pode ser editado. | Com só PDF na tarefa, o texto não aparece. | Importante | Obrigatório |
| RF424 | O editor deve ter "Salvar versão", que grava o documento e fecha o editor, e Cancelar, que descarta a edição. | Ao visualizar, o arquivo mostra a correção salva. | Essencial | Obrigatório |
| RF425 | A linha do arquivo editado deve mostrar quem editou e quando. | Exemplo: "Editado por Camila Duarte em 23/12/2026 14:05". | Importante | Obrigatório |
| RF426 | Com a tarefa concluída, o botão Editar deve sair da linha do arquivo. | A tarefa aprovada só tem visualizar e baixar. | Essencial | Obrigatório |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF427 | Quando a tarefa é concluída, a variável "Arquivos" da Aprovação deve trazer a última versão salva de cada arquivo. | Exemplo: o nó Carimbar arquivos carimba o texto corrigido. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P421 | O editor é o editor de documentos que o produto já tem? O protótipo mostra um editor simplificado. | time técnico | O RF422. |
| P422 | O DOCX original, anterior à edição, fica guardado e pode ser consultado? | produto | O RF424. |
