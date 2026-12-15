# Épico: Proteções do Spaceflow (versão completa)

**Problema:** o MVP das proteções cobre só o essencial: o limite é por minuto, o excesso sempre espera na fila e o aviso vai só ao dono. Quem configura um fluxo ainda não escolhe ignorar ou reter o excesso, não evita o disparo repetido de webhook, e-mail ou edição, não vê o nó que fecha um ciclo, não limita o gasto de IA nem decide quem recebe os avisos.

**Proposta:** a aba Proteções ganha as regras da versão completa: o período do limite (segundo, minuto, hora ou dia), o destino do excesso (fila, ignorar ou reter), o horário definido, a vaga por item, o prazo na fila, o Timer sobreposto, os disparos repetidos, os ciclos encontrados com o aviso no canvas, o tempo máximo, o custo de IA, os avisos com destinatários, frequência e eventos, e o dono do fluxo, que se transfere e muda de mão quando o dono sai do workspace. Cada campo de tempo tem a unidade escolhida pela pessoa. A aba Execuções ganha os status Ignorada e Retida e a decisão em lote das retidas, que expiram em 7 dias sem decisão.

**Depende de:** o épico "Proteções do Spaceflow (MVP)": a aba Proteções com o salvar, o cache dos fluxos no disparo, a fila e os status Na fila e Interrompida na aba Execuções.

**Onde vale:** o editor de cada fluxo (Configurações › Estrutura › Spaceflow › um fluxo, `/workspaces/<ws>/settings/data/workflows/<id>`), nas abas Proteções, Execuções e Editor (o card do nó no canvas); o disparo de cada fluxo; a remoção de membro em Gestão de Membros e as configurações do workspace (parte 10).

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, aprovado em 24/10/2026. Na barra de baixo, "Protótipo · versão" > "Completa" mostra este épico; "Gatilho" troca o gatilho do fluxo e mostra as regras de cada um (Ações de Itens, Webhook, E-mail recebido, Timer, Manual); "Cenário" troca entre Proteção agindo, Fluxo novo, Fluxo que já existia, Pausado por erros, Sem permissão e Erro ao salvar. Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra de baixo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** a casca da tela; o canvas, exceto o rodapé do card do nó que fecha um ciclo; as abas Versões, Comentários e Logs; o modal dos nós; a lista de fluxos em Configurações › Estrutura › Spaceflow; a cota de en-credits da conta; a retentativa automática por fluxo.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Índice, restaurar recomendadas e unidade de tempo](parte-1-indice-restaurar-e-unidade.md) | O índice "Nesta página", o botão "Restaurar recomendadas" e a unidade de tempo de cada campo de tempo | | É a base: as partes 4, 5 e 7 usam a unidade de tempo |
| [2. Ignoradas e retidas na aba Execuções](parte-2-ignoradas-e-retidas.md) | Os status Ignorada e Retida com os filtros, e liberar ou descartar as retidas, em lote e na linha | | As partes 3, 4, 5, 7 e 8 geram execuções com estes status |
| [3. Volume: período, destino do excesso e horário](parte-3-volume-periodo-destino-e-horario.md) | O período do limite, o destino do excesso (fila, ignorar ou reter) e o horário definido | 2 | Completa o limite de execuções do MVP |
| [4. Execuções ao mesmo tempo: limite cheio, item, prazo e Timer](parte-4-execucoes-ao-mesmo-tempo.md) | O que fazer com o limite cheio, uma execução por item, o prazo na fila e o Timer com a execução anterior em andamento | 1 e 2 | Completa o limite de execuções em andamento do MVP |
| [5. Disparos repetidos](parte-5-disparos-repetidos.md) | A chamada repetida do webhook, as edições seguidas do mesmo item, o disparo de novo pelo mesmo item e o e-mail repetido | 1 e 2 | Grupo novo, por gatilho |
| [6. Ciclos encontrados e aviso no canvas](parte-6-ciclos-encontrados.md) | O nó que pode disparar o próprio fluxo, na aba Proteções e no rodapé do card do nó | | Usa as regras de repetição sem fim do MVP |
| [7. Disparos durante a pausa e tempo máximo](parte-7-pausa-e-tempo-maximo.md) | A escolha do que fazer com os disparos durante a pausa e o tempo máximo de uma execução | 1 e 2 | Completa o grupo Tempo e erros do MVP |
| [8. Custo de IA](parte-8-custo-de-ia.md) | O teto de en-credits por execução e por dia, e o que fazer ao chegar no teto | 2 | Grupo novo; a pergunta sobre o teto não segura as outras partes |
| [9. Avisos: quem recebe, quando e o que gera aviso](parte-9-avisos.md) | Os destinatários, a frequência e os eventos que geram aviso | | Completa o aviso ao dono do MVP |
| [10. Dono do fluxo e saída do membro](parte-10-dono-e-saida-do-membro.md) | O dono do fluxo com "Transferir", o responsável padrão do workspace e o que acontece quando o dono sai | 9 | Usa "Quem recebe" da parte 9 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN006 | A tabela a seguir define o valor inicial de cada proteção. Política: Única. | Linha 3: um fluxo criado antes da funcionalidade não ganha limite de execuções ao mesmo tempo. | Desejável |
| RN007 | A tabela a seguir define o status da execução segurada por situação. Política: Única. | Linha 4: execução que passa de 10 níveis na cadeia termina "Interrompida". | Desejável |
| RN008 | Só um membro com permissão de editar o fluxo pode alterar as proteções, retomar o fluxo pausado e liberar ou descartar execuções retidas. | Um membro que só vê o fluxo abre a aba Proteções em somente leitura. | Obrigatório |
| RN009 | O limite por dia conta da meia-noite à meia-noite, no fuso do workspace. | Workspace no fuso de Brasília: o limite volta a 0 às 00:00 de Brasília. | Desejável |
| RN010 | Um disparo que chega fora da janela de horário do fluxo espera na fila até a janela abrir. | Janela de segunda a sexta, das 08:00 às 18:00: um item criado no sábado às 10:00 roda na segunda às 08:00. | Opcional |
| RN012 | Cada fluxo tem 1 dono. O dono começa como quem criou o fluxo e muda quando alguém transfere o fluxo (parte 10). Os avisos de "Avisar o dono do fluxo" vão para o dono atual. | Marina cria o fluxo e transfere para Rafael: o aviso seguinte vai para Rafael. | Desejável |

