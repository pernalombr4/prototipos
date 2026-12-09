# Decisões: Caixas de e-mail com domínio próprio

## Rodada 1 · 2026-12-08 · o protótipo dos 5 pontos

- **Pedido:** os 5 pontos do `BRIEFING.md`, "A demanda, como veio" (domínios, caixa no domínio, remetente padrão,
  caixa por nó, aviso de domínio não verificado).
- **Base:** `BRIEFING.md` (develop e código em 2026-12-08) e `PESQUISA.md` (10 produtos).
- **Fronteira:** muda a tela Caixas de E-mail, o modal Criar Caixa de E-mail, o nó E-mail e a tela nova Domínios. Não
  muda a casca, menos a entrada Domínios no grupo E-mails; não mudam Modelos de E-mail, Integrações nem E-mails
  Enviados.

### A jornada

```mermaid
flowchart LR
  D[Domínios<br>Adicionar domínio] --> R[Registros de DNS<br>copiar e passar à TI]
  R --> V{Verificar agora<br>ou a cada 24 h}
  V -->|verificado| C[Caixas de E-mail<br>Novo E-mail no domínio]
  V -->|falhou| R
  C --> E[Encaminhamento<br>endereço interno]
  C --> P[Remetente padrão<br>do workspace]
  C --> N[Nó E-mail<br>campo Remetente]
  P -.sem escolha no nó.-> N
```

### 1. Domínios do workspace

- **Entrada nova "Domínios" no fim do grupo E-mails**, depois de Modelos de E-mail: é a única mudança da casca. Fica
  perto das caixas que dependem dela.
- **A tela segue a lista das Caixas:** mesmo cartão, mesma barra e mesma tabela antiga. Colunas: Ações, Domínio,
  Estado, Caixas, Conferido em. O domínio é um botão com contorno que abre o detalhe.
- **Menu da linha:** Ver registros de DNS, Verificar agora, Excluir domínio.
- **Adicionar domínio** pede só o domínio. O campo limpa o que a pessoa cola (`https://`, barra no fim, maiúsculas)
  e recusa domínio repetido ou inválido. A ajuda sugere subdomínio para separar os e-mails automáticos dos das
  pessoas. Ao adicionar, o detalhe abre direto nos registros.
- **O detalhe é uma lateral**, com o estado e a hora da conferência no topo, e:
  - um aviso que diz o que fazer em cada estado; no "falhou", nomeia o registro e quando ele existia;
  - "Verificar agora", com carregamento no botão e toast do resultado;
  - registros agrupados pelo que habilitam, cada grupo com estado (PESQUISA, Twenty): "Autenticação do envio"
    (Obrigatório, 3 CNAME) e "Política DMARC" (Recomendado, 1 TXT). Cada grupo diz, numa linha, o que se perde sem ele
    (PESQUISA, "O que nenhum deles faz", item 6);
  - Tipo, Nome e Valor com copiar em cada um; a linha que falhou fica marcada;
  - **"Onde o domínio é usado":** as caixas, o remetente padrão e os nós de fluxo (PESQUISA, item 5). Quem mexe no DNS
    sabe o que para de enviar.
- **Estados:** Pendente, Verificado e Falhou, com cor e ícone. O ENSPACE reconfere a cada 24 horas, também os já
  verificados: o registro apagado depois aparece como Falhou.
- **Excluir domínio** avisa quantas caixas deixam de enviar. As caixas ficam, só recebendo.
- **Registros:** o formato do SendGrid de domínio autenticado (3 CNAME), mais o DMARC. Valores inventados
  (`*.envio.example`).

### 2. Caixa no domínio do cliente

- **Provedor em 2 grupos:** "Domínio do ENSPACE" e "Domínios do workspace". Domínio pendente ou que falhou aparece
  desligado, com o selo do estado: a pessoa vê que existe e por que não pode usar (PESQUISA, Intercom e monday).
- **"Adicionar domínio" no modal** leva à tela Domínios (BRIEFING, S3-F4).
- **"Endereço da caixa: x@y"** abaixo dos campos, montado enquanto a pessoa digita.
- **A caixa recebe por encaminhamento** (PESQUISA, padrão 6): depois de Salvar, o modal vira o passo "Caixa criada.
  Falta o encaminhamento.", com o endereço interno, o botão de copiar e o aviso "Nenhum e-mail recebido ainda". O mesmo
  passo abre depois pelo menu da linha, "Ver como receber".
- **Coluna "Envio" na lista:** Recebe e envia, Domínio pendente, Domínio com falha ou Só recebe, com dica ao passar o
  mouse.

### 3. Remetente padrão do workspace

- **Bloco "Remetente padrão do workspace" acima da lista**, com o seletor: Remetente do ENSPACE ou uma caixa do
  workspace. Só caixa de domínio verificado pode ser escolhida (PESQUISA, Zendesk "Make default").
- **Selo "Remetente padrão"** ao lado do nome da caixa. O menu da linha tem "Usar como remetente padrão", desligado
  para caixa fora de domínio verificado.
