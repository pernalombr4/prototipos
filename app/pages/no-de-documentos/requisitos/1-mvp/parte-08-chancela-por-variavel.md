# 8. Carimbar arquivos: chancela de um membro por variável

**Objetivo:** o fluxo aplica a chancela da pessoa que uma variável identifica, como quem aprovou o documento.

**Depende de:** 5. Chancelas dos membros; 6. Carimbar arquivos: o nó e a chancela do workspace.

**Onde vale:** campo "Chancela" do modal do nó Carimbar arquivos; o painel de variáveis do Spaceflow; a execução do fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/no-de-documentos/, nó Carimbar arquivos, seção "Carimbo". O exemplo usa a variável "Concluído por" da Aprovação.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN261 | A variável identifica um membro pelo e-mail ou pelo número interno do usuário. | "Concluído por" traz o número interno, e "E-mail do Requisitante" traz o e-mail. | Obrigatório |
| RN262 | O nome de uma chancela não serve de identificação. | A variável com o texto "Filial Bogotá" não aplica a chancela Filial Bogotá. | Obrigatório |

## O campo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF261 | O campo "Chancela" deve aceitar 1 variável de texto ou de membro arrastada do painel "Variáveis de Entrada", no lugar da chancela escolhida. | Exemplo: soltar "Concluído por" troca Filial Bogotá pela variável. | Essencial | Obrigatório |
| RF262 | Se a variável é número, data, arquivo, item ou lista, o campo deve recusar a variável e mostrar "Este campo aceita somente variáveis de texto ou de membro.". | Exemplo: soltar "Valor mensal" mostra o aviso. | Importante | Obrigatório |
| RF263 | Abaixo do campo, a instrução deve dizer que variáveis servem e, com uma variável no campo, acrescentar "Se o membro não existir ou não tiver chancela, a execução para e informa o motivo.". | O texto muda quando a variável entra no campo. | Importante | Obrigatório |
| RF264 | O painel de variáveis deve listar, no Start, "E-mail de quem iniciou o fluxo". | A variável aparece no painel de cada nó depois do Start. | Importante | Obrigatório |

## A execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF265 | A execução deve achar o membro pela variável e aplicar a chancela cadastrada para o membro. | Exemplo: Camila Duarte conclui a aprovação, e o contrato sai com a chancela de Camila Duarte. | Essencial | Obrigatório |
| RF266 | Se a variável está vazia, o membro não existe no workspace ou o membro não tem chancela, a execução deve parar no nó e mostrar o motivo (RN905). | Exemplo: Otávio Prado aprova sem ter chancela, e a execução para com o nome dele no motivo. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P261 | Qual é o texto de cada motivo na execução: variável vazia, membro que não existe e membro sem chancela? O protótipo não mostra a tela da execução. | produto | O RF266. |
| P262 | O fluxo iniciado por webhook ou agendamento não tem a pessoa que o iniciou. "E-mail de quem iniciou o fluxo" fica fora do painel nesses gatilhos? | produto | O RF264. |
