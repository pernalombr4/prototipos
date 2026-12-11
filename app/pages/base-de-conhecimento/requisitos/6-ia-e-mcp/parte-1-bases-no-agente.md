# 1. As bases na tela do agente

**Objetivo:** quem configura um agente de IA escolhe as bases que ele consulta, e o agente consulta só essas.

**Onde vale:** a tela do agente, em Configurações › Agentes de IA; o chat do agente.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. A tela do agente não está prototipada;
a aba Onde é usada da base de ofícios mostra o resultado: os agentes Respostas a ofícios e BENI.

## A tela do agente (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF281 | Enquanto o módulo está ligado, a tela do agente deve ter o campo "Bases de conhecimento", com as bases do workspace, para escolher 0 ou mais. | O agente Respostas a ofícios mostra o campo com as 4 bases. | Essencial | Obrigatório |
| RF282 | O campo deve gravar as bases escolhidas no agente. | Respostas a ofícios salvo com a base de ofícios: reaberto, o campo mostra a base. | Essencial | Obrigatório |
| RF283 | Quando uma base é excluída, a base deve sair da escolha de cada agente. | Base de ofícios excluída: o campo do agente Respostas a ofícios fica sem ela. | Importante | Obrigatório |

## O chat (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF284 | O chat do agente deve passar para a busca da base as bases escolhidas na tela do agente. | Pergunta ao agente Respostas a ofícios: a busca recebe só a base de ofícios. | Essencial | Obrigatório |
| RF285 | O agente sem base escolhida não deve ter a busca da base. | Agente sem base escolhida: a conversa não chama a busca. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P281 | O BENI, que não tem tela de agente como os outros, consulta quais bases? Suposição S281: cada base que quem pergunta vê. | produto | Com uma escolha própria, o BENI ganha o campo em algum lugar |
| P282 | O agente guarda as bases hoje, mas o chat não passa essa lista para a busca: a correção entra aqui ou antes, como bug? | dev do back | Como bug, a RF284 sai desta parte |
