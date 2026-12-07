# 1. Regras de pontuação do workspace

**Objetivo:** quem tem a permissão Configurar das Tarefas Rápidas define como toda tarefa rápida nova é pontuada, numa lista de regras, sem escrever fórmula.

**Onde vale:** Tarefas › Rápidas, botão "Regras" da barra, painel "Regras das Tarefas Rápidas", aba Pontuação.

**Protótipo:** https://pernalombr4.github.io/prototipos/regras-de-tarefas/. "Ir para › Abrir as regras de pontuação" abre a aba; a regra 9 da lista mostra o campo removido.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN501 | Só quem tem a permissão Configurar das Tarefas Rápidas pode alterar as regras de pontuação. O Proprietário do workspace tem a permissão, sem depender de papel, e o Visualizador não pode recebê-la. | O membro sem a permissão abre a aba e vê as regras sem poder alterar. | Obrigatório |
| RN502 | O máximo, quando informado com o mínimo, precisa ser igual ou maior que o mínimo. | Mínimo 5 e máximo 3: as regras não se salvam. | Obrigatório |

A tabela a seguir define as condições de cada tipo de campo. Política: Única.

| Linha | Tipo de campo | Condições |
|---|---|---|
| 1 | Opção (Prioridade, Tier, Tipo validado) | é igual a, é diferente de, é um destes, está vazio, está preenchido |
| 2 | Membro (Responsável) | é igual a, é diferente de, é um destes, está vazio, está preenchido |
| 3 | Número (Horas estimadas) | é igual a, é diferente de, é maior que, é menor que, está vazio, está preenchido |
| 4 | Data (Vencimento) | está vazio, está preenchido |

## A aba Pontuação (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF501 | O botão "Regras" da barra das Tarefas Rápidas deve abrir o painel "Regras das Tarefas Rápidas" na aba Pontuação. | Clicar em "Regras": o painel abre na aba Pontuação. | Essencial | Obrigatório |
| RF502 | Com a aba Bloqueio por tarefas no mesmo painel, a aba Pontuação deve vir primeiro. | O painel com as 2 abas: Pontuação, depois Bloqueio por tarefas. | Desejável | Desejável |
| RF503 | O "?" ao lado do nome da aba deve abrir, no hover, o texto que explica a aba. | Hover no "?": "Os pontos de cada tarefa rápida nova, calculados pelos campos da tarefa e do item ligado." e os 3 itens. | Desejável | Desejável |
| RF504 | O topo da aba deve mostrar o aviso "As regras sobre o item ligado só pontuam a tarefa que tem item. A tarefa criada direto no quadro recebe os pontos base e os das regras sobre a tarefa.". | Abrir a aba: o aviso azul no topo. | Importante | Obrigatório |

## Pontos base e limites (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF511 | A seção "Pontos base e limites" deve ficar no topo da aba, com Pontos base, Mínimo e Máximo lado a lado. | Abrir a aba: os 3 campos numa linha, antes da lista de regras. | Essencial | Obrigatório |
| RF512 | Pontos base deve aceitar número inteiro a partir de 0. | O botão "−" para em 0. | Essencial | Obrigatório |
| RF513 | Mínimo e Máximo devem aceitar número inteiro a partir de 0 ou ficar vazios, com o texto "Sem limite". | Apagar o Mínimo: o campo mostra "Sem limite". | Importante | Obrigatório |
| RF514 | Se o máximo é menor que o mínimo (RN502), o campo Máximo deve mostrar o erro "O máximo precisa ser igual ou maior que o mínimo.". | Mínimo 5 e Máximo 3: o erro sob Máximo. | Essencial | Obrigatório |
| RF515 | Enquanto o máximo é menor que o mínimo (RN502), "Salvar regras" deve ficar desabilitado. | Mínimo 5 e Máximo 3: "Salvar regras" desabilitado. | Essencial | Obrigatório |

## Lista de regras (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF521 | A seção "Regras" deve mostrar uma linha por regra, com Campo, Condição, Valor, Peso e o botão de remover, e o número de regras no título. | Título "Regras (9)" e 9 linhas. | Essencial | Obrigatório |
| RF522 | O Campo deve ser escolhido num seletor em camadas, com os campos da tarefa em "Tarefa" e os do item ligado em "Item ligado", navegando pela relação. | "Item ligado › Chamados › Cliente › Tier" chega ao Tier do cliente do chamado. | Essencial | Obrigatório |
| RF523 | O campo escolhido deve aparecer com o caminho ("Chamados › Cliente › Tier", "Tarefa › Prioridade"). | Linha 1: "Chamados › Cliente › Tier". | Importante | Obrigatório |
| RF524 | A Condição deve oferecer as condições do tipo do campo, conforme a tabela de condições por tipo de campo. | Campo Tier: sem "é maior que". Campo Horas estimadas: com "é maior que". | Essencial | Obrigatório |
| RF525 | Para campo de opção ou de membro, o Valor deve ser escolhido entre os rótulos do campo, sem digitar. | Tier: o Valor lista Cliente comum, VIP 1, VIP 2 e VIP 3. | Essencial | Obrigatório |
| RF526 | Com a condição "é um destes", o Valor deve aceitar 1 ou mais opções do campo. | Prioridade validada "é um destes" Urgente e Crítica. | Importante | Obrigatório |
| RF527 | Com "está vazio" ou "está preenchido", o Valor deve mostrar "Sem valor", sem campo. | Condição "está vazio": "Sem valor". | Importante | Obrigatório |
| RF528 | Para campo de número, o Valor deve aceitar um número digitado. | Horas estimadas "é maior que" 8. | Importante | Obrigatório |
| RF529 | O Peso deve aceitar número inteiro positivo ou negativo e mostrar o sinal ("+3", "-2"). | Chamado interno com peso -2: "-2" em vermelho. | Essencial | Obrigatório |
| RF530 | Trocar o Campo de uma regra deve limpar o Valor e manter a Condição só se o tipo novo a oferecer. | Trocar Tier por Horas estimadas: Valor vazio. | Importante | Desejável |
| RF531 | "Adicionar regra" deve pôr uma linha nova no fim da lista, com a condição "é igual a" e peso +1. | Clicar: a linha 10, sem campo e com +1. | Essencial | Obrigatório |
| RF532 | O botão de lixeira deve remover a regra da lista. | Remover a regra 9: "Regras (8)". | Essencial | Obrigatório |
| RF533 | Sem regras, a lista deve mostrar o estado vazio "Nenhuma regra", com os pontos base no texto. | Remover todas: "Toda tarefa nova recebe 1 ponto base. Adicione uma regra para somar ou subtrair pontos pelo valor de um campo." | Importante | Obrigatório |

