# Pesquisa: enviar e-mail pelo domínio próprio do cliente

**Como foi feito:** 10 produtos, em 2026-12-08, pela documentação pública e pela central de ajuda oficial. No
Twenty, também pelo código aberto (branch principal, que pode estar à frente da versão publicada). monday e ClickUp
bloqueiam a leitura automática; li essas páginas pelo navegador, sem login. Nenhum produto foi usado por
dentro: a rodada não abriu conta. Os 2 mais próximos para uma rodada por dentro: Twenty (tela de domínio) e
Intercom (remetente só autenticado). Sem prints de referência por isso. Onde a documentação não diz, o texto diz.

## Resumo

| Produto | Domínio com DNS | Recebe no endereço | Remetente padrão | Remetente na automação | Domínio não verificado |
|---|---|---|---|---|---|
| Twenty | Sim: DKIM, MX e TXT de retorno, DMARC | Sim, por encaminhamento | Não documentado | Conta escolhida na etapa | Bloqueia o envio com erro |
| HubSpot | Sim: DKIM, SPF, DMARC | Sim, canal de equipe | Sim, por e-mail de marketing | O do e-mail que a automação dispara | Troca o remetente em silêncio |
| Zendesk | Sim: SPF, DKIM, TXT de verificação | Sim, por encaminhamento | Sim, "Default" | Endereço em que o ticket chegou, ou o padrão | Envia "via zendesk.com" |
| Intercom | Sim: DKIM, return-path, DMARC | Sim, por encaminhamento | Sim, "Sending address" | "From" de cada mensagem | O endereço nem aparece para escolha |
| monday | Só no monday campaigns: DKIM | Não | Endereço criado no domínio | Gmail ou Outlook conectado | "Pending", não gera remetente |
| Pipefy | Não: SMTP do cliente | Não (a resposta volta ao card) | Sim: o 1º endereço | Campo do modelo | Sem verificação |
| ClickUp | Não: conta conectada | Pela própria conta | Não | Conta escolhida na automação | Conta caída desativa a automação |
| Notion | Não: Gmail | Não | Não | Gmail de quem criou | Conexão inválida pausa a automação |
| n8n | Não: credencial SMTP | Não | Não | "From Email" livre | Sem verificação |
| Zapier | Não: zapiermail.com | Não | Fixo da Zapier | Só nome e reply-to | Não se aplica |

## Os 5 obrigatórios

| Produto | Como resolve | Serve | Não serve |
|---|---|---|---|
| **Notion** | A ação "Send mail to" envia pelo Gmail de quem configura; conexão inválida pausa a automação e avisa | Pausar e avisar em vez de enviar por outro caminho; "Send replies to" separado | Sem domínio, caixa ou padrão |
| **Twenty** | Settings › Communication: canal com endereço compartilhado; recebe por encaminhamento para `@inbound.twenty.com` (botão Copy); "Sending domain" com grupos de registros (Domain authentication, DMARC policy, Unsubscribe link), cada um com estado (Pending, Verified, Temporary Failure, Failed); "Check verification" e reconferência agendada; o servidor recusa o envio de domínio não verificado com erro que nomeia endereço e domínio | Registros por finalidade, cada grupo com estado; botão mais reconferência automática; bloqueio sem troca; receber por encaminhamento | Sem remetente padrão; o erro só aparece na execução, sem aviso na etapa |
| **ClickUp** | Conta Gmail, Outlook ou IMAP conectada; cada automação guarda 1 conta; conta sem autorização desativa a automação | Remetente escolhido na etapa; permissão para cadastrar e para enviar | Depende de credencial de uma pessoa; desativa a automação inteira |
| **monday.com** | Só o monday campaigns: Add domain, registro DKIM com copiar, "Verify", estado Pending ou Verified; remetentes criados no domínio verificado, que não recebem | Domínio verificado 1 vez, vários endereços nele; remetente só nasce em domínio verificado | O endereço não recebe; a automação comum usa a caixa pessoal |
| **Pipefy** | Custom Email por SMTP do cliente (host, porta, usuário, senha, sem 2 fatores, IP liberado); o 1º endereço vira o padrão; a resposta volta ao card | Padrão sem passo a mais; resposta volta ao registro | SMTP com senha; nenhum estado de verificação |

## As referências do problema

