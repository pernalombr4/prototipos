# 4. Volume de disparos

**Objetivo:** quem configura o fluxo limita quantas execuções o fluxo inicia por minuto. O que passa do limite espera na fila e começa assim que o limite permitir; nada se perde.

**Depende de:** 1. Cache dos fluxos no disparo; 2. Aba Proteções e salvar; 3. Na fila e Interrompida na aba Execuções.

**Onde vale:** o grupo Volume de disparos da aba Proteções; o disparo do fluxo; a aba Execuções.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, versão "MVP" na barra de baixo.

## Regras de negócio (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|

**Valor inicial (RN006)**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 1 | Limitar execuções | ligada, 60 por minuto | desligada |

**Status da execução segurada (RN007)**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 1 | Passou do limite por minuto, com o excesso indo para a fila | Na fila | "Limite de execuções por período" |

## Limitar execuções (RF)

| ID | Requisito | Critério de aceite | Prioridade | Relevância |
|---|---|---|---|---|
| RF018 | O grupo Volume de disparos deve ter a regra "Limitar execuções" com o número máximo e o período. | Ligada com 60, a linha mostra "60 por minuto". | Essencial | Obrigatório |
| RF019 | Quando os disparos de 1 minuto passam do limite, o sistema deve pôr o excesso na fila e iniciar cada um assim que o limite permitir (RN002, RN007 linha 1). | Exemplo: limite 60, 80 disparos no mesmo minuto; 20 execuções aparecem "Na fila" e começam no minuto seguinte. | Essencial | Obrigatório |
| RF020 | No MVP, a linha "O que passar do limite" deve mostrar o valor fixo "Espera na fila" e a frase "Nada se perde. A execução começa assim que o limite permitir." | O valor aparece como selo, sem campo de escolha. | Essencial | Obrigatório |

## Interfaces (RI)

| ID | Rota ou evento | O que deve receber ou devolver | Relevância |
|---|---|---|---|
| RI006 | Webhook do fluxo (`POST /ws/<slug>/<identificador>`) | Deve responder à chamada que fica na fila, é ignorada ou retida com o status HTTP <a definir> (ver P6). | Obrigatório |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P6 | Qual o status HTTP que o webhook devolve quando a chamada vai para a fila, é ignorada ou é retida (202, 409, 429)? | time técnico | RI006 e a documentação do webhook. |
| P11 | A importação de planilha com "ignorar fluxos" passa a ignorar também os Spaceflows de Ações de Itens? | produto | Fora do escopo; reduz a rajada que RF019 segura. |
