# 5. Lista de bases completa

**Objetivo:** a lista de bases mostra quantas coleções e entradas cada base tem e quem é o dono, e a linha abre a tela
da base.

**Depende de:** 2. Tela da base e lista de entradas.

**Onde vale:** a tela Bases de conhecimento.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. Na barra de baixo, "Lista de bases";
o mouse no nome de uma base abre o cartão.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN401 | A data de atualização da base é a mais recente entre a alteração da base e a alteração de cada entrada dela. | Entrada de Políticas de RH editada hoje: a base mostra a data de hoje em Atualizada em. | Obrigatório |

## As colunas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF401 | A tabela deve ter as colunas Ações, Nome, Coleções, Entradas, Dono, Criada em e Atualizada em, nesta ordem. | A lista do Escritório Modelo mostra as 7 colunas. | Essencial | Obrigatório |
| RF402 | A coluna Coleções deve mostrar o número de coleções da base. | Respostas a ofícios judiciais mostra 5; Perguntas respondidas, 0. | Importante | Obrigatório |
| RF403 | A coluna Entradas deve mostrar o número de entradas da base que a pessoa vê (RN902). | Para Helena, Respostas a ofícios judiciais mostra 76. | Essencial | Obrigatório |
| RF404 | A coluna Dono deve mostrar o avatar com as iniciais e o nome do dono da base. | Políticas de RH mostra "LA" e Lívia Arantes. | Importante | Obrigatório |
| RF405 | A coluna Atualizada em deve seguir a RN401. | Entrada de Políticas de RH editada hoje: Atualizada em mostra hoje. | Importante | Obrigatório |
| RF406 | As colunas novas devem ordenar e filtrar pelo cabeçalho, como as outras colunas da lista. | Ordenar por Entradas põe Respostas a ofícios judiciais em cima. | Importante | Obrigatório |

## O cartão da base e a linha (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF407 | Com o mouse no nome da base por 500 ms, um cartão deve abrir com a descrição inteira, o dono, as coleções e a data de criação, como o cartão do membro na tela de Logs. | Mouse em Políticas de RH: o cartão mostra a descrição inteira, Lívia Arantes, Benefícios, Férias e ausências e Conduta, e a data. | Importante | Desejável |
| RF408 | O clique na linha deve abrir a tela da base. | Clique em Políticas de RH abre a tela da base, na aba Entradas. | Essencial | Obrigatório |
