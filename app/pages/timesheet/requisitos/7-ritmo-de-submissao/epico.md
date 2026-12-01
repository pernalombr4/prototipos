# Épico: Ritmo de submissão configurável

**O que é:** o owner define de quanto em quanto tempo cada pessoa envia o tempo para aprovação: diário, semanal,
mensal ou a cada lançamento, com a opção de intervalo livre, no padrão do workspace, por grupo e por pessoa. A pessoa em
2 grupos com regras diferentes tem tratamento próprio, e o tempo que entra num período já enviado vai num envio
complementar. Tudo é back-end novo: as regras de ritmo nas 3 camadas, com data de início, o grupo que vale por pessoa,
o tipo do envio e a marca de complementar.

**Depende de:** épico "6. Envio semanal e aprovação" (o envio, o status do lançamento, as regras de aprovação, a fila e
Meus envios).

**Onde vale:** Tarefas > Timesheet: Meu timesheet, Timesheet da equipe, Aprovações e o painel Meus envios;
Configurações do timesheet (só o owner), abas Envio e Aprovação.

**Protótipo:** https://pernalombr4.github.io/prototipos/timesheet, em revisão. Os textos nos 3 idiomas estão no arquivo
de textos da pasta do protótipo: https://github.com/pernalombr4/prototipos/tree/main/app/pages/timesheet. Para ver cada
ritmo como a pessoa que envia, use o seletor "Ritmo de submissão" da barra do pé da tela. A barra (Fase, Papel,
Cenário, Ritmo de submissão e Abrir exemplo) é ferramenta de revisão e não entra no produto.

**Fora do escopo:** ritmo quinzenal; dia de início da semana diferente de segunda; fechamento por data; aprovação
automática; envio automático no prazo; lembrete do prazo e aviso de atraso (pergunta P731 do épico "6. Envio semanal e
aprovação").

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Ritmo nas Configurações](parte-1-ritmo-nas-configuracoes.md) | Aba Envio: o ritmo do padrão do workspace, por grupo e por exceção, o "Intervalo livre", o aviso sem padrão e o "Vale a partir de" | | Sem regra gravada, o envio não tem ritmo para seguir |
| [2. Pessoa em grupos com regras diferentes](parte-2-pessoa-em-grupos-com-regras-diferentes.md) | A seção de conflitos com "Grupo que vale", o contador na aba Envio, a regra sem escolha e o texto de "Conferir quem aprova" | 1 | O conflito só existe depois que o grupo tem regra de ritmo |
| [3. Enviar no ritmo da pessoa](parte-3-enviar-no-ritmo-da-pessoa.md) | O ritmo e a regra de origem na tela, o modal por ritmo, o envio a cada lançamento, o intervalo livre com De e Até, o ritmo na equipe e o tipo em Meus envios | 1 | Lê o ritmo resolvido de cada pessoa |
| [4. Aprovações com envios de outros ritmos](parte-4-aprovacoes-com-envios-de-outros-ritmos.md) | O tipo do envio na fila e na revisão, a jornada do período do envio e o envio de 1 lançamento | 3 | A fila passa a receber dia, mês, lançamento e intervalo |
| [5. Envio complementar](parte-5-envio-complementar.md) | A célula do período enviado aberta, os avisos do período, o selo "Complementar" no modal, em Meus envios, na fila e na revisão, e o envio com o timer rodando | 3 | Encerra as 2 regras de transição da parte "2. Enviar a semana" do épico 6 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN890 | A tabela a seguir define o ritmo de cada pessoa. Política: Única. | Linha 4: Caio, no Financeiro (semanal) e no Comercial (diário), sem grupo escolhido, tem o ritmo diário. | Obrigatório |
| RN891 | O período de cada ritmo: Diário, o dia; Semanal, de segunda a domingo; Mensal, do dia 1 ao último dia do mês; A cada lançamento, o lançamento. | No ritmo mensal, o período de 03/12/2026 vai de 01/12 a 31/12. | Obrigatório |
| RN892 | Do ritmo mais curto ao mais longo: A cada lançamento, Diário, Semanal, Mensal. | Entre Semanal e Diário, o mais curto é Diário. | Obrigatório |
| RN893 | O prazo de um período cai N dias úteis depois do último dia do período do ritmo, na hora definida em "Prazo do envio". O ritmo A cada lançamento e a pessoa sem ritmo não têm prazo, e o período deles não fica fora do prazo. | Mensal, "1 dia útil depois" e 18:00: dezembro de 2026 vence sexta, 01/01/2027, 18:00. | Obrigatório |
| RN894 | Com intervalo livre, a pessoa envia o intervalo que escolher, e o período do ritmo precisa estar enviado por inteiro até o prazo dele. | Fernanda, mensal com intervalo livre, envia de 01/12 a 10/12 e de 11/12 a 31/12; dezembro fica em dia se os 2 saem até o prazo de dezembro. | Obrigatório |
| RN895 | O ritmo A cada lançamento não aceita intervalo livre. | Trocar o ritmo de um grupo para A cada lançamento desliga o intervalo livre do grupo. | Obrigatório |
| RN896 | Uma regra de ritmo nova vale a partir do 1º dia do próximo período do ritmo novo; o envio feito antes não muda. | Na quinta, 03/12/2026, o padrão passa a Mensal: a regra vale a partir de 01/01/2027. | Obrigatório |
| RN897 | O "Grupo que vale" escolhido para uma pessoa define o ritmo e o aprovador dela, pela regra do grupo escolhido. | Comercial escolhido para Caio: ritmo diário e aprovador Eduardo. | Obrigatório |
| RN898 | O envio complementar é um envio novo, com o intervalo de um período que já tem envio ativo, com os lançamentos Não enviados que entraram no período depois do envio. | Lançamento de 18/11 feito depois da aprovação da semana de 16/11 vai num envio complementar de 16/11 a 22/11. | Obrigatório |
| RN899 | Os alertas "Dia de trabalho sem lançamento" e "Acima da jornada", do épico "6. Envio semanal e aprovação", não valem para envio de 1 lançamento nem para envio complementar. | Envio complementar de 1 lançamento de 50 min, num período de 40 h de jornada, não tem alerta de dia vazio. | Obrigatório |

