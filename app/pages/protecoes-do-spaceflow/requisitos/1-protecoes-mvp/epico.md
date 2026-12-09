# Épico: Proteções do Spaceflow (MVP)

**Problema:** hoje não existe lugar para dizer quanto um fluxo do Spaceflow pode rodar. A documentação admite rajada por item, autodisparo, ciclo entre fluxos e Timer sobreposto, e a única proteção é conselho. Quando algo dá errado em volume, a aba Execuções só mostra Completo, Erro ou Em andamento, sem dizer o que foi segurado ou cortado.

**Proposta:** o editor do fluxo ganha a aba Proteções, depois de Execuções, só de configuração, com as regras essenciais: limite de execuções por minuto, limite de execuções ao mesmo tempo, mudanças feitas por fluxos que não disparam o fluxo, parada da cadeia de disparos, pausa depois de erros seguidos e aviso ao dono. O que passa do limite espera na fila, e a aba Execuções mostra os status Na fila e Interrompida com o motivo. Salvar as proteções não cria versão do fluxo. Antes de qualquer bloqueio, o disparo passa a ler os fluxos de um cache, sem consultar o banco.

**Onde vale:** o editor de cada fluxo (Configurações › Estrutura › Spaceflow › um fluxo, `/workspaces/<ws>/settings/data/workflows/<id>`), na aba nova Proteções e na aba Execuções; o disparo de cada fluxo.

**Protótipo:** https://pernalombr4.github.io/prototipos/protecoes-do-spaceflow/, aprovado em 24/10/2026. Na barra de baixo, "Protótipo · versão" > "MVP" mostra este épico; "Cenário" troca entre Proteção agindo, Fluxo novo, Fluxo que já existia, Pausado por erros, Sem permissão e Erro ao salvar; "Gatilho" troca o gatilho do fluxo. Os textos em português, inglês e espanhol estão no alternador de idioma do protótipo. A barra de baixo é ferramenta de revisão e não entra no produto.

**Fora do escopo:** as regras da versão completa, que são do épico "Proteções do Spaceflow (versão completa)": o período do limite, o destino do excesso, o horário definido, a vaga por item, o prazo na fila, o Timer sobreposto, os disparos repetidos, os ciclos encontrados e o aviso no canvas, o tempo máximo, o custo de IA, os destinatários e a frequência dos avisos e os status Ignorada e Retida. Também ficam de fora a casca da tela, o canvas, as abas Versões, Comentários e Logs, o modal dos nós, a lista de fluxos em Configurações › Estrutura › Spaceflow e a cota de en-credits da conta.

