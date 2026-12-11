# 2. Buscar e ler

**Objetivo:** a IA acha a entrada certa pelo sentido da pergunta, lê o texto inteiro antes de responder e diz de onde
tirou a resposta.

**Depende de:** 1. As bases na tela do agente.

**Onde vale:** a busca da base usada pelos agentes e pelo BENI; a leitura da entrada inteira.

**Protótipo:** https://pernalombr4.github.io/prototipos/base-de-conhecimento/. "Base de ofícios", avatar do BENI,
"bloqueio sem saldo no Chile": as fontes mostram a entrada, a coleção e a relevância.

## Buscar (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF101 | A busca da base deve procurar no título, no conteúdo, nos campos e no texto dos anexos das entradas (RN904). | "bloqueio sem saldo no Chile" acha a entrada da coleção Chile que fala de bloqueio. | Essencial | Obrigatório |
| RF102 | A busca deve devolver só entradas que a IA lê (RN901, RN902, RN903). | Com a entrada do Chile vencida, a busca não a devolve. | Essencial | Obrigatório |
| RF103 | Cada resultado deve trazer a entrada: título, base, coleção, link, trecho encontrado e relevância. | O resultado mostra "Respostas a ofícios judiciais", "Chile" e a relevância em porcentagem. | Essencial | Obrigatório |
| RF104 | A busca deve devolver no máximo 1 resultado por entrada, o trecho mais próximo dela. | 3 trechos da mesma entrada voltam como 1 resultado. | Importante | Obrigatório |
| RF105 | A busca deve deixar de fora o resultado abaixo de 60% de relevância, como faz hoje. | Pergunta sem relação com a base: nada volta. | Essencial | Obrigatório |

## Ler a entrada inteira (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF106 | A IA deve ter a ferramenta "Ler entrada inteira", que recebe a entrada e devolve o título, o conteúdo inteiro, os campos, a coleção, a validade e o link. | O agente lê "Embargo de conta (Peru)" inteira antes de responder. | Essencial | Obrigatório |
| RF107 | "Ler entrada inteira" deve recusar a entrada que a IA não lê (RN901, RN902). | Pedida uma entrada em rascunho, a ferramenta devolve que a entrada não está disponível. | Essencial | Obrigatório |
| RF108 | A resposta do agente deve citar a entrada usada, com o título e o link. | A resposta termina com a fonte "Embargo de conta (Peru)", que abre a entrada. | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P101 | A entrada vencida volta a ser lida ao ser renovada, sem reler o texto? | dev do back | Com nova leitura a cada renovação, renovar em lote pode demorar |
