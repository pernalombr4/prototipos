# Épico: Carteira com uso ilimitado

**O que é:** a carteira de créditos ganha um modo de uso: "Créditos limitados", a regra de hoje, ou "Uso ilimitado". Na
carteira ilimitada, o uso de IA não para por falta de saldo, e cada uso continua debitado e registrado nas transações,
para a cobrança futura pelos planos. Quem administra liga e desliga o modo no admin, e a carteira ilimitada aparece com
o símbolo de infinito. O caso que motiva o épico são os times internos, que hoje param quando o saldo acaba e esperam
uma recarga manual no admin.

**Antes de começar:** validar a proposta com o Raul, porque a lógica de cobrança e os planos ainda estão em construção
com ele (P901).

**Onde vale:** o en-admin: Financeiro › Wallets (a lista e os Detalhes da Carteira) e a tela do workspace; a cobrança
de IA no back.

**Protótipo:** https://pernalombr4.github.io/prototipos/creditos-de-ia-no-admin/, aprovado em 09/12/2026. O protótipo
mostra os textos em português, inglês e espanhol, pelo seletor de idioma.

**Fora do escopo:**
- a cobrança efetiva do consumo da carteira ilimitada, que fica para os planos;
- a aba Cobrança que o cliente vê no workspace;
- a renovação dos créditos de IA pela cota do plano (épico Renovação dos créditos de IA pela cota do plano).

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Regra do uso ilimitado no back](parte-1-regra-do-uso-ilimitado.md) | O modo de uso na carteira, a cobrança de IA que não para por saldo na carteira ilimitada e o modo nas rotas de carteira | | É a base: as telas gravam e mostram o modo que esta parte guarda |
| [2. Liberar e voltar no admin](parte-2-liberar-e-voltar-no-admin.md) | O campo "Uso de créditos" na carteira e a confirmação com o efeito em cada workspace | 1 | Sem a tela, o modo só muda pelo banco |
| [3. Carteira ilimitada nas telas do admin](parte-3-carteira-ilimitada-nas-telas.md) | O infinito na lista de carteiras, nos Detalhes da Carteira e na tela do workspace | 1 | Mostra o que a parte 1 guarda; se entrega junto ou depois da 2 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN901 | Cada carteira tem 1 modo de uso: "Créditos limitados" ou "Uso ilimitado". Toda carteira começa em "Créditos limitados". | Carteira criada hoje fica em "Créditos limitados" até alguém liberar o uso ilimitado. | Obrigatório |
| RN902 | Na carteira em "Uso ilimitado", o uso de IA não é bloqueado por saldo abaixo de 1 crédito. | Carteira de Renata, ilimitada, com saldo -1.284: o uso de IA continua. | Obrigatório |
| RN903 | Na carteira em "Uso ilimitado", cada uso continua debitado e registrado nas transações, e o saldo registrado pode ficar negativo. | Uso de 30 créditos com saldo 10: o saldo registrado passa a -20, e a transação de débito aparece. | Obrigatório |
| RN904 | Depois da troca de modo, o uso de IA de cada workspace da carteira fica: "Não para por saldo" na carteira ilimitada; "Para abaixo de 1 crédito" na limitada com saldo de 1 crédito ou mais; "Para ao passar da cota" na limitada com saldo abaixo de 1 crédito e workspace com plano; "Bloqueado até recarga" na limitada com saldo abaixo de 1 crédito e workspace sem plano. A tabela a seguir mostra os 4 casos. Política: Única. | Linha 4: voltar para limitados com saldo 0 num workspace sem plano bloqueia o uso até a recarga. | Obrigatório |

| Linha | Modo depois da troca | Saldo registrado | Workspace com plano | Uso de IA depois |
|---|---|---|---|---|
| 1 | Uso ilimitado | qualquer | qualquer | "Não para por saldo" |
| 2 | Créditos limitados | 1 crédito ou mais | qualquer | "Para abaixo de 1 crédito" |
| 3 | Créditos limitados | abaixo de 1 crédito | sim | "Para ao passar da cota" |
| 4 | Créditos limitados | abaixo de 1 crédito | não | "Bloqueado até recarga" |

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
| Saldo registrado | O saldo da carteira ilimitada, com os débitos de cada uso; pode ser negativo | Saldo registrado |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P901 | A carteira ilimitada pode conviver com os planos assim? O uso dentro da cota não passa pela carteira; o excedente e o workspace sem plano descontam dela, e com o modo ilimitado nada para por saldo. | Raul | Pode mudar a RN902 e a tabela da RN904 |
| P902 | O saldo registrado continua descontando e pode ficar negativo (RN903)? Ou a carteira ilimitada para de descontar e só registra o uso? | Raul | RN903 e o "Saldo registrado" da parte 3 |
