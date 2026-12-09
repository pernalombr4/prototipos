# Caixas de e-mail com domínio próprio

## A demanda, como veio

Pedido da sessão principal da redatora, em 2026-12-08 (item D4 da lista de desenvolvimentos de um cliente do
setor jurídico). Contexto, literal: "As analistas enviam e-mails do próprio domínio do escritório, e o ENSPACE hoje
só envia pelo domínio dele. Para o ENSPACE absorver esse envio no Spaceflow, a lista de desenvolvimentos ganhou o
item D4: caixas do workspace no domínio do cliente, remetente padrão e escolha da caixa no nó E-mail."

O que o protótipo mostra, decisão da redatora, literal:

1. **Domínios do workspace:** em Configurações › E-mails, cadastrar o domínio do cliente e ver os registros de DNS a
   criar, com o estado de verificação (pendente, verificado, falhou) e o botão de verificar de novo.
2. **Caixa no domínio do cliente:** no modal "Criar Caixa de E-mail" (hoje com Nome, E-mail e Provedor), o Provedor
   passa a listar os domínios verificados do workspace, além do domínio do ENSPACE. A caixa no domínio do cliente
   recebe e envia.
3. **Remetente padrão do workspace:** uma caixa marcada como remetente dos e-mails gerais (notificações, e-mails sem
   caixa escolhida).
4. **Caixa por nó:** o nó E-mail do Spaceflow ganha o campo de remetente: a caixa escolhida no nó sobrepõe o padrão
   do workspace.
5. **Aviso de domínio não verificado:** ao escolher uma caixa de domínio pendente ou que falhou, o nó e a tela
   avisam, e o envio não sai com remetente trocado em silêncio.

Escopo: pasta nova; o protótipo `comunicacao-no-workspace` serve só de padrão visual, porque este pedido é pontual e
sai antes dele.

## O caso que pede o D4

Fonte: a análise da gravação de uma analista do cliente elaborando um subsídio, de ponta a ponta (relatório privado da
redatora em `pesquisa-de-mercado`, 2026-12-08). Aqui fica só o que toca e-mail, sem dado do cliente.

- A analista confere se o contrato do processo foi cedido a outra empresa. Sem cessão, o slide do modelo de e-mail sai
  do pacote.
- Com cessão, ela envia **um e-mail ao cessionário**, registra o envio no pacote e marca no sistema do processo que o
  caso envolve contrato cedido.
- Esse e-mail sai do domínio do escritório. É o envio que o Spaceflow precisa absorver: o fluxo envia com o endereço do
  escritório, e a resposta do cessionário precisa voltar para o processo.

## Telas e jornadas em jogo

| Tela | Endereço no develop | Papel |
|---|---|---|
| Caixas de E-mail | `<BASE_URL>/workspaces/teste-ux/settings/emails/boxes` | lista e modal "Criar Caixa de E-mail" |
| Modelos de E-mail | `/settings/emails/templates` | já tem "Usar Remetente por Domínio" |
| Integrações › Apps | `/settings/integrations/apps` | seção E-mails, card SendGrid |
| Integração SendGrid | `/settings/integrations/sendgrid` | pede só a Api Key |
| Editor do Spaceflow | `/settings/structure/spaceflow/<id>` | nó E-mail |

Jornada: quem administra cadastra o domínio, passa os registros à TI, verifica, cria a caixa no domínio, faz o
encaminhamento, escolhe o remetente padrão e, no fluxo, escolhe a caixa do nó.

## O que seria sucesso

- A analista deixa de enviar à mão: o fluxo envia com o endereço do escritório.
- Quem administra sabe, numa tela, o que falta para o domínio enviar e onde ele é usado.
- Nenhum e-mail sai com um remetente que ninguém escolheu.

## O que a pesquisa de UX já dizia

Procurei em `../enspace-ux-research/temas/README.md`, nas auditorias e no `UX_REPORT.md` por "domínio", "remetente",
"caixa", "SendGrid" e "DNS". Nada trata de domínio próprio. A fricção mais próxima é a **S3-F4** (Notificações: campo
obrigatório "Modelo de e-mail" com 0 opções, sem citar a tela que o alimenta). Ela vale aqui como regra: um seletor
que depende de outra tela diz qual é e leva até ela. Por isso o Provedor da caixa tem "Adicionar domínio", e o aviso
do nó tem "Ver domínio".

