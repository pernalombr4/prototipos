# 6. A IA propõe entradas

**Objetivo:** o agente de IA cria entradas como rascunho para uma pessoa revisar, e atualiza ou arquiva uma entrada
só com a aprovação de uma pessoa.

**Depende de:** 2. Buscar e ler.

**Onde vale:** as ferramentas da base no agente de IA; o aviso "Rascunhos para revisar" da lista de bases.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Lista de bases": o quadro do aviso
mostra os rascunhos para revisar; numa entrada criada pela IA, o aviso azul no topo do formulário.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN341 | A entrada criada por um agente de IA nasce como rascunho, com a origem "agente de IA" e o nome do agente. | O agente Respostas a ofícios cria um modelo novo: a entrada fica em Rascunho, com a origem do agente. | Obrigatório |
| RN342 | Atualizar ou arquivar uma entrada pela IA pede a aprovação de uma pessoa com Editar na base. | O agente propõe arquivar um modelo: a entrada só muda depois de Rafael aprovar. | Obrigatório |
| RN343 | A IA não exclui entrada. | O agente não tem a ferramenta de excluir. | Obrigatório |

## As ferramentas (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF341 | O agente deve ter a ferramenta de criar entrada, que grava o rascunho da RN341. | Entrada criada pela IA aparece na base com o status Rascunho. | Essencial | Obrigatório |
| RF342 | O rascunho criado pela IA deve mostrar, no topo do formulário, o aviso "O agente <nome> propôs esta entrada. Revise o texto e publique." | O rascunho do agente mostra o aviso azul com o nome do agente. | Importante | Obrigatório |
| RF343 | O agente deve ter as ferramentas de atualizar e arquivar entrada, que aguardam a aprovação da RN342. | O agente propõe a mudança, e a entrada continua igual até a aprovação. | Importante | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P341 | Como a pessoa aprova a mudança proposta pela IA: no próprio chat, numa tarefa ou na entrada? | produto | Define a tela da aprovação, que o protótipo não mostra |
| P342 | A permissão de quem o agente usa para criar: a da pessoa no chat, ou a do agente? | produto e dev do back | Sem regra, o agente pode criar numa base em que a pessoa só vê |