| Produto | Como resolve | Serve | Não serve |
|---|---|---|---|
| **HubSpot** | Domains & URLs › Email Sending › Connect sending domain; tabela Host e Required data com Copy; "Sign in with" o provedor de DNS; estados Not, Partially e Authenticated; domínio não autenticado envia trocando o remetente para domínio da HubSpot | "Parcialmente autenticado"; aviso para juntar o SPF ao registro que existe | A troca silenciosa é o que o ponto 5 evita |
| **Zendesk** | Manage support addresses; recebe por encaminhamento com e-mail de teste; SPF, TXT de verificação e DKIM; verificação por item com erro nomeado ("SPF doesn't include Zendesk Support"); "Make default" só para endereço verificado | Erro que diz qual registro corrigir; só verificado vira padrão; responder pelo endereço em que chegou | Envio "via zendesk.com"; outro remetente só por app |
| **Intercom** | Domains & addresses; recebe por encaminhamento obrigatório; autentica por Entri ou à mão (DKIM, return-path, DMARC); "Unauthenticated" até autenticar; "Sending address" escolhe entre os autenticados; aviso de entrega para pessoas escolhidas | A lista só mostra remetente autenticado; prévia do remetente no editor; aviso de entrega | Remetente gravado em cada mensagem: trocar o padrão não muda as antigas |
| **n8n** | Nó Send Email com credencial SMTP e "From Email" livre | Nada | Aceita qualquer remetente sem conferir o domínio |
| **Zapier** | Send Outbound Email de `zapiermail.com`; só nome e reply-to mudam | É o estado do workspace antes do domínio: remetente da plataforma com nome e reply-to do cliente | Remetente fixo |

## O padrão que todos seguem

Entre os que verificam domínio (Twenty, HubSpot, Zendesk, Intercom e monday campaigns):

1. **Domínio primeiro, remetente depois.** O endereço só vira remetente com o domínio verificado.
2. **Tabela de registros com tipo, nome e valor, e copiar em cada valor.**
3. **DKIM por CNAME é o registro central;** DMARC entra como TXT recomendado.
4. **Verificar de novo, com aviso de espera** (de 20 minutos a 72 horas).
5. **Estados curtos e com cor:** pendente, verificado, falhou.
6. **Receber é por encaminhamento, não por MX.** O cliente encaminha a caixa que já tem para um endereço interno.
7. **Padrão escolhido entre os verificados.**
8. **Configuração automática do DNS como atalho opcional**, sempre com o caminho manual ao lado.

## O que nenhum deles faz

1. **Caixa nova no domínio com MX apontando para a plataforma.** Todos recebem por encaminhamento.
2. **Estado do domínio do remetente dentro da etapa da automação.** Intercom esconde, Twenty falha na execução,
   ClickUp e Notion desativam, HubSpot troca.
3. **O que acontece com automação já publicada quando o domínio cai depois.**
4. **A regra "etapa sem remetente segue o padrão atual".** No Intercom, cada mensagem guarda o seu.
5. **A lista, junto do domínio, do que usa aquele remetente.**
6. **A consequência de cada registro em linguagem simples**, para quem passa o pedido à TI.

O protótipo propõe os itens 2 a 6. O item 1 fica com o padrão do mercado: encaminhamento.

## Fontes

- Twenty: docs.twenty.com/user-guide/calendar-emails/capabilities/email-channels e o repositório `twentyhq/twenty`
  (módulos `emailing-domain` do servidor e `emailing-domains` da tela).
- HubSpot: knowledge.hubspot.com, artigos "Manage email authentication in HubSpot", "Verify the email address used to
  send marketing emails", "Understand email sending in HubSpot" e "Connect a team channel to help desk".
- Zendesk: support.zendesk.com, artigos 5279521301914, 4408832543770, 4811307516954, 11010220384154 e 4408884042138.
- Intercom: intercom.com/help, artigos 9744849, 182 e 11183745.
- monday: support.monday.com, artigos 28710055990290 e 360020525560.
- Pipefy: help.pipefy.com, artigos 2704736 e 726710; tópico 1482 da comunidade.
- ClickUp: help.clickup.com, artigos 6312083386903 e 6303747270807.
- Notion: notion.com/help/database-automations e /connect-mail-to-custom-agents.
- n8n: docs.n8n.io, nó Send Email e credencial Send Email. Zapier: help.zapier.com, artigo 8496305915917.

## Rodada 4 · consistência entre telas sem repetição (2026-12-09)

Pesquisa completa no repositório `pesquisa-de-mercado`: `runs/2026-12-09-consistencia-entre-telas/RELATORIO.md`.

- Consistência é cada elemento igual em aparência, comportamento e posição; a tela não precisa ser igual (NN/g,
  Apple HIG, Grudin). Fica igual: casca, cabeçalho, ações, componentes e vocabulário de estado. Muda: título, ícone,
  dado-chave e conteúdo principal (Polaris, Atlassian, Primer, Fiori, OOUX).
- Telas de domínio (Resend, Postmark, SendGrid, Mailgun, SES, Google Workspace, Microsoft 365, HubSpot, Intercom,
  Zendesk, Vercel, Atlassian, Slack): a tabela de registros com copiar, o botão de checagem e o prazo de propagação.
  Nenhuma usa cartão de parceiro nem "X de N etapas".
- Remetente padrão: ação na linha e selo (Zendesk, Gmail, Freshdesk, Microsoft 365). O campo no formulário só no
  HubSpot Help Desk, onde o padrão vale por equipe.
- Página ou painel: página para objeto com várias seções e ações (Carbon, Fluent, GitLab, NN/g, Baymard).
