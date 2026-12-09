# 1. Cache dos fluxos no disparo

**Objetivo:** o sistema de gatilho e de verificação dos fluxos lê os fluxos disponíveis de um cache, sem consultar o banco a cada disparo, e cada proteção do fluxo é conferida nesse cache no momento do disparo.

**Onde vale:** o gatilho e a verificação dos fluxos do Spaceflow, em cada disparo: item criado ou alterado, chamada ao webhook, e-mail recebido, horário do Timer e início manual.

## Restrição e não funcional (RS, RNF)

| ID | Requisito | Como medir ou conferir | Prioridade | Relevância |
|---|---|---|---|---|
| RS001 | A conferência das proteções no disparo deve usar o cache dos fluxos disponíveis, sem consultar o banco a cada disparo. Imposta por: time de desenvolvimento, como pré-requisito das proteções. | A entrega do cache vem antes das partes 4. Volume de disparos, 5. Execuções ao mesmo tempo e 6. Repetição sem fim; nenhum disparo consulta o banco para ler o fluxo. | Essencial | Obrigatório |
| RNF001 | A conferência das proteções deve acrescentar ao disparo no máximo <a definir> ms. | Medir o tempo do disparo com e sem as proteções ligadas (P1). | Essencial | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Existe hoje algum limite de execuções da plataforma, por fluxo ou por workspace? E qual o tempo de disparo hoje, para fixar RNF001? | time técnico | Os valores iniciais de cada proteção e o teto de cada faixa. |