**RN006: valor inicial de cada proteção**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 1 | Limitar execuções | ligada, 60 por minuto | desligada |
| 3 | Limitar execuções em andamento | ligada, 10 | desligada |
| 4 | Ignorar mudanças feitas por fluxos (Ações de Itens) e Ignorar e-mails enviados por fluxos (E-mail recebido) | ligada | ligada |
| 5 | Parar a cadeia de disparos | ligada, 10 níveis | ligada, 10 níveis |
| 6 | Pausar depois de erros seguidos | ligada, 3 erros | desligada |
| 7 | Avisar o dono do fluxo | ligada | ligada |
| 8 | Teto de IA por execução | ligada, 50 en-credits | desligada |
| 9 | Demais proteções da versão completa | desligadas | desligadas |

**RN007: status da execução segurada**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 1 | Passou do limite do período, com o excesso indo para a fila | Na fila | "Limite de execuções por período" |
| 2 | Todas as vagas de execução estão ocupadas, com a nova esperando a vez | Na fila | "Esperando vaga" |
| 3 | O fluxo está pausado, com os disparos guardados | Na fila | "Guardada com o fluxo pausado" |
| 4 | A cadeia passou do número de níveis | Interrompida | "A cadeia passou de <N> disparos encadeados" |
| 5 | Passou do limite, com o excesso ignorado | Ignorada | "Limite de execuções por período" |
| 6 | Disparo repetido ou juntado com uma edição seguinte | Ignorada | "Disparo repetido" ou "Juntada com a edição seguinte do mesmo item" |
| 7 | Ficou na fila além do prazo | Ignorada | "Expirou na fila" |
| 8 | Passou do limite, com o excesso retido | Retida | o limite que reteve |
| 9 | Chegou no teto de IA, com a opção de pedir aprovação | Retida | "Teto de en-credits por execução" |
| 10 | Passou do tempo máximo | Interrompida | "Passou do tempo máximo" |
| 11 | Substituída por uma execução mais nova | Interrompida | "Substituída por uma execução mais nova" |
| 12 | Disparo chegou fora da janela de horário | Na fila | "Fora do horário permitido" |
| 13 | Ficou retida 7 dias sem decisão | Ignorada | "Expirou sem decisão" |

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

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P2 | Quais as faixas de cada número (mínimo e máximo)? O protótipo usa: tempo 1 a 999 na unidade escolhida; en-credits 1 a 100.000. | produto e time técnico | A validação de cada campo novo. |
| P3 | O valor inicial do teto de IA por execução (50 en-credits) veio do mercado, sem medição no ENSPACE: confirmar se serve. | produto, com dados de uso | A linha 8 da RN006. |
