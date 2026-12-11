# 5. A base no MCP

**Objetivo:** quem usa o ENSPACE por um cliente MCP consulta e mantém as bases com as mesmas regras da tela.

**Depende de:** 2. Buscar e ler.

**Onde vale:** o MCP do ENSPACE.

## As ferramentas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF331 | O MCP deve ter a ferramenta que lista as bases em que o dono da chave tem Ver, com nome, descrição, coleções e campos. | Com a chave de Joana, a lista traz 3 bases. | Essencial | Obrigatório |
| RF332 | O MCP deve ter a busca da base, com as regras do que a IA lê (RN901, RN902, RN903). | A busca por "bloqueio sem saldo" devolve a entrada da coleção Chile. | Essencial | Obrigatório |
| RF333 | O MCP deve ter "Ler entrada inteira". | A ferramenta devolve o conteúdo inteiro de "Embargo de conta (Peru)". | Essencial | Obrigatório |
| RF334 | O MCP deve ter criar, atualizar e arquivar entrada, cada uma pedindo Editar na base ao dono da chave. | Com a chave de Joana, só com Ver, criar entrada recusa com a mensagem de permissão. | Importante | Obrigatório |
| RF335 | Cada ação pelo MCP deve entrar no Log de Auditoria com a origem `mcp`, como as outras ferramentas do MCP. | Entrada criada pelo MCP aparece no log com a origem `mcp`. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P331 | Hoje o MCP deixa de fora, de propósito, a ferramenta da base de conhecimento. Qual foi o motivo, e ele ainda vale? | dev do back | Se o motivo vale, a parte espera a solução dele |
| P332 | O MCP exclui entrada, ou só arquiva, como o agente? | produto | Excluindo, o MCP ganha a ferramenta de excluir, com Excluir na base |
