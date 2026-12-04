# 3. Formulário do item

**Objetivo:** quem cria ou edita um item vê, ao escolher uma opção marcada, que o campo exigido passou a ser
obrigatório, e não salva sem ele.

**Depende de:** 1. A regra no campo; 2. Cobrança na API e no Spaceflow.

**Onde vale:** formulário do item, ao criar e ao editar, em cada lugar que abre o formulário (tela do item,
visualização rápida e "Novo registro").

**Protótipo:** https://pernalombr4.github.io/prototipos/campo-obrigatorio-por-opcao

## O campo exigido no formulário (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | Quando o campo de opções recebe uma opção marcada, o formulário deve marcar o campo exigido como obrigatório, com o aviso "<campo> passou a ser obrigatório porque o <campo de opções> é <opção>." acima do campo. | Exemplo: escolher Cancelado marca o Motivo do cancelamento com o asterisco e mostra "Motivo do cancelamento passou a ser obrigatório porque o Status é Cancelado.". | Essencial | Obrigatório |
| RF202 | Enquanto o item está numa opção marcada, o formulário deve mostrar o campo exigido mesmo que a visibilidade condicional o esconda (RN902). | Exemplo: com a visibilidade "Status Igual bloqueado" no Motivo do cancelamento, escolher Cancelado mostra o campo. | Essencial | Obrigatório |
| RF203 | Se a pessoa salva com o campo exigido vazio, o formulário deve mostrar "Campo obrigatório." no campo e não salvar (RN905). | Exemplo: Cancelado com o motivo vazio; Salvar mostra a mensagem e o formulário continua aberto. | Essencial | Obrigatório |
| RF204 | Quando a pessoa preenche o campo exigido e salva, o formulário deve gravar a opção e o campo juntos (RN906). | Exemplo: Cancelado com "Cliente desistiu" salva e mostra "Registro salvo". | Essencial | Obrigatório |
| RF205 | Quando a pessoa volta o campo de opções para uma opção sem regra, o formulário deve tirar a marca de obrigatório do campo exigido. | Exemplo: voltar de Cancelado para Em progresso tira o asterisco do motivo. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | O formulário que não tem o campo exigido (por exemplo, um formulário de criação mais curto) mostra o campo na hora ou só a mensagem de erro da API com o que falta? | produto | Um requisito novo nesta parte. |
