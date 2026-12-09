# 5. Execuções ao mesmo tempo

**Objetivo:** quem configura o fluxo limita quantas execuções do fluxo rodam juntas. A execução nova que chega com o limite cheio espera na fila e começa quando abrir vaga; a execução parada à espera de uma pessoa não ocupa vaga.

**Depende de:** 1. Cache dos fluxos no disparo; 2. Aba Proteções e salvar; 3. Na fila e Interrompida na aba Execuções.

**Onde vale:** o grupo Execuções ao mesmo tempo da aba Proteções; o disparo do fluxo; a aba Execuções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "MVP" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Valor inicial (RN006)**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 3 | Limitar execuções em andamento | ligada, 10 | desligada |

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 2 | Todas as vagas de execução estão ocupadas, com a nova esperando a vez | Na fila | "Esperando vaga" |

## Limitar execuções em andamento (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF028 | O grupo deve ter a regra "Limitar execuções em andamento" com o número de execuções ao mesmo tempo. | Ligada com 10, a linha diz "10 ao mesmo tempo". | Essencial | Obrigatório |
| RF029 | A regra deve mostrar o texto "Esperar por uma pessoa ou por um Atraso não ocupa vaga." com a explicação de RN003. | O texto aparece com a chave ligada. | Essencial | Obrigatório |
| RF030 | Quando o número de execuções em andamento chega ao limite, o sistema deve pôr a nova execução na fila e iniciá-la quando uma vaga abrir (RN007 linha 2). | Exemplo: limite 10, 10 em andamento, 6 paradas em Aprovação; a 11ª que chega espera "Na fila" com "Esperando vaga". | Essencial | Obrigatório |
| RF031 | No MVP, a linha "Quando o limite estiver cheio" deve mostrar o valor fixo "A nova espera a vez" e a frase "A execução nova entra na fila e começa quando abrir vaga." | O valor aparece como selo, sem campo de escolha. | Essencial | Obrigatório |
