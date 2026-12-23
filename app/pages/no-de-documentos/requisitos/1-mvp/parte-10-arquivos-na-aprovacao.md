# 10. Aprovação: arquivos no nó e na tarefa

**Objetivo:** quem aprova confere os arquivos na própria tarefa, antes de decidir.

**Depende de:** 9. Aprovação: ajustes de tela.

**Onde vale:** seção "Definição da Tarefa" do modal do nó Aprovação; a tarefa que o nó cria; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Aprovação e, na barra da base, "Tarefa de quem aprova".

## O campo no nó (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | O modal do nó Aprovação deve ter o campo opcional "Arquivos", logo depois de "Conteúdo da Tarefa". | O nó salva com o campo vazio. | Essencial | Obrigatório |
| RF302 | O campo deve aceitar arquivos enviados do computador e variáveis de arquivo arrastadas do painel "Variáveis de Entrada", até 10 entradas somadas. | Exemplo: "PDF gerado" e um arquivo do computador na mesma lista. | Essencial | Obrigatório |
| RF303 | A lista deve mostrar 1 linha por entrada: o arquivo com visualizar, baixar e remover; a variável com o nome, o nó, o valor de exemplo e remover. | Exemplo: a linha de "PDF gerado" só tem o botão de remover. | Importante | Obrigatório |
| RF304 | Se a variável não é de arquivo, o campo deve recusar a variável e mostrar "Este campo aceita somente variáveis de arquivo.". | Exemplo: soltar "Cliente" mostra o aviso. | Importante | Obrigatório |
| RF305 | O card do nó deve dizer quantos arquivos a tarefa leva. | Exemplo: "Tarefa com 1 arquivo para conferir.". | Desejável | Desejável |

## Os arquivos na tarefa (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF306 | A tarefa deve mostrar o campo "Arquivos" em "Detalhes da tarefa", logo abaixo da Descrição, com 1 linha por arquivo. | Exemplo: "Contrato CT-0142 Aurora Logística.pdf" aparece abaixo da descrição. | Essencial | Obrigatório |
| RF307 | Se a tarefa não tem arquivo, o campo não deve aparecer. | A tarefa sem arquivo vai da Descrição para o Responsável. | Importante | Obrigatório |
| RF308 | Cada linha deve ter visualizar, que abre o arquivo sem sair da tarefa, e baixar. | Exemplo: visualizar abre o PDF por cima da tarefa. | Essencial | Obrigatório |
| RF309 | Com a tarefa concluída, os arquivos devem continuar na tarefa, com visualizar e baixar. | Exemplo: a tarefa aprovada mostra o contrato. | Importante | Obrigatório |
| RF310 | Quando a variável traz mais de 1 arquivo, a tarefa deve mostrar 1 linha por arquivo. | Exemplo: um campo de anexos com 3 arquivos mostra 3 linhas. | Essencial | Obrigatório |

## O aviso na Ação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF311 | O aviso acima da decisão deve citar os arquivos: "Confira a descrição da tarefa e o arquivo", com 1, e "Confira a descrição da tarefa e os arquivos", com 2 ou mais. | Exemplo: com 2 arquivos, o título usa o plural. | Importante | Obrigatório |

## Dados de Saída (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF312 | O painel "Dados de Saída" da Aprovação deve listar a variável "Arquivos", com os arquivos da tarefa. | Exemplo: o nó Carimbar arquivos recebe "Arquivos" da Aprovação. | Essencial | Obrigatório |
| RF313 | A variável "Arquivos" deve seguir pelas saídas Aprovado e Rejeitado. | Exemplo: o E-mail da saída Rejeitado anexa o contrato. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P301 | A tarefa externa, aberta por quem não é membro, mostra os arquivos? O protótipo só mostra a tarefa do membro. | produto | O RF306 na tarefa externa. |
| P302 | Se a variável chega sem arquivo na execução, a tarefa nasce sem o arquivo ou a execução para? | produto | O RF310. |
| P303 | Quais formatos o campo aceita? O protótipo não limita. | produto | O RF302. |