Ritmo de cada pessoa (RN890), da camada de cima para a de baixo:

| Linha | Exceção de ritmo da pessoa | Regras de ritmo dos grupos da pessoa | Padrão do workspace | Ritmo e intervalo livre |
|---|---|---|---|---|
| 1 | com exceção | (não conta) | (não conta) | os da exceção |
| 2 | sem exceção | 1 ou mais grupos, com a mesma regra | (não conta) | os do grupo |
| 3 | sem exceção | 2 ou mais grupos, com regras diferentes, com "Grupo que vale" | (não conta) | os do grupo escolhido |
| 4 | sem exceção | 2 ou mais grupos, com regras diferentes, sem "Grupo que vale" | (não conta) | o ritmo mais curto dos grupos (RN892); intervalo livre só se cada um desses grupos tem intervalo livre |
| 5 | sem exceção | nenhum grupo com regra | Diário, Semanal, Mensal ou A cada lançamento | os do padrão |
| 6 | sem exceção | nenhum grupo com regra | Não definido | sem ritmo: intervalo livre, sem prazo |

## Padrão de qualidade

| Tema | O que se espera |
|---|---|
| Idiomas | Cada texto existe em português, inglês e espanhol, com plural e número do dicionário de textos. Nenhum texto estoura o espaço. |
| Temas | A tela funciona em cada tema do produto, só com as cores do tema. Texto com contraste de 4,5:1. |
| Chamada à API | Carregamento no controle clicado, esqueleto enquanto a lista carrega e aviso de erro com "Tentar de novo". Depois de cada alteração, a tela recarrega o dado. |
| Avisos | Cada alteração mostra um toast de confirmação, e cada erro mostra um aviso. O texto de cada um está no protótipo. |
| Animação | Entrada, hover, troca de estado e abertura de modal seguem o padrão de animação do produto. Com `prefers-reduced-motion`, nada anima. |
| Acessibilidade | Botão só de ícone e caixa de marcar com nome acessível, modal com título e descrição, foco visível no teclado. |
| Visual | Medida, cor, espaçamento, ícone e texto seguem o protótipo, no computador e no celular. Ação clicável fora de texto corrido é botão com borda ou fundo. Texto sem travessão. |
| Documentação | A documentação de suporte cobre a funcionalidade antes do lançamento. |

## Glossário

| Termo | O que é | Nome na tela |
|---|---|---|
| Ritmo | De quanto em quanto tempo a pessoa envia o tempo: Diário, Semanal, Mensal ou A cada lançamento | "Ritmo" |
| Intervalo livre | A pessoa escolhe o intervalo de cada envio; o ritmo vira o prazo | "Intervalo livre" |
| Período por enviar | Período do ritmo que já começou e tem lançamento Não enviado da pessoa | "períodos por enviar" |
| Tipo do envio | Dia, Semana, Mês, Lançamento ou Intervalo, pelo intervalo do envio | "Dia", "Semana", "Mês", "Lançamento", "Intervalo" |
| Envio complementar | Envio novo num período que já tem envio ativo, com os lançamentos que entraram depois | "Complementar" |
| Grupo que vale | O grupo que o owner escolhe para a pessoa em 2 ou mais grupos com regras diferentes | "Grupo que vale" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P890 | Qual cliente pediu ritmo diferente do semanal, e qual ritmo? O protótipo tem os 4 sem caso de uso medido. | produto | Ritmo sem cliente pode sair da 1ª entrega |
| P891 | O ritmo quinzenal entra? | produto | Entra a opção Quinzenal, com o período e o prazo próprios |
| P892 | No ritmo A cada lançamento, o aprovador revisa 1 envio por lançamento. Isso cabe no volume de um workspace grande? | produto | Entra o agrupamento dos envios de 1 lançamento na fila, ou o ritmo sai |
| P893 | A semana começa sempre na segunda? | produto | Entra o dia de início da semana nas Configurações |
| P894 | Qual é a regra de lançamento: todos os workspaces de uma vez ou por liberação? | produto | Entra a linha "Regra de lançamento" no cabeçalho |
| S890 | O workspace que já usa o envio semanal do épico 6 começa com o padrão Semanal, sem intervalo livre, sem regra por grupo e sem exceção. | produto | Com outro valor inicial, o ritmo das pessoas muda no dia da entrega |