**Prioridade e relevância** (nas tarefas, entre parênteses no fim de cada requisito): a prioridade é Essencial, Importante ou Desejável. A relevância diz o que o dev pode deixar de fazer: Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer, conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Cache dos fluxos no disparo](parte-1-cache-dos-fluxos.md) | O disparo lê os fluxos de um cache, sem consultar o banco, e confere as proteções nesse cache | | Sem o cache, cada proteção seria mais uma consulta ao banco em cada disparo |
| [2. Aba Proteções e salvar](parte-2-aba-protecoes-e-salvar.md) | A aba, os grupos, uma regra por linha, o topo fixo com Salvar e Descartar, a validação, a somente leitura e o valor inicial de cada proteção | | É a base: as partes 4 a 8 põem as regras nesta aba |
| [3. Na fila e Interrompida na aba Execuções](parte-3-status-na-aba-execucoes.md) | Os status Na fila e Interrompida com ícone e motivo, a espera por pessoa e o filtro por status | | As partes 4 a 7 geram execuções com estes status |
| [4. Volume de disparos](parte-4-volume-de-disparos.md) | O limite de execuções por minuto, com o excesso na fila | 1, 2 e 3 | É a proteção contra rajada, o caso mais comum |
| [5. Execuções ao mesmo tempo](parte-5-execucoes-ao-mesmo-tempo.md) | O limite de execuções em andamento, sem contar a espera por pessoa | 1, 2 e 3 | Usa a mesma fila da parte 4 |
| [6. Repetição sem fim](parte-6-repeticao-sem-fim.md) | Mudanças e e-mails feitos por fluxos que não disparam o fluxo, e a parada da cadeia de disparos | 1, 2 e 3 | Pede a origem da gravação e do e-mail no motor de gatilho |
| [7. Pausa depois de erros seguidos](parte-7-pausa-depois-de-erros.md) | A pausa do fluxo depois de N erros seguidos, a faixa de fluxo pausado e o retomar | 1, 2 e 3 | Guarda os disparos na fila da parte 4 |
| [8. Aviso ao dono do fluxo](parte-8-aviso-ao-dono.md) | O e-mail e o sino ao dono quando a proteção pausa o fluxo ou interrompe uma cadeia | 2, 6 e 7 | Avisa os eventos das partes 6 e 7 |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN001 | As proteções pertencem ao fluxo e não fazem parte das versões dele. Uma proteção salva vale a partir da próxima execução. | O fluxo está na v2.3.0; o limite muda de 60 para 30 por minuto; a versão continua 2.3.0 e as execuções seguintes já obedecem a 30. | Obrigatório |
| RN002 | Um disparo segurado por uma proteção não pode sumir sem registro: cada um vira uma execução com o status da RN007. | 80 itens criados no mesmo minuto com limite de 60: 60 execuções começam e 20 aparecem "Na fila". | Obrigatório |
| RN003 | Uma execução em espera por pessoa não conta no limite de execuções ao mesmo tempo. Espera por pessoa é a execução parada num Formulário, numa Aprovação, numa Tarefa, num Iniciar Fluxo manual ou num Atraso. | Limite 10, com 6 execuções paradas numa Aprovação: até 10 outras podem rodar. | Obrigatório |
| RN004 | Uma execução pertence a uma cadeia de disparos quando foi disparada por uma gravação de item, um e-mail enviado, um Iniciar Fluxo ou uma chamada ao webhook feita por outra execução de Spaceflow. O nível da execução é a posição dela na cadeia. | O fluxo A grava em Contratos, o que dispara B (nível 2); B inicia C pelo Iniciar Fluxo (nível 3). | Obrigatório |
| RN005 | A contagem de erros seguidos de um fluxo volta a zero quando uma execução dele termina com o status Completo. | Erro, erro, Completo, erro: a contagem está em 1. | Obrigatório |
| RN006 | A tabela a seguir define o valor inicial de cada proteção. Política: Única. | Linha 3: um fluxo criado antes da funcionalidade não ganha limite de execuções ao mesmo tempo. | Obrigatório |
| RN007 | A tabela a seguir define o status da execução segurada por situação. Política: Única. | Linha 4: execução que passa de 10 níveis na cadeia termina "Interrompida". | Obrigatório |
| RN008 | Só um membro com permissão de editar o fluxo pode alterar as proteções e retomar o fluxo pausado. | Um membro que só vê o fluxo abre a aba Proteções em somente leitura. | Obrigatório |

**RN006: valor inicial de cada proteção**

| Linha | Proteção | Fluxo criado depois da funcionalidade | Fluxo que já existia |
|---|---|---|---|
| 1 | Limitar execuções | ligada, 60 por minuto | desligada |
| 3 | Limitar execuções em andamento | ligada, 10 | desligada |
| 4 | Ignorar mudanças feitas por fluxos (Ações de Itens) e Ignorar e-mails enviados por fluxos (E-mail recebido) | ligada | ligada |
| 5 | Parar a cadeia de disparos | ligada, 10 níveis | ligada, 10 níveis |
| 6 | Pausar depois de erros seguidos | ligada, 3 erros | desligada |
| 7 | Avisar o dono do fluxo | ligada | ligada |

**RN007: status da execução segurada**

| Linha | Situação | Status | Motivo escrito na execução |
|---|---|---|---|
| 1 | Passou do limite por minuto, com o excesso indo para a fila | Na fila | "Limite de execuções por período" |
| 2 | Todas as vagas de execução estão ocupadas, com a nova esperando a vez | Na fila | "Esperando vaga" |
| 3 | O fluxo está pausado, com os disparos guardados | Na fila | "Guardada com o fluxo pausado" |
| 4 | A cadeia passou do número de níveis | Interrompida | "A cadeia passou de <N> disparos encadeados" |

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
| P3 | Os valores iniciais da RN006 (60 por minuto, 10 ao mesmo tempo, 10 níveis, 3 erros) vieram do mercado, sem medição no ENSPACE: confirmar se servem. | produto, com dados de uso | A coluna "Fluxo criado depois da funcionalidade" da RN006. |
| P4 | O disparo Manual conta no limite por minuto e no limite de execuções ao mesmo tempo? | produto | As partes 4. Volume de disparos e 5. Execuções ao mesmo tempo ganham exceção para o Manual. |
| P7 | O que acontece com as execuções Na fila e Retidas quando o fluxo é desativado ou excluído? | produto | Novo RF para o fluxo desativado. |