## O que o develop faz hoje

Visto no workspace de exploração em 2026-12-08, só pela tela. Prints em `evidencias/dev-01` a `dev-06`.

### Fluxo real, em passos

1. Configurações › E-mails › Caixas de E-mail: a lista se chama "Caixa de Triagem", com Ações, Email, Nome e Criado
   em, e o botão "Novo E-mail" no topo (`dev-01`).
2. "Novo E-mail" abre "Criar Caixa de E-mail" com Nome, E-mail e Provedor. O Provedor tem 1 opção só, o domínio do
   ENSPACE (`dev-02`).
3. Salvar mostra "Dados salvos com sucesso!" e a caixa nasce como `<parte local>@<domínio do ENSPACE>` (`dev-03`).
4. O menu da linha tem só "Deletar" (`dev-04`).
5. Integrações › Apps › E-mails: o card SendGrid, "Não instalada". A instalação pede só uma Api Key (`dev-05`).
6. Modelos de E-mail: o modelo tem as chaves "Usar Remetente por Integração" e "Usar Remetente por Domínio" e o
   campo Remetente (`dev-06`).
7. Nó E-mail do Spaceflow: Nome, Provedor (só Enspace), Layout Base, Templates, Para, Cc, Cco, Responder para,
   Assunto e Corpo. Nenhum remetente. Prints em `../email-em-arquivo/evidencias/dev-04` a `dev-06`.

### Lido no código (develop, 2026-12-08)

Lido pela skill `investigar-codigo`. Aqui vai o comportamento, sem caminho de arquivo.

- A caixa guarda `<parte local em minúsculas>@<domínio do ENSPACE>`. O Provedor do modal é fixo e nem vai para a API.
- A checagem de endereço repetido é global: vale entre todos os workspaces.
- A caixa só recebe. O recebimento é pelo endereço de entrada do SendGrid, só no domínio do ENSPACE.
- **O recebimento decide o destino pelo 1º destinatário do envelope:**
  - o endereço do item, `<referência do item>.<referência do workspace>@<domínio do ENSPACE>`, liga a mensagem ao
    item (pasta E-mails dele);
  - o endereço de uma caixa de triagem cria uma entrada nova na Caixa de Triagem, sem item.
- **O endereço do item já é a resposta padrão em 2 lugares:** o e-mail manual escrito no item ("Responder para" já vem
  com o endereço do item) e o modelo de e-mail do fluxo antigo (resposta "caixa do item").
- O endereço da caixa tem 3 tipos no modelo de dados: do item, de triagem e de pessoa (ligada à integração de e-mail
  da pessoa). A tela Caixas de E-mail cria só a de triagem.
- Todo envio sai pelo remetente informado no envio, senão pelo remetente configurado da plataforma, senão
  `notification@enspace.io`.
- A integração SendGrid do cliente guarda só a chave. Com um remetente informado e a integração instalada, o envio usa
  a chave do cliente. O produto não guarda domínio nem estado. Só com "Usar Remetente por Domínio" ligado no modelo, o
  envio consulta os domínios autenticados da conta; com o domínio não verificado, o remetente fica vazio e o e-mail
  sai pelo remetente do ENSPACE, sem aviso.
- O nó E-mail ignora o campo `provider`, não envia remetente e não liga o e-mail enviado ao item; "Responder para" é
  texto livre e vira a lista de resposta. O modal do nó tem, nesta ordem: Provedor, Layout Base, Templates, Assunto,
  Corpo, Para, Cc, Cco, Responder para, Anexos padrão e Anexos.
- Não existe remetente padrão do workspace.

### O padrão das Assinaturas (develop, 2026-12-09)

Pedido da redatora na rodada 3: as telas de Domínios e Caixas tão descritivas quanto as da integração de assinatura.
Visto na página do ClickSign no workspace de exploração e lido no código do front na develop, só como referência.

- **Página da integração:** voltar; cartão do topo com logo, selo do estado, nome, descrição e os botões "Como
  funciona", "Credenciais cadastradas" e "Cadastrar credencial".
