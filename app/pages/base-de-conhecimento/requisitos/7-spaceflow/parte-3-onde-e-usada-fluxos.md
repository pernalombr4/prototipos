# 3. Onde é usada: fluxos do Spaceflow

**Objetivo:** quem cuida da base vê quais fluxos a usam e o que cada um faz nela, e abre o fluxo no Spaceflow.

**Depende de:** 1. A base no Início; 2. O nó Base de conhecimento.

**Onde vale:** a aba Onde é usada da tela da base; a confirmação de desligar o módulo, em Configurações › Sistema.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios" › aba "Onde é usada".

## O cartão (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF391 | A aba Onde é usada deve ter o cartão "Fluxos do Spaceflow", ao lado de Agentes de IA, com o texto do protótipo, listando cada fluxo com o nó Base de conhecimento ou o Início nesta base. | A base de ofícios lista Responder ofício recebido. | Essencial | Obrigatório |
| RF392 | Cada fluxo deve mostrar o nome e o que faz na base: as operações do nó ou "Começa quando uma entrada vence". | Revisar procedimentos vencidos mostra "Começa quando uma entrada vence". | Importante | Obrigatório |
| RF393 | Cada fluxo deve ter "Abrir no Spaceflow", que abre o editor do fluxo. | "Abrir no Spaceflow" abre o fluxo 701 no editor. | Essencial | Obrigatório |
| RF394 | Sem fluxo, o cartão deve mostrar "Nenhum fluxo usa esta base." | Políticas de RH mostra a frase. | Importante | Obrigatório |

## O aviso de desligar o módulo (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF395 | A confirmação de desligar o módulo deve listar também os fluxos que usam as bases. | Desligar mostra o fluxo 701 ao lado dos agentes. | Importante | Obrigatório |
