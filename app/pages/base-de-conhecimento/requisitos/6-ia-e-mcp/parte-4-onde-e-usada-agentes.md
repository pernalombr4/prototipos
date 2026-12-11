# 4. Onde é usada: agentes de IA

**Objetivo:** quem cuida da base vê quais agentes de IA a consultam e o que cada um faz nela, e abre o agente para
mudar.

**Depende de:** 1. As bases na tela do agente.

**Onde vale:** a aba Onde é usada da tela da base.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios" › aba "Onde é usada".

## A aba (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF301 | A tela da base deve ter a aba "Onde é usada", depois de Entradas. | A base de ofícios mostra as 2 abas. | Essencial | Obrigatório |
| RF302 | A aba deve ter o cartão "Agentes de IA", com o texto do protótipo, listando cada agente que tem a base entre as escolhidas. | A base de ofícios lista Respostas a ofícios e BENI. | Essencial | Obrigatório |
| RF303 | Cada agente deve mostrar o nome e o que faz na base: Busca por campos, Busca por significado, Lê a entrada inteira, Cria entradas, Atualiza entradas ou Arquiva entradas. | Respostas a ofícios mostra "Busca por campos" e "Lê a entrada inteira". | Importante | Obrigatório |
| RF304 | Cada agente deve ter "Abrir agente", que abre a tela do agente em Configurações › Agentes de IA. | "Abrir agente" em Respostas a ofícios abre a tela do agente. | Essencial | Obrigatório |
| RF305 | Sem agente, o cartão deve mostrar "Nenhum agente usa esta base." | Perguntas respondidas, sem agente, mostra a frase. | Importante | Obrigatório |
| RF306 | Enquanto carrega, o cartão deve mostrar 3 linhas de esqueleto. | A aba abre com o esqueleto até a lista chegar. | Importante | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI301 | Agentes da base | Hoje o agente guarda as bases, e a base não sabe quais agentes a usam: a aba precisa da lista de agentes que têm a base escolhida. | Obrigatório |