- **O padrão não se deleta:** "Deletar" avisa para escolher outro antes.
- **O que o padrão envia:** notificações do sistema e e-mails sem remetente escolhido (nós com "Remetente padrão").

### 4. Caixa por nó

- **Campo "Remetente" depois de Provedor.** Opções: "Remetente padrão do workspace (endereço atual)" e as caixas do
  workspace no domínio do cliente, com o selo do estado do domínio.
- **Sem escolha, o nó segue o padrão atual:** trocar o padrão muda todos os nós que não escolheram (PESQUISA, item 4).
- **O card do nó no canvas diz "Envia de <endereço>"**: quem lê o fluxo sabe quem aparece para o destinatário.

### 5. Aviso de domínio não verificado

- **No nó:** a caixa de domínio pendente ou com falha pode ser escolhida (o fluxo pode estar sendo montado antes de a
  TI criar os registros), e o campo fica amarelo com o aviso "O domínio x não está verificado", o texto "a execução
  para com erro, e o e-mail não sai com outro remetente" e "Ver domínio". O card no canvas ganha "DOMÍNIO NÃO
  VERIFICADO" e a borda amarela.
- **No padrão:** se o domínio do padrão cai, a tela Caixas avisa que os e-mails sem remetente escolhido não saem e
  que as notificações do sistema saem pelo remetente do ENSPACE. O nó com "Remetente padrão" mostra o mesmo aviso.
- **Bloquear em vez de trocar** segue o Twenty e é o oposto do HubSpot e do que o ENSPACE faz hoje (BRIEFING, "Lido no
  código"). A exceção das notificações está em aberto (P1).

### Maquete

- **"Como é hoje"** mostra a tela Caixas sem o bloco do padrão, sem a coluna Envio e sem o menu novo, o Provedor só com
  o domínio do ENSPACE e o nó sem Remetente. As caixas no domínio do cliente continuam na lista para a comparação; no
  develop elas não existem.
- **"Verificação: passa ou falha"** na barra de baixo decide o resultado do próximo "Verificar agora". Na falha, o 1º
  registro do envio que não estava verificado falha, e os outros passam.
- **"Com dados", "Vazio", "Carregando" e "Erro ao carregar"** trocam o estado da lista de domínios.
- A data "Conferido em" e o "Nenhum e-mail recebido" são valores do mock.

### Crítica e acessibilidade

- Verificado no Chrome, em claro e escuro, PT e ES: as 5 jornadas, a falha e o domínio novo. Prints em
  `evidencias/proposta-01` a `proposta-08`, conferidos sem ponteiro.
- Corrigido nesta rodada: o nome `_dmarc` quebrava em 2 linhas; o endereço de encaminhamento era cortado no modal e
  agora quebra a linha (é o dado que a pessoa copia).
- **Achado do tema, fica como está:** a cor de aviso do tema (amarelo) fica abaixo de 4,5:1 em texto pequeno sobre
  fundo claro. Afeta todo aviso amarelo do produto, também os deste protótipo ("Nenhum e-mail recebido ainda",
  "DOMÍNIO NÃO VERIFICADO" no card). Ajuste no tema, para o dev do tema.
- Botão só de ícone (copiar, menu) com nome acessível; laterais e modais com título e descrição; seletor com o
  estado em texto, não só em cor.

### Em aberto

| ID | Pergunta | A quem | O que muda |
|---|---|---|---|
| P1 | Com o domínio do padrão caído, a notificação do sistema sai pelo remetente do ENSPACE (como no protótipo) ou também para? | redatora | Parar protege o remetente, mas a pessoa deixa de receber aviso de tarefa e prazo |
| P2 | A caixa no domínio do ENSPACE continua só recebendo, ou passa a enviar como `<nome>@box.enspace.io`? | redatora | Enviando, ela entra no padrão e no nó sem domínio próprio |
| P3 | Receber por encaminhamento basta, ou o cliente quer MX apontando para o ENSPACE? | redatora, com o cliente | MX pede mudança no recebimento, que hoje só aceita o domínio do ENSPACE |
| P4 | Quem pode usar qual caixa no nó: toda caixa, ou só as liberadas? É o P902 do card `USEEA43CA28…` | redatora | Com restrição, o Remetente do nó mostra só as liberadas |
| P5 | O domínio se autentica na conta SendGrid do ENSPACE (subusuário por workspace) ou na conta do cliente, pela integração que existe? | dev do back | Na conta do cliente, o workspace sem SendGrid instalado não tem a tela; na do ENSPACE, o ENSPACE cuida da cota e da reputação |
| P6 | A checagem de endereço repetido é global. Com domínio do cliente, ela passa a valer por domínio? | dev do back | `contato@` em 2 escritórios diferentes deixa de colidir |
| P7 | O "Usar Remetente por Domínio" do Modelo de E-mail continua, ou o remetente passa a vir só da caixa? | redatora, dev | Continuando, o nó precisa dizer qual vence: o remetente do modelo ou o do nó |
| P8 | O card `USEEA43CA28…` (caixa como remetente no compositor) e este dividem o envio pela caixa. Saem juntos ou este vem antes? | redatora | Define se a parte do envio pela caixa mora num card só |
