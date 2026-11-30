# 32. O arranjo guardado por membro

**Objetivo:** cada membro encontra o arranjo que deixou, em outro navegador ou em outro computador.

**Onde vale:** a grade de painéis de Tarefas › Painel.

**Já existe:** o arranjo fica guardado no navegador e não acompanha o membro em outro navegador nem em outro computador.

**Protótipo:** https://pernalombr4.github.io/prototipos/painel-de-tarefas, com o botão MVP desligado.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN651 | O arranjo do painel (a ordem, o tamanho e os painéis ocultos) é de cada membro. O conteúdo de cada painel segue as tarefas que cada membro vê (RN919). | Ana esconde Tarefas por prioridade, e Bruno continua vendo o painel. | Obrigatório |

## O arranjo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF668 | Cada membro deve encontrar o arranjo que deixou ao voltar ao painel, em outro navegador ou em outro computador (RN651). | Exemplo: Ana esconde um painel no computador e não o vê no celular. | Desejável | Desejável |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI651 | Preferência por membro <rota a definir> | Deve guardar e devolver, por membro do workspace, a ordem, a largura, a altura e os painéis ocultos do painel de tarefas. Hoje não existe. | Desejável |