- **"Configuração · X de N etapas concluídas"**, com a barra de progresso (amarela, verde em 100%) e a lista numerada:
  cada etapa com ícone do estado, título, selo (Concluído, Pendente, Conferir no provedor, Precisa de suporte), a
  descrição e o botão da ação quando falta fazer.
- **Coluna da direita:** "Recursos" (recursos opcionais e como se comporta) e "Detalhes técnicos".
- **Tour "Como funciona":** balão que anda pelos blocos da página, "Passo X de N", Voltar, Pular tour e Próximo,
  "Use ← → para navegar e Esc para fechar", com legenda quando o passo explica estados.
- **Lista padrão das telas novas de Configurações** (Credenciais, Assinaturas, Fluxos): barra com busca, colunas e o
  botão de criar; a tabela com Ações em 1º e o menu ⋮ (fantasma, pequeno, alinhado ao fim); o rodapé com a
  paginação; o detalhe em painel lateral. Excluir pede confirmação. A credencial não se edita: exclui e cria outra.

### O que já existe e funciona

- Caixa de triagem que recebe e abre item.
- Envio pelo nó E-mail, com layout, modelo e "Responder para".
- Remetente por domínio no modelo, quando o cliente tem SendGrid próprio com o domínio verificado.

### Onde trava

- Não há tela de domínio: quem administra não vê se o domínio está verificado.
- A caixa não envia, e não há como criar caixa no domínio do cliente.
- O nó não tem remetente.
- Domínio não verificado troca o remetente em silêncio.

### Achado da exploração

- Ao deletar a caixa de teste criada na exploração, o develop respondeu "Forbidden". A caixa
  `contratos.prototipo@…` ficou no workspace de exploração.

## A casca da tela, item por item

Copiada do develop em 2026-12-08. Nada nela é proposta, menos a entrada Domínios.
Na rodada 3, a pedido da redatora, a versão Proposta troca a lista de Caixas de E-mail pela lista padrão das telas
novas ("O padrão das Assinaturas"). Na rodada 4, a versão "Como é hoje" saiu do protótipo; a lista copiada abaixo
fica registrada aqui e nos prints `dev-*`.

- **Menu lateral:** Buscar (Ctrl K); Membro: Início, Spaceflows, Categorias, Tarefas, Agenda, Relatórios, Knowledge;
  Módulos: Assinaturas; Configurações: Visão Geral, Sistema, Estrutura, Gestão de Membros, Interface, E-mails
  (Caixas de E-mail, E-mails Enviados, Modelos de E-mail), Integrações, Agentes de IA, Logs.
  - **Proposta, a única:** Domínios no fim do grupo E-mails.
- **Barra do topo:** recolher menu, voltar, avançar, recarregar, início, trilha com Ctrl B e estrela, idioma, tema,
  Suporte, sino e avatar.
- **Caixas de E-mail:** "Novo E-mail" no topo à direita; cartão "Caixa de Triagem" com engrenagem; barra com busca e
  filtro à esquerda, atualizar e ordenação "ID ↓" à direita; tabela Ações (▾), Email, Nome, Criado em; paginação
  com 50 por página; confirmação de exclusão "Confirmar / Você realmente quer fazer isso? / Não / Sim".
- **Modal Criar Caixa de E-mail:** Nome em cima; E-mail e Provedor lado a lado; Salvar em bloco.
- **Editor do Spaceflow:** copiado do protótipo `email-em-arquivo` (mesma data): painel do fluxo à esquerda, abas
  Editor, Execuções, Versões, Comentários, Logs, canvas com cards e modal do nó com Entrada e Saída nas laterais.

## Card que se sobrepõe

`USEEA43CA2899994226AA8A6002D5799`, "[COMUNICAÇÃO NO WORKSPACE] Enviar e-mail pelas Caixas de E-mail do workspace"
(To Do, protótipo `comunicacao-no-workspace`). Ele faz a caixa do workspace enviar pelo compositor manual ("De"),
escolhida numa aba Canais e regras. Este protótipo faz a caixa enviar pelo domínio do cliente, pelo nó e pelo padrão.
Os 2 precisam do mesmo envio pela caixa (a P901 dele). O P902 dele (quem usa qual caixa) vale aqui também.
