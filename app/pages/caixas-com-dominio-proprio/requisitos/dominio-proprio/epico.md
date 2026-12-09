# Épico: Caixas de e-mail com domínio próprio

**O que é:** o workspace cadastra o próprio domínio, cria no DNS os registros que o ENSPACE gera e, com o domínio
verificado, cria caixas que enviam com o endereço do cliente. Uma dessas caixas pode ser o remetente padrão do
workspace, e o nó E-mail do Spaceflow ganha o campo Remetente, que escolhe a caixa do nó. Nenhum e-mail sai com um
remetente que ninguém escolheu: com o domínio não verificado, o envio para e avisa. Tudo aqui é back-end novo ou
alterado e tela nova.

**Onde vale:** Configurações › E-mails › Domínios (tela nova, com a gaveta e a página do domínio); Configurações ›
E-mails › Caixas de E-mail (o modal de criar, a lista, a gaveta e a página da caixa); o nó E-mail no editor do
Spaceflow; o envio de e-mail do workspace.

**Protótipo:** https://pernalombr4.github.io/prototipos/caixas-com-dominio-proprio/, aprovado em 09/12/2026, nas telas
"Domínios", "Caixas de E-mail" e "Nó E-mail no Spaceflow" da barra do protótipo. O protótipo mostra os textos em
português, inglês e espanhol, pelo seletor de idioma.

**Fora do escopo:**
- receber pelo MX do domínio apontando para o ENSPACE: a caixa recebe por encaminhamento;
- escolher a caixa no e-mail escrito à mão no item, que é do card "[COMUNICAÇÃO NO WORKSPACE] Enviar e-mail pelas Caixas de E-mail do workspace";
- o "Usar Remetente por Domínio" do Modelo de E-mail, que continua como está;
- restringir quais caixas cada pessoa usa no nó.

**Relevância** (coluna das tarefas): Obrigatório, o dev faz. Desejável, o dev faz; se achar melhor não fazer,
conversa com produtos antes. Opcional, o dev pode não fazer quando o esforço é grande para o ganho.

## As partes

| Parte | O que entrega | Depende de | Por que nesta ordem |
|---|---|---|---|
| [1. Domínios do workspace](parte-1-dominios-do-workspace.md) | A entrada Domínios no menu, a lista, adicionar com os registros gerados e excluir | | É a base: sem domínio, nada envia |
| [2. Registros de DNS e verificação](parte-2-registros-e-verificacao.md) | A gaveta e a página do domínio com os registros, a cópia, a verificação manual e a de 24 em 24 horas e o aviso de falha | 1 | Leva o domínio a Verificado |
| [3. Caixa no domínio próprio](parte-3-caixa-no-dominio-proprio.md) | A caixa criada no domínio do cliente, o encaminhamento, a coluna Envio, a aba Recebimento e envio e as caixas do domínio | 1 e 2; o épico "Caixas de E-mail na lista padrão de Configurações" | A caixa só envia com o domínio verificado |
| [4. Remetente padrão do workspace](parte-4-remetente-padrao.md) | A caixa padrão do workspace, escolhida na linha e no formulário, e o aviso quando o domínio dela cai | 3 | O padrão é uma caixa que envia |
| [5. Remetente no nó E-mail](parte-5-remetente-no-no.md) | O campo Remetente do nó, o aviso de domínio não verificado, o envio que para em vez de trocar o remetente e as respostas que voltam para o item | 3 e 4 | O nó escolhe a caixa ou segue o padrão |

## Regras de negócio comuns (RN)

