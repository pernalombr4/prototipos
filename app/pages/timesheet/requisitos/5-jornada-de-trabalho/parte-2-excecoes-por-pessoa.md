# 2. Exceções por pessoa

**Objetivo:** o owner dá a uma pessoa uma jornada própria, como meio período, que vale no lugar do padrão do workspace.

**Depende de:** 1. Configurações e jornada padrão.

**Onde vale:** o painel "Configurações do timesheet", aba "Jornada de trabalho", seção "Exceções por pessoa".

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet. Tarefas › Timesheet › "Configurações". Fernanda Kato
já tem a exceção de 4h por dia, de seg a sex.

## Lista de exceções (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF480 | A seção "Exceções por pessoa" deve listar cada pessoa com exceção: avatar, nome e o resumo da jornada dela. | Linha de Fernanda: "Fernanda Kato" e "seg a sex · 4h por dia · 20h por semana". | Essencial | Obrigatório |
| RF481 | O resumo dos dias deve mostrar o primeiro e o último dia ("seg a sex") com 3 ou mais dias seguidos, e a lista dos dias ("seg, qua, sex") nos outros casos. | Seg, qua e sex: "seg, qua, sex · 6h por dia · 18h por semana". | Desejável | Desejável |
| RF482 | Sem exceção, a lista deve mostrar "Nenhuma exceção. Todos seguem o padrão do workspace.". | Remover a exceção de Fernanda deixa a lista com o texto. | Importante | Obrigatório |

## Adicionar, editar e remover (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF483 | A última linha da lista deve ser "Adicionar pessoa", com a busca "Buscar pessoa", e listar cada membro do workspace que não é leitor (viewer) e ainda não tem exceção. | A lista traz Bruna, Caio, Débora, Eduardo e Helena; Fernanda, que já tem exceção, e Gustavo, leitor, não aparecem. | Essencial | Obrigatório |
| RF484 | A pessoa adicionada deve entrar com uma cópia do padrão do workspace e com o editor aberto na linha. | Adicionar Caio com o padrão de 8h de seg a sex: a linha de Caio abre com seg a sex e 8h. | Essencial | Obrigatório |
| RF485 | "Editar" na linha deve abrir, na própria linha, o editor da jornada padrão ("Dias de trabalho", "Horas por dia", "Horas diferentes em cada dia" e o resumo). | Editar Fernanda, desligar a sexta: o resumo da linha passa a "seg a qui · 4h por dia · 16h por semana". | Essencial | Obrigatório |
| RF488 | Com o editor aberto, clicar de novo em "Editar" deve fechar o editor da linha. | O 2º clique fecha o editor, e a linha mostra o resumo. | Importante | Obrigatório |
| RF486 | O X da linha deve remover a exceção, e a pessoa volta ao padrão do workspace (RN540). | Remover a exceção de Fernanda e salvar: a jornada de Fernanda na segunda passa a 8h. | Essencial | Obrigatório |
| RF487 | "Salvar" do painel deve gravar as exceções junto da jornada padrão. | Adicionar Caio e salvar: Caio aparece na lista ao reabrir. | Essencial | Obrigatório |
| RF489 | "Cancelar" deve descartar as exceções que não foram salvas. | Adicionar Caio e cancelar: Caio não aparece na lista ao reabrir. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI480 | Rota de gravação das Configurações do timesheet <a definir> | Deve guardar, para cada pessoa com exceção, as horas de cada dia da semana, de seg a dom. | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P4 | O que acontece com a exceção de quem sai do workspace ou vira leitor? | Produtos | A exceção sai sozinha ou continua guardada para a pessoa que volta |
