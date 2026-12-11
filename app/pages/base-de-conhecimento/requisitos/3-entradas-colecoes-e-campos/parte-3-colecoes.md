# 3. Coleções

**Objetivo:** quem edita a base organiza as entradas em coleções, e quem consulta navega pela coleção na lateral da
tela da base.

**Depende de:** 2. Tela da base e lista de entradas.

**Onde vale:** a lateral "Coleções" da tela da base; a ação "Mover para coleção" da seleção em lote.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. Na barra de baixo, "Base de ofícios":
a lateral mostra as coleções Argentina, Chile, Colômbia, México e Peru.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN201 | Cada coleção tem um nome, dentro de 1 base. | A coleção Peru pertence a Respostas a ofícios judiciais. | Obrigatório |

## A lateral (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF201 | A lateral "Coleções" deve listar "Todas as entradas", cada coleção da base e, quando há entradas sem coleção, "Sem coleção", cada uma com a quantidade de entradas que a pessoa vê (RN901, RN902). | A base de ofícios mostra "Todas as entradas" com 76 e as 5 coleções com a quantidade de cada país. | Essencial | Obrigatório |
| RF202 | O clique numa coleção deve deixar na tabela só as entradas dela e marcar a coleção como aberta. | Clique em Peru: a tabela mostra só as entradas do Peru, e Peru fica destacada. | Essencial | Obrigatório |
| RF203 | "Sem coleção" deve deixar na tabela só as entradas sem coleção. | Base com 2 entradas sem coleção: "Sem coleção" mostra as 2. | Importante | Obrigatório |
| RF204 | Quando a coleção aberta não tem entrada, a tabela deve mostrar "Nenhuma entrada nesta coleção." | Coleção nova, aberta: a mensagem aparece. | Importante | Obrigatório |

## Criar e mover (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF205 | Com Editar na base (RN903), a lateral deve ter "Nova coleção", que abre o campo "Nome da coleção" e o botão "Criar". | Rafael vê "Nova coleção"; Joana, só com Ver, não. | Essencial | Obrigatório |
| RF206 | "Criar" deve criar a coleção na base e mostrá-la na lateral. | Coleção "Uruguai" criada: o toast "Coleção Uruguai criada." aparece, e a lateral ganha a linha. | Essencial | Obrigatório |
| RF207 | "Mover para coleção", em Mais ações da seleção, deve abrir a lista das coleções da base e "Sem coleção". | O submenu mostra as 5 coleções e "Sem coleção". | Essencial | Obrigatório |
| RF208 | A escolha no "Mover para coleção" deve mudar a coleção de cada entrada marcada (RN901). | 3 entradas movidas para Chile: o toast "3 movidas para Chile." aparece. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P201 | Renomear e excluir coleção não estão no protótipo. Entram nesta parte? E a entrada da coleção excluída vai para "Sem coleção"? | produto | Com as 2 ações, a lateral ganha o menu da coleção |
| P202 | Pode haver 2 coleções com o mesmo nome na mesma base? | produto | Sem repetição, "Criar" ganha o aviso de nome repetido |