| ID | Regra | Exemplo | Relevância |
|---|---|---|---|
| RN951 | O estado de um domínio sai da última conferência dos registros, pela tabela RN951 abaixo. Política: Única. | Linha 3: o `s2._domainkey` sumiu do DNS depois de verificado; o domínio passa a Falhou. | Obrigatório |
| RN952 | Uma caixa só envia quando o domínio dela está Verificado. A caixa no domínio do ENSPACE só recebe. | `prazos@avisos.empresa.com.br`, com o domínio em Falhou, recebe e não envia. | Obrigatório |
| RN953 | Um e-mail não pode sair com um remetente diferente do que o envio escolheu: com o domínio do remetente fora de Verificado, o envio não sai. | O nó com a caixa Prazos, de domínio com falha, não envia pelo remetente do ENSPACE no lugar. | Obrigatório |
| RN954 | O remetente de cada envio sai da ordem da tabela RN954 abaixo. Política: a 1ª linha que vale decide. | O nó sem caixa escolhida, com a caixa Contratos como padrão, envia por `contratos@`. | Obrigatório |
| RN957 | O ENSPACE confere os registros de cada domínio quando o domínio é adicionado, quando alguém pede a verificação e a cada 24 horas, também nos domínios verificados. | O domínio verificado às 06:00 é conferido de novo às 06:00 do dia seguinte. | Obrigatório |

**RN951, o estado do domínio:**

| Linha | Na última conferência | Estado |
|---|---|---|
| RN951.1 | os 3 registros de autenticação do envio foram encontrados | Verificado |
| RN951.2 | algum dos 3 registros de autenticação do envio nunca foi encontrado | Pendente |
| RN951.3 | algum dos 3 registros de autenticação do envio, encontrado numa conferência anterior, não foi encontrado ou mudou de valor | Falhou |

**RN954, o remetente do envio:**

| Linha | Se... | O remetente é |
|---|---|---|
| RN954.1 | o nó E-mail escolheu uma caixa | a caixa do nó |
| RN954.2 | o envio não escolheu caixa e o workspace tem remetente padrão | o remetente padrão |
| RN954.3 | nenhuma linha acima vale | o remetente do ENSPACE |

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
| Domínio próprio | O que vem depois do @ nos endereços do cliente, cadastrado no workspace | "Domínio" |
| Registros de DNS | Os registros que o ENSPACE gera para o domínio e que a TI do cliente cria no DNS: 3 de autenticação do envio e 1 de DMARC | "Registros de DNS" |
| Endereço de encaminhamento | O endereço interno, no domínio do ENSPACE, para onde o servidor de e-mail do cliente encaminha o que chega na caixa | "Encaminhar para" |
| Remetente padrão | A caixa que envia quando o envio não escolhe outra | "Remetente padrão" |
| Remetente do ENSPACE | O endereço do ENSPACE que envia quando não há caixa escolhida nem padrão | "Remetente do ENSPACE" |

## Em aberto

| ID | Pergunta ou suposição | A quem perguntar ou o que confirma | O que muda conforme a resposta |
|---|---|---|---|
| P1 | Com o domínio do remetente padrão fora de Verificado, a notificação do sistema sai pelo remetente do ENSPACE, como no protótipo, ou também para? | Produtos | Parar protege o remetente, mas a pessoa deixa de receber aviso de tarefa e prazo |
| P2 | A caixa no domínio do ENSPACE continua só recebendo, ou passa a enviar como `<nome>@box.enspace.io`? | Produtos | Enviando, ela entra no remetente padrão e no nó sem domínio próprio |
| P5 | O domínio se autentica na conta do provedor de envio do ENSPACE (1 conta por workspace) ou na conta do cliente, pela integração SendGrid que existe? | Dev do back | Na conta do cliente, o workspace sem a integração instalada não tem a tela; na do ENSPACE, o ENSPACE cuida da cota e da reputação |
| P8 | Este épico e o card "[COMUNICAÇÃO NO WORKSPACE] Enviar e-mail pelas Caixas de E-mail do workspace" dividem o envio pela caixa. Saem juntos, ou este vem antes? | Produtos | Define em qual card mora o envio pela caixa |
| S1 | Os eventos do Histórico da caixa (domínio verificado, domínio com falha, escolha como remetente padrão) pedem que o back registre cada evento com a data e quem fez. | Dev do back | Sem o registro, o Histórico mostra só a criação e o último e-mail recebido |
| S2 | O DMARC não muda o estado do domínio: ele é recomendado, e o domínio fica Verificado sem ele. | Dev do back | Com o DMARC obrigatório, a RN951 passa a contar 4 registros |
