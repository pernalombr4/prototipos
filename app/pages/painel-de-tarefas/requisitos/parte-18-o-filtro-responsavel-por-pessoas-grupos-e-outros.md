# 18. O filtro Responsável por pessoas, grupos e outros

**Objetivo:** o gestor recorta o painel por pessoa, por grupo ou pelas filas sem pessoa, e vê quantos responsáveis escolheu.

**Onde vale:** o Filtro de Tarefas › Painel.

**Já existe:** o Filtro tem Responsável, com a seção "Pessoas", "Todo mundo" e "Sem responsável".

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN002 | Uma tarefa entra no filtro de um responsável quando foi designada àquele responsável (RN910) ou quando aquela pessoa a assumiu ou concluiu. | Filtrar "Carla Nunes" traz a tarefa do grupo Jurídico que ela assumiu. | Obrigatório |

## O filtro Responsável (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF007 | A barra de filtros deve ter o filtro "Responsável", de escolha múltipla, com a lista dividida em "Pessoas", "Grupos" e "Outros". | "Outros" tem "Todo mundo", "E-mail externo" e "Sem responsável". | Essencial | Obrigatório |
| RF008 | O filtro "Responsável" deve dizer quantos responsáveis estão escolhidos. | Exemplo: sem escolha, mostra "Todos os responsáveis"; com 1, o nome dele; com 2, "2 responsáveis". | Importante | Obrigatório |