## Regra inválida (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF541 | A regra cujo campo foi removido da categoria deve aparecer com o campo riscado, em vermelho, e o aviso "O campo <caminho> foi removido da categoria. A regra fica fora da conta até receber outro campo ou ser removida." (RN957). | Regra 9: "Chamados › Canal" riscado e o aviso. | Essencial | Obrigatório |
| RF542 | A regra sem campo, condição ou valor deve mostrar o aviso "Regra incompleta. Ela fica fora da conta até ter campo, condição e valor." (RN957). | Linha nova sem campo: o aviso abaixo dela. | Importante | Obrigatório |

## Salvar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF551 | As alterações da aba devem valer só depois de "Salvar regras" e da confirmação. | Mudar um peso e fechar o painel sem salvar: o peso salvo continua. | Essencial | Obrigatório |
| RF555 | Sem alteração na aba, "Salvar regras" e "Cancelar" devem ficar desabilitados. | Abrir a aba sem mexer: os 2 botões desabilitados. | Essencial | Obrigatório |
| RF552 | "Cancelar" deve descartar o rascunho e voltar às regras salvas. | Mudar o peso e Cancelar: o peso volta. | Importante | Obrigatório |
| RF553 | "Salvar regras" deve abrir a confirmação "Salvar as regras de pontuação?", com o texto "As tarefas criadas a partir de agora usam as novas regras. Os pontos das tarefas que já existem não mudam." (RN959). | Salvar regras: a confirmação; Confirmar grava e mostra o toast. | Essencial | Obrigatório |
| RF554 | O pé da aba deve mostrar "As regras valem para as tarefas criadas depois de salvar.". | O texto à esquerda dos botões. | Importante | Desejável |

## Sem a permissão Configurar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF561 | Para quem não tem a permissão Configurar das Tarefas Rápidas (RN501), a aba deve mostrar o aviso "Somente quem tem a permissão Configurar das Tarefas Rápidas altera as regras.", os campos e a lixeira desabilitados, sem "Adicionar regra" e sem o pé com "Salvar regras". | "Papel › Membro": o aviso com cadeado e a lista só para leitura. | Essencial | Obrigatório |

## Permissão Configurar das Tarefas Rápidas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF571 | Na tela de permissões do papel, Tarefas Rápidas deve ganhar a ação "Configurar", ao lado de Criar, Ver, Editar e Excluir. | Abrir um papel: Tarefas Rápidas com as 5 ações. | Essencial | Obrigatório |
| RF572 | A ação "Configurar" deve liberar a aba Pontuação do painel "Regras das Tarefas Rápidas", o totalizador do quadro (o botão "Totalizador" da barra e a engrenagem do pé da coluna) e a aba Bloqueio por tarefas do mesmo painel. A entrega que chegar primeiro cria a ação. | Papel com "Configurar": a barra mostra "Totalizador" e "Regras", e a aba Pontuação permite alterar. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI501 | As regras de pontuação do workspace | Devem ser guardadas por workspace: pontos base, mínimo, máximo e as regras com campo, condição, valor e peso. O campo da regra guarda o caminho pela relação, e a regra com campo removido continua guardada, com o caminho antigo. | Obrigatório |
| RI502 | A gravação das regras de pontuação e da configuração do totalizador | Deve conferir a permissão Configurar das Tarefas Rápidas (RN501) e recusar a gravação de quem não a tem. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P501 | O painel "Regras das Tarefas Rápidas" tem 2 abas que salvam de jeitos diferentes. Na aba Bloqueio por tarefas, cada regra se salva sozinha, na hora. Na aba Pontuação, nada vale até o botão "Salvar regras" e a confirmação, porque base, limites e pesos formam uma conta só. A diferença entre as 2 abas fica? | Produtos | Igualar à aba Bloqueio: "Salvar regras" e a confirmação saem, e cada linha salva na hora, com a conta incompleta valendo enquanto a pessoa edita. |
| P502 | O seletor de campo da regra navega pela relação ("Item ligado › Chamados › Cliente › Tier"). O seletor de variáveis do Spaceflow já faz essa navegação. Dá para reaproveitar o dele? | Dev | Sem reaproveitar, o seletor em camadas é componente novo, e a estimativa da parte sobe. |
