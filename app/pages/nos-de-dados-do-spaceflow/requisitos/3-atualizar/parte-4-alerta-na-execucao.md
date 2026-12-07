# 4. Alerta na execução

**Objetivo:** quem acompanha o fluxo vê, na execução, que o Atualizar terminou sem gravar todas as referências do campo
de relação, quais ficaram de fora e quais entraram.

**Depende de:** 3. A lista no campo de relação.

**Onde vale:** a aba Execuções do fluxo; a tela da execução: a barra do topo, o canvas da aba Fluxo de Execução, o
painel do nó e a aba Logs.

**Protótipo:** https://pernalombr4.github.io/prototipos/nos-de-dados-do-spaceflow/ (andaime: "Abrir um nó..." › "8.
Execução com alerta (Encerramento)").

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN651 | O nó que deixa de gravar 1 ou mais referências do campo de relação termina com alerta, e o fluxo segue. | 2 de 3 referências não existem: o nó grava a 3ª, termina com alerta, e o e-mail seguinte sai. | Obrigatório |

## Na execução (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF651 | A linha da execução com alerta, na aba Execuções, deve mostrar o selo "<n> alerta" ou "<n> alertas" ao lado do status (RN651). | Exemplo: a execução do encerramento de PND-0142 mostra "Completo" e "1 alerta". | Essencial | Obrigatório |
| RF652 | A barra do topo da tela da execução deve mostrar o selo de alertas do RF651. | O selo "1 alerta" aparece ao lado do status. | Importante | Obrigatório |
| RF653 | No canvas da aba Fluxo de Execução, o nó com alerta deve aparecer em amarelo, com o ícone de triângulo. | O nó "Encerrar e tirar o acesso" fica amarelo; os outros nós executados ficam como hoje. | Essencial | Obrigatório |
| RF654 | O painel do nó com alerta deve abrir a seção ALERTAS com o título "<campo>: <a> de <b> referências não foram gravadas", as referências que não existem, as que entraram e o texto "O nó terminou e o fluxo seguiu.". | Exemplo: "Pendências relacionadas: 2 de 3 referências não foram gravadas", "PND-0199 e PND-0207 não existem em Pendências.", "Entrou na lista: PND-0155.". | Essencial | Obrigatório |
| RF655 | A aba Logs deve mostrar o evento "Nó Concluído com alerta", no nível Warning, com a mensagem do nó, do campo, da contagem e das referências. | Exemplo: "Nó "Encerrar e tirar o acesso": 2 de 3 referências não foram gravadas em Pendências relacionadas (PND-0199 e PND-0207 não encontradas).". | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P651 | O alerta é um status novo do nó ou uma marca no nó concluído? Hoje o nó tem os status pending, working, completed, deleted, error e canceled, e o log já tem o nível `warn`. | time técnico | Como a lista de execuções e o canvas leem o alerta. |
| P652 | Outros nós também passam a terminar com alerta, ou só o Atualizar com a referência que não existe? | produto | O alcance do RF651 ao RF655. |
