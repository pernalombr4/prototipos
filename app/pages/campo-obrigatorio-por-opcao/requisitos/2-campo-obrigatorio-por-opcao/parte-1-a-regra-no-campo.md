# 1. A regra no campo

**Objetivo:** o admin marca, no próprio campo, que ele é obrigatório sempre ou só quando o item está em algumas
opções de um campo de opções, como o Motivo do cancelamento só em Cancelado.

**Onde vale:** gaveta do campo, aba Regras e Condições (Configurações › Estrutura › Categorias › uma categoria ›
Campos › Editar); aba Definição do campo de opções.

**Protótipo:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao

## Obrigatório e o bloco "Quando é obrigatório" (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF001 | "Obrigatório" deve continuar como item das Validações Básicas da aba Regras e Condições, com a ajuda "Depois, escolha se é sempre ou só em algumas opções.". | A lista das Validações Básicas mostra "Obrigatório" com a ajuda. | Essencial | Obrigatório |
| RF002 | Enquanto "Obrigatório" está marcado, a aba deve mostrar, logo abaixo das Validações Básicas, o bloco "Quando é obrigatório", com o radio "Sempre" e "Só em algumas opções". | Exemplo: marcar "Obrigatório" no Motivo do cancelamento mostra o bloco abaixo da lista. | Essencial | Obrigatório |
| RF003 | Enquanto "Obrigatório" não está marcado, a aba não deve mostrar o bloco, e o campo não é obrigatório. | A Descrição, sem "Obrigatório", não mostra o bloco. | Essencial | Obrigatório |
| RF004 | Ao marcar "Obrigatório", o radio deve começar em "Sempre", que segue a RN901. | Exemplo: marcar "Obrigatório" no Título deixa "Sempre" marcado. | Essencial | Obrigatório |
| RF005 | Abaixo do radio, o bloco deve mostrar a ajuda da escolha marcada, com o texto do protótipo. | Exemplo: com "Só em algumas opções", a ajuda diz "Cobrado quando um campo de opções, como Status, recebe uma das opções marcadas. Vale mesmo com o campo escondido.". | Importante | Desejável |
| RF006 | Ao desmarcar "Obrigatório" com "Só em algumas opções" e opções marcadas, a aba deve mostrar o aviso "Sem Obrigatório, o campo deixa de ser cobrado. Se marcar de novo antes de salvar, as opções marcadas voltam.". | O aviso aparece ao tirar a etiqueta "Obrigatório". | Importante | Desejável |
| RF007 | Se o admin marca "Obrigatório" de novo antes de salvar, o bloco deve voltar com a escolha e as opções que estavam marcadas. | Exemplo: desmarcar e marcar de novo mostra "Só em algumas opções" com Cancelado marcado. | Importante | Desejável |
| RF008 | Quando o admin salva o campo sem "Obrigatório", a regra das opções deve sair do campo. | Reabrir o campo depois de salvar mostra "Obrigatório" desmarcado e nenhuma regra. | Essencial | Obrigatório |

## "Só em algumas opções" (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF009 | Com "Só em algumas opções", o bloco deve mostrar a lista suspensa "Campo de opções", com os campos de opções da mesma categoria, sem o próprio campo, e o Status em primeiro, já escolhido. | Exemplo: no Motivo do cancelamento, a lista mostra Status, Tipo e Prioridade, com Status escolhido. | Essencial | Obrigatório |
| RF010 | Um campo de opções carregadas de outra fonte deve aparecer desabilitado na lista, com "(opções carregadas de outra fonte)" no nome. | Exemplo: Cliente aparece desabilitado. | Importante | Desejável |
| RF011 | Com um campo de opções escolhido, o bloco deve mostrar "Opções que exigem este campo", com cada opção desse campo numa caixa de marcar, uma por linha, só com o rótulo. | Exemplo: com Status, aparecem as 10 opções do Status. | Essencial | Obrigatório |
| RF012 | Ao trocar o campo de opções com opções marcadas, o bloco deve desmarcar as opções e mostrar o aviso "As opções marcadas eram de outro campo e foram desmarcadas.". | Exemplo: trocar Status por Prioridade com Cancelado marcado mostra o aviso e nenhuma opção marcada. | Importante | Obrigatório |
| RF013 | Enquanto não há opção marcada, o bloco deve mostrar "Marque ao menos 1 opção. Sem opção marcada, o campo não é cobrado.". | Exemplo: desmarcar Cancelado mostra o aviso. | Importante | Obrigatório |
| RF021 | Enquanto não há campo de opções escolhido ou opção marcada, o botão Salvar deve ficar desabilitado. | Exemplo: desmarcar Cancelado desabilita Salvar. | Essencial | Obrigatório |
| RF014 | Quando o admin salva, o campo exigido deve guardar o campo de opções escolhido e o valor interno de cada opção marcada (RN903). | Exemplo: renomear Cancelado para Descartado e reabrir o Motivo do cancelamento mostra Descartado marcado. | Essencial | Obrigatório |

## Opção removida e conflito com a visibilidade (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF015 | Se uma opção marcada saiu do campo de opções, o bloco deve mostrar o aviso "Opção removida: <valor>", com "Esta opção não existe mais no campo. Ela não cobra nada até você tirá-la da regra." e o botão "Tirar da regra" (RN904). | Exemplo: a opção Bloqueado sai do Status; o Motivo do bloqueio mostra "Opção removida: bloqueado". | Importante | Obrigatório |
| RF016 | "Tirar da regra" deve tirar a opção removida da regra e o aviso dela. | Depois do clique, o aviso some. | Importante | Obrigatório |
| RF017 | Se as Condicionais do campo o escondem numa opção marcada, o bloco deve mostrar o aviso "Conflito com a visibilidade condicional", com as opções em conflito e o botão "Ver Condicionais", que leva às Condicionais da mesma aba. | Exemplo: o Motivo do cancelamento com a visibilidade "Status Igual bloqueado" e Cancelado marcado mostra o aviso com Cancelado. | Importante | Desejável |

## "Exige" no campo de opções (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF018 | Na aba Definição de um campo de opções, cada opção marcada na regra de outro campo deve mostrar "Exige:" com o nome de cada campo exigido. | Exemplo: no Status, Cancelado mostra "Exige: Motivo do cancelamento". | Importante | Desejável |
| RF019 | O nome do campo exigido deve abrir a gaveta desse campo na aba Regras e Condições, com a dica "Abrir o campo exigido". | Exemplo: clicar em "Motivo do cancelamento" abre a gaveta dele. | Desejável | Desejável |
| RF020 | Abaixo da lista de opções, a aba deve mostrar a ajuda "Quem move um item para uma opção marcada com "Exige" precisa preencher esses campos. A regra fica em cada campo exigido, em Regras e Condições.". | A ajuda aparece abaixo das opções do Status. | Desejável | Desejável |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P001 | O campo de opções carregadas de outra fonte (como Cliente) entra na regra? Liberar pede uma regra para opção que vem de outra categoria. | produto | O RF010. |
