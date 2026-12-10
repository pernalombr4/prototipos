# Assinatura do ENSPACE: decisões

## Rodada 1 · 2026-12-10

- **Pedido (literal, trecho):** "Precisamos pensar em como a gente pode reformular toda essa funcionalidade e pode ser
  mantendo ela como um campo ou criando uma nova forma de aplicar essa assinatura [...] que [...] tenha boa UX e boa UI.
  Se adeque perfeitamente aos termos legais do Brasil e dos Estados Unidos. Tenha lógica com o que fazemos hoje no
  Enspace, no módulo de assinaturas". O pedido inteiro está no `BRIEFING.md`, seção 1.
- **Correção da redatora:** o exemplo era o Jotform, não o QuickBooks ("o produto que eu queria dizer é o jotform!!! que
  tem signature field aberto pra teste").
- **Modelo escolhido (decisão da redatora em 2026-12-10):** C na fase 1, D na fase 2. Pergunta dela: "ou c como fase 1 o
  d como fase 2, só complementando com o campo?". Resposta: "sim, escreve assim".
  - **Fase 1:** a EnspaceSign entra como 6º provedor do módulo de assinaturas (modelo C), e o campo de
    assinatura de hoje sai do produto. Antes de apagar o campo, os devs confirmam que nenhum workspace de produção tem
    dado nele; se tiver, o campo fica só para leitura.
  - **Fase 2:** a assinatura do formulário (recurso do formulário, não campo) e o Gerar Arquivo (o que faz o C virar D). Ele só cria um envelope do
    mesmo provedor e abre a assinatura na mesma sessão, como o Jotform. Nada da fase 1 muda.
- **Base:** pesquisa em `pesquisa-de-mercado/runs/2026-12-10-assinatura-eletronica-propria/RELATORIO.md` (lei do Brasil e
  dos EUA, 11 concorrentes, código e tela do develop). O resumo de cada referência está no `PESQUISA.md`.

### Fronteira

- **Muda:**
  - Integrações › Apps: o card EnspaceSign, primeiro da seção, "Pronto para usar";
  - a página do provedor (Padrão dos envelopes, Prova e validade, Uso);
  - Módulos › Assinaturas: Provedor ganha "EnspaceSign", e Origem ganha "Formulário";
  - Novo envelope: tipo de documento, prazo, verificação por participante, nível e avisos;
  - o detalhe do envelope: verificações, documento original e assinado, prova, trilha com IP e canal;
  - as páginas públicas: e-mail, confirmar identidade, ler, assinar, recusar, comprovante, link expirado, validação;
  - fase 2: a assinatura do formulário no construtor e no formulário de Acesso Externo, e o quadro do envelope na tela do item.
- **Não muda:** a casca do ENSPACE (menu, barra do topo, trilha), reaproveitada do protótipo
  `modulo-de-assinaturas`, e a casca pública de Acesso Externo, reaproveitada do `formulario-anonimo`. A lista, o
  modal e o detalhe seguem a base daquele protótipo (B4 a B6); só o que é deste provedor está descrito abaixo.

### Jornada

```mermaid
flowchart LR
  A[Quem envia] -->|Novo envelope ou Spaceflow| E[Envelope da EnspaceSign]
  F[Formulário com a assinatura ligada · fase 2] -->|gera o PDF com as respostas| E
  E -->|e-mail com link único| P[Página pública]
  P --> V[Confirmar identidade<br>código por e-mail, SMS ou WhatsApp]
  V --> L[Ler até o fim]
  L --> S[Adotar a assinatura e aceitar]
  L -.-> R[Recusar com motivo]
  S --> C{Todos assinaram?}
  C -->|não| E
  C -->|sim| Z[PDF selado + certificado de conclusão]
  Z --> I[Item: status e PDF assinado]
  Z --> W[Spaceflow: evento Envelope concluído]
  Z --> Q[Validação pública pelo código]
```

### O que a proposta decide

- **D1. A assinatura própria é um provedor, não um campo.** O campo grava a assinatura como valor editável do item, com
  hora e IP do navegador; isso não se sustenta numa contestação no Brasil (Lei 14.063, art. 4º, II, "c": qualquer
  alteração posterior precisa ser detectável) nem nos EUA (ESIGN, retenção exata). Como provedor, reaproveita envelope,
  participantes, eventos e o nó do Spaceflow.
- **D2. Sem credencial.** O card já vem "Pronto para usar", e o campo Credencial fica desligado no Novo envelope, com
  "A EnspaceSign não pede credencial." Para o back-end, isso solta 4 travas que hoje valem para todo provedor
  (credencial obrigatória, webhook externo, download do arquivo assinado e a lista fixa de 5 provedores na tarefa
  Integração). O protótipo não mostra o back-end; elas estão no relatório da pesquisa.
- **D3. Verificação por participante, com padrão na página do provedor.** Canais: código por e-mail (padrão), SMS,
  WhatsApp, selfie com documento, ou só o link (exclusivo). SMS e WhatsApp pedem o celular na linha.
- **D4. O nível jurídico aparece ao vivo.** Simples, Avançada ou Qualificada (ICP-Brasil), com o mínimo do tipo de
  documento marcado. Alguém só com link deixa o envelope simples.
  - Tipo que pede avançada (procuração) com alguém só com link: aviso amarelo, "Exigir código por e-mail de todos", e
    Enviar bloqueado.
  - Tipo que pede ICP-Brasil (imóvel, NR): aviso vermelho, "Usar a Certisign", e Enviar bloqueado. A EnspaceSign
    não emite certificado ICP-Brasil.
- **D5. O envelope sai ao clicar em Enviar.** Com provedor externo continua o rascunho de hoje; com a EnspaceSign
  não há portal externo para esperar.
- **D6. A prova fica no envelope e é somente leitura.** SHA-256 do original e do assinado, código de validação,
  certificado de conclusão na última página do PDF, selo com o certificado do ENSPACE, trilha com hora e IP do servidor,
  canal usado e tentativas erradas. "Exportar pacote de prova" junta PDF, certificado e trilha num ZIP. Ninguém altera,
  nem quem administra.
- **D7. Quem assina não cria conta.** Link único por pessoa; código de 6 dígitos com 5 tentativas e reenvio em 30 s; ler
  até o fim libera Continuar; desenhar ou digitar; CPF opcional (liga na página do provedor); aceite que cobre o
  consentimento dos EUA e a base legal da LGPD no mesmo texto; recusa com motivo obrigatório.
- **D8. Validação pública.** Qualquer pessoa confere o documento pelo código do rodapé ou pelo PDF.
- **D9 (fase 2). A assinatura do formulário escolhe o provedor.** Pedido da redatora: a assinatura "passaria a ser algo que dá
  para você configurar para cada uma das assinaturas". A janela de configuração escolhe o provedor (ENSPACE ou um externo
  conectado), o documento (modelo do Gerar Arquivo ou as respostas), quem assina, a contra-assinatura e a verificação.
  Com a EnspaceSign, quem preenche assina na mesma tela; com provedor externo, recebe o e-mail dele depois.
- **D10 (fase 2). O item guarda o resultado, não a assinatura.** Um quadro ao lado dos campos mostra status, participantes, "Ver documento
  assinado" e "Ver envelope". Se um dado usado no documento muda depois, o aviso fica abaixo das abas, diz o valor antigo
  e o novo, e oferece "Enviar nova versão para assinatura". O documento assinado não muda.

### Descartado

- **Manter o campo e só melhorar a tela (modelo A).** Continua editável e fora do módulo; para ficar válido, viraria um
  envelope.
- **Bloco no formulário sozinho (modelo B).** Duplicaria envelope, evento e trilha fora do módulo.
- **Cartões grandes para os canais de verificação.** Decisão anterior da redatora: escolha compacta; ficou a lista com
  caixas de marcar.

### Maquete

- O documento é desenhado em HTML. O texto do contrato é dado do cliente e fica em português nos 3 idiomas.
- O Spaceflow entrou na rodada 2.
- Baixar e Exportar pacote mostram uma notificação no lugar do arquivo; Abrir e Validar por arquivo não abrem nada (o arraste valida o código digitado). Salvar rascunho abre o aviso de
  fora do escopo: funciona como no protótipo do módulo.
- O código de teste é 482915; os códigos de validação que existem são K7QM-28XD-41PL e R3TX-90KD-57MA.

### Em aberto

- **O nível avançado precisa da validação de um advogado** antes do lançamento, assim como os termos de uso da
  assinatura e o texto do aceite.
- **Selfie com documento** aparece como canal, mas a pesquisa a deixa para a fase 3, com o carimbo do tempo ICP-Brasil.
- **Cobrança:** por envelope, no modelo de créditos, com a prova em todo plano. Não aparece na tela.

### Achados da conferência

- O seletor de provedor com o logo dentro do campo sobrepunha o texto: o campo ficou só com o nome.
- O indicador de nível cortava os rótulos nas colunas estreitas: ali só o nível atual mostra o nome, e os outros ficam
  no ícone, com o nome ao passar o mouse.
- A tabela de participantes rolava para o lado: a ordem ficou com as setas na vertical e as colunas mais estreitas.

### Evidências

| Print | Tela |
|---|---|
| `evidencias/01-apps-com-assinatura-enspace.jpg` | Integrações › Apps |
| `evidencias/02-pagina-do-provedor.jpg` | Página da EnspaceSign |
| `evidencias/03-lista-de-envelopes.jpg` | Módulos › Assinaturas |
| `evidencias/04-envelope-concluido-com-prova.jpg` | Envelope concluído, com a prova |
| `evidencias/05-certificado-de-conclusao.jpg` | Última página do PDF assinado |
| `evidencias/06-novo-envelope-aviso-de-nivel.jpg` | Novo envelope: procuração com alguém só com link |
| `evidencias/07-quem-assina-codigo.jpg` | Página pública: confirmar identidade |
| `evidencias/08-quem-assina-adotar.jpg` | Página pública: adotar a assinatura |
| `evidencias/09-item-editado-depois.jpg` | Item editado depois da assinatura (fase 2) |
| `evidencias/10-construtor-campo-assinatura.jpg` | Janela de configuração da assinatura do formulário (fase 2, rodada 6) |
| `evidencias/20-construtor-assinatura-ao-enviar.jpg` | Cartão fixo "Assinatura ao enviar" no fim do construtor (rodada 6) |
| `evidencias/21-preview-etapa-de-assinatura.jpg` | Aba Preview com a etapa final de assinatura (rodada 6) |
| `evidencias/22-documento-em-dropdown.jpg` | "O que vai ser assinado" em dropdown, com o "?" de cada opção (rodada 6) |
| `evidencias/23-no-origem-dos-signatarios.jpg` | Janela do nó: "Origem dos signatários" em dropdown, com as opções novas e o "?" de cada uma (rodada 6) |
| `evidencias/24-no-signatarios-cadastrados-e-repetidor.jpg` | Janela do nó: lista Signatários e Campo Repetidor com "Cadastrados no nó e campo Repetidor" (rodada 6) |
| `evidencias/11-formulario-externo.jpg` | Formulário de Acesso Externo com o bloco (fase 2) |
| `evidencias/12-validacao-publica.jpg` | Validação pública |
| `evidencias/13-no-do-spaceflow.jpg` | Janela do nó Assinatura eletrônica com a EnspaceSign (rodada 5) |
| `evidencias/15-construtor-menu-do-bloco.jpg` | Menu do bloco no construtor, copiado do produto (rodada 3) |
| `evidencias/16-provedor-prova-aviso-no-topo.jpg` | Aba Prova e validade com o aviso ICP-Brasil abaixo das abas (rodada 4) |
| `evidencias/17-provedor-onde-usar.jpg` | Aba Uso com os 3 lugares onde a EnspaceSign entra (rodada 5) |
| `evidencias/18-jornada-no-do-spaceflow.jpg` | Canvas do Spaceflow com o nó selecionado e a barra Editar, Duplicar e Excluir (rodada 5) |
| `evidencias/19-no-do-spaceflow-saida.jpg` | Janela do nó com SAÍDA aberta e o código de validação em Dados de Saída (rodada 5) |

As referências de concorrentes (`ref-jotform-*`) e do develop de hoje (`develop-novo-envelope-*`) estão citadas no
`PESQUISA.md` e no `BRIEFING.md`.

## Rodada 2 · 2026-12-10

- **Pedido (literal):** "sim, escreve assim e segue para o commit" e "pode continuar construindo o prototipo".
- **O que entrou:** as 2 portas de fluxo da fase 1, que a rodada 1 só descrevia.
- **Fronteira:** muda o painel do nó Assinatura eletrônica e o bloco da tarefa Integração; a lista e o detalhe do
  envelope ganham a origem "Fluxo da categoria". O resto do Spaceflow (canvas, abas, execução) segue o protótipo
  `modulo-de-assinaturas`.

### O que a proposta decide

- **D11. O nó do Spaceflow usa a EnspaceSign como qualquer provedor.** "EnspaceSign · Sem credencial" é o
  1º valor de Provedor e credencial. Com ela, o painel ganha:
  - o aviso "O envelope sai assim que o nó executa. Não há rascunho.";
  - tipo de documento, verificação de quem assina (vale para todos os signatários do nó) e o nível ao vivo, com os
    mesmos avisos do Novo envelope; Salvar fica desligado quando o nível não atende o tipo;
  - a chave do celular na lista, só quando há SMS ou WhatsApp;
  - a saída do nó: status, PDF assinado, código de validação e signatários, para o próximo nó usar (no exemplo,
    "Atualizar item" anexa o PDF).
- ~~**D12. A tarefa Integração conclui sozinha.**~~ Retirada na rodada 5. O bloco "Integração: EnspaceSign" lista cada pessoa com o status
  e a verificação, com "Lembrar" só para quem está na vez. Quando todos assinam, a tarefa vai para Concluída e o PDF
  assinado vai para o item. "Concluir Tarefa" sai, porque não há portal externo para conferir. Recusa, cancelamento e
  prazo vencido levam a tarefa a erro, como no protótipo do módulo (M35, C48).
- **D13. A origem diz de onde o envelope veio e leva até lá.** "Spaceflow" abre o fluxo. (A origem "Fluxo da categoria"
  saiu na rodada 5.)
- **Campo antigo:** nada na tela. O tipo de campo nunca entrou na lista de tipos do develop; a fase 1 só o tira do
  código, depois de os devs confirmarem que nenhum workspace de produção tem dado nele.

### Maquete

- O andaime tem "Simular: Diego Ferraz assina", que conclui o envelope ENV-424 e, com ele, a tarefa #2291.
- As abas Execuções, Versões, Comentários e Logs do fluxo e a aba Item da tarefa não abrem.

## Rodada 3 · 2026-12-10

- **Pedido (literal):** "olhe como é o nosso construtor de formulários pra simular igual no prototipo com
  /investigar-codigo pra nao acabar falando rpos devs botarem sidebar em vez de janela... coisas assim fora do padrao".
- **Fonte:** o código do front, branch develop, lido em 2026-12-10, e o print do construtor vazio do protótipo
  `formulario-anonimo`. O print do develop não mostra bloco com campo; o bloco vem do código.
- **O que o produto faz e o protótipo passou a copiar:**
  - a configuração do bloco abre numa **janela** centralizada, nunca numa lateral. No protótipo, a configuração do campo
    Assinatura saiu do painel lateral e foi para essa janela;
  - o botão no canto do bloco abre um menu, sem ícones nem divisórias: Remover Bloco, Esconder Campo, Largura (w-6/12,
    w-full), Conteúdo Adicional (Ao Topo do Campo, Abaixo do Campo) e Configurações. Só Configurações abre a janela;
  - o bloco tem borda tracejada grossa, o nome do campo no centro, "Remover Campo" e a ordenação (seta e número com
    menos e mais). O "[tipo]" que o protótipo mostrava não existe no bloco do produto e saiu;
  - "Adicionar Novo Bloco." tem o sinal de mais;
  - a trilha segue o develop: Configurações › Dados › Categorias › <categoria> › Formulários › <identificação> › builder.
- **Proposta, dentro da janela:** os campos que a janela já tem e valem para o bloco (Rótulo Visível e Ajuda) vêm
  primeiro; depois, as seções da assinatura (provedor, documento, quem assina, verificação, ao concluir). As outras
  seções da janela de hoje (condicionais, validações, somente leitura) continuam e não aparecem no protótipo.
- **Achado da casca:** os rótulos do menu do bloco no produto usam maiúscula em toda palavra ("Remover Bloco") e o
  botão "Adicionar Novo Bloco." termina com ponto. A casca copia como está.

## Rodada 4 · 2026-12-10

- **Pedido (literal):** "voce botou todos os atalhos do dropdown do "ir para" / tente fazer atalhos dos principais pontos de
  contato pra ajudar o dev a navegar pelo fluxo alem desse botao na base. / esse blockquote ta horrivel. ele deveria estar no
  topo logo abaixo das abas pra pegar a largura inteira / faltou prototipar o nó do spaceflow pr isso tambem. nao encontrei. /
  assinatura enspace deve se chamar EnspaceSign".
- **Nome:** o provedor próprio passa a se chamar **EnspaceSign** em toda tela, nos 3 idiomas, e no logo do provedor (nome
  escrito, com "Sign" na cor primária). O `BRIEFING.md` e o `PESQUISA.md` guardam o nome antigo, porque registram a
  pesquisa como foi feita.
- **Aviso ICP-Brasil:** sai da coluna ao lado de Validade e fica logo abaixo das abas, na largura inteira da página (mesma
  regra do protótipo: aviso fica abaixo das abas). Validade e Página pública de validação viram 2 cartões lado a lado.
- **Onde usar:** a aba Uso ganha a seção "Onde usar a EnspaceSign", com os 4 lugares e um atalho para cada: envelope avulso,
  nó do Spaceflow, fluxo da categoria e formulário. É proposta: mostra a quem administra que o provedor não depende de uma
  integração para cada uso.
- **Nó do Spaceflow:** já existia desde a rodada 2, mas só se chegava a ele pelo menu "Ir para". Agora entra por 3 caminhos:
  a barra de jornada, o cartão de Onde usar e o menu.
- **Barra de jornada (andaime, não é proposta):** acima da barra do protótipo, escolhe-se a jornada (Envelope avulso,
  Spaceflow, Fluxo da categoria, Formulário fase 2) e os passos aparecem em ordem, com anterior e próximo. O passo da tela
  aberta fica marcado, e a jornada troca sozinha quando a tela pertence a outra.

## Rodada 5 · 2026-12-10

- **Pedido (literal):** "voce nao seguiu o codigo do configurador do spaceflow. ta abrindo sidebar e era pra ser a
  interface do nó. ajuste isso. e pode tirar o que fez pra fluxos de categorias. nao atualizaremos esse fluxo. pode
  deletar tudo em relaçao a ele. ele seguirá somente com as integrações."
- **Fonte:** o código do front, branch develop, lido em 2026-12-10: o editor do Spaceflow, a janela do nó, o cartão do
  nó e o formulário do nó Assinatura eletrônica que já existe hoje.
- **O nó no canvas, como no produto:** cartão com ícone, nome, descrição e "OK". 1 clique seleciona e mostra a barra
  Editar, Duplicar e Excluir; 2 cliques ou Editar abrem a janela do nó.
- **A janela do nó, como no produto:** no meio da tela, sem lateral. À esquerda, a aba ENTRADA abre Variáveis de
  Entrada; à direita, SAÍDA abre Dados de Saída; a janela desliza para dar espaço. No rodapé, "Modificado", Cancelar e
  "Salvar e fechar" (ou "Fechar", sem mudança). O X pede confirmação antes de descartar.
- **O formulário, com os rótulos do produto:** Modo de execução; Provedor e Credencial lado a lado; Envelope (Título,
  Mensagem, Origem do documento, Documento); Signatários (Quem vai participar, Lista de signatários); Configurações
  (Expira em, Aguardar assinatura, Se alguém recusar). O D11 da rodada 2 juntava provedor e credencial num campo só,
  copiado do protótipo do módulo; agora são 2 campos, como no produto.
- **Proposta, dentro da janela:** EnspaceSign é a 1ª opção de Provedor, e Credencial mostra "Não precisa de
  credencial", desligado. Com ela entram tipo de documento, a seção Verificação de quem assina com o nível ao vivo, a
  chave do celular na lista (só com SMS ou WhatsApp) e o código de validação em Dados de Saída.
- **Fluxo da categoria fora:** ele continua só com as integrações externas. Saíram a tarefa Integração, o envelope
  ENV-424, a origem "Fluxo da categoria" na lista e no detalhe do envelope, o cartão em Onde usar, a jornada e o atalho
  do andaime, e o botão "Simular". D12 está retirada.
- **Fora do escopo:** abrir os outros nós mostra o aviso de fora do escopo. Duplicar e Excluir não fazem nada.

## Rodada 6 · 2026-12-10

- **Pedido (literal):** "essa configuraçao do campo no formulario é a configuraçao do proprio campo na hora de criar o
  campo também. ou ele vai funcionar diferente não como um campo, e sim algo que pode ser ativado ou desativado dentro
  de um formulário. [...] é uma decisao importantissima." A recomendação foi aprovada com "Sim, aplique".
- **D14 (fase 2). A assinatura é recurso do formulário, não campo.**
  - O que se assina é o documento gerado com todas as respostas, depois do Enviar. Uma posição entre os campos não tem
    sentido.
  - Campo é reaproveitado em outros formulários, na edição do item, na tabela, nos filtros e na API, onde a assinatura
    não funciona. E campo guarda valor editável, o problema que a fase 1 resolve (D1).
  - A configuração fica num lugar só, e cada formulário tem o seu modelo de documento e os seus signatários.
  - Nenhum tipo de campo novo entra na lista de Campos da categoria.
- **Como fica:**
  - **construtor:** depois dos blocos e de "Adicionar Novo Bloco.", um cartão fixo "Assinatura ao enviar", com o selo
    "Fixo no fim", a chave liga e desliga e o botão Configurações. Ligado, mostra provedor, quem assina e tipo de
    documento. Não se arrasta e não tem ordenação, menu de bloco nem "Remover Campo";
  - **janela de configuração:** a mesma de antes, sem Rótulo e Ajuda, que são de campo. "O que vai ser assinado"
    virou dropdown, com a explicação de cada opção no "?" (pedido: "essas 2 opçoes que estao em 2 cards rosas pode ser
    simplificado pra ser simplesmente um campo de seleçao unica. um dropdown simples");
  - **Preview:** depois dos campos, a etapa final com os 3 passos (revisar o documento, confirmar a identidade, assinar)
    e o botão "Enviar e assinar". Desligada, o botão volta a "Enviar";
  - **formulário externo e item:** sem mudança de comportamento; o quadro do item passa a se chamar "Assinatura".
- **Em aberto, sem travar o protótipo:** se a categoria precisar filtrar itens por "assinado ou não" na tabela ou no
  kanban, o status do envelope entra como coluna do sistema, só de leitura.
- **Janela do nó do Spaceflow:** Origem do documento, Quem vai participar e Se alguém recusar trocaram os cartões pelo
  mesmo dropdown com "?" por opção (a redatora aprovou com "Sim, troque"). Os rótulos e as opções continuam os do
  produto.
- **Janela do nó alinhada ao formulário do produto.** Pedido (literal): "o nome dele estar como quem vai participar é
  simplesmente uma simplificação ridícula de linguagem [...] Coloque o termo técnico ali [...] manter o padrão entre a
  configuração dos outros assinadores no nó do SpaceFlow com esse assinador agora".
  - O nó de assinatura do produto é um formulário só para os 5 provedores. O que muda por provedor vem da capacidade
    dele: papel "configurador" e AutoPlace só no DocuSign, aviso de webhook da conta, limite do PDF unido, recusa só
    onde o provedor permite. A EnspaceSign entra no mesmo formulário.
  - "Quem vai participar" virou **Origem dos signatários**, no par de "Origem do documento". O texto explicativo foi
    para a ajuda do campo. As opções: **Cadastrados no nó**, **Campo Repetidor** e **Cadastrados no nó e campo
    Repetidor**, cada uma com a explicação no "?". O bloco que a opção 2 abre, no produto "Lista de signatários", passou a
    se chamar **Campo Repetidor**, e cada chave ganhou a ajuda do produto. Os rótulos novos valem para todos os provedores; no produto de hoje
    ainda estão os antigos ("Quem vai participar", "Signatários fixos", "Lista do fluxo", "Fixos + lista").
  - Entraram os campos do produto que faltavam na janela: **Unir documentos em um PDF**, a lista **Signatários** (Nome,
    E-mail, Papel, Ordem e "Adicionar participante"), a **Chave do papel** na Lista de signatários e a seção
    **Chancela** com "Inserir chancela". "Se alguém recusar" segue a ordem do produto: Interromper o fluxo primeiro.
  - Ficam só as particularidades da EnspaceSign: Credencial sem valor ("Não precisa de credencial"), Tipo de
    documento, a seção Verificação de quem assina com o nível, e a Chave do celular quando há código por SMS ou
    WhatsApp. Os avisos de webhook e o AutoPlace não aparecem, porque a EnspaceSign não usa webhook nem é o DocuSign.
- **Campo Repetidor: o mecanismo continua o do produto.** Pedido (literal): "se for como ta, pode seguir com a, mantendo
  o mecanismo que já tem pra outros provedores".
  - "Repetidor do fluxo" foi trocado porque o repetidor não é do fluxo: é qualquer campo Repetidor que chega ao nó como
    variável, seja o do item da categoria que disparou o fluxo, seja o de um formulário anterior.
  - Os 2 blocos seguem separados, como no produto. Os cadastrados no nó aceitam variável em cada subcampo, mas cada
    linha é 1 pessoa. O Campo Repetidor gera 1 signatário por linha da lista. O caminho da lista não se digita: sai
    dos subcampos arrastados.
  - No fluxo antigo da categoria, os signatários sempre vêm de um campo Repetidor do item, com o mapa dos subcampos.


## Requisitos · 2026-12-10

- **Divisão aprovada pela redatora** ("Sim, escreva"): 1 documento avulso e 2 épicos, em `requisitos/`, com o índice
  no `requisitos/README.md`.
  - **1. Janela do nó com termos técnicos e seleção única:** só tela, para os 5 provedores. Vira 1 card sem tarefas.
  - **2. EnspaceSign:** 7 partes, da página do provedor à retirada do campo de assinatura antigo (parte 7).
  - **3. Assinatura ao enviar o formulário:** 3 partes, construtor, formulário de Acesso Externo e quadro no item.
- **Fora dos requisitos:** a selfie com documento, que o protótipo mostra entre os canais, fica para depois, com o
  carimbo do tempo ICP-Brasil. A assinatura qualificada continua com a Certisign.
- **O que o protótipo deixou em aberto virou pergunta** em cada parte, entre elas:
  - as tentativas esgotadas do código;
  - a página do link de envelope cancelado;
  - o celular dos signatários cadastrados no nó;
  - o rótulo do botão do fim do formulário ("Continuar para a assinatura" no formulário, "Enviar e assinar" no
    Preview);
  - se a avançada bloqueia o "Aplicar" no construtor.
- **Prints dos requisitos:** 1 pasta por documento em `evidencias/requisitos/`, cada uma com o próprio `prints.json` em
  `requisitos/<pasta>/`. O `ferramentas/prints-de-requisito.mjs` lê `requisitos/prints.json` da pasta que recebe;
  rodou 1 vez por documento, numa pasta de rascunho com junções para a pasta do documento e a de evidências.
- **Cards no desenvolvimento-enlighten2** (pedido da redatora: "Sim, crie"), com prioridade Média, status To Do e
  aprovação do PO:
  - [Janela do nó Assinatura eletrônica com termos técnicos e seleção única](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE9BDCF944EF1D4FC5931B762CFEA47):
    Melhoria, Simples, sem tarefas;
  - [EnspaceSign: assinatura eletrônica própria](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE5515FBE7FDB44AF391A6507B2833A):
    Inovação, Muito complexa, 7 tarefas;
  - [Assinatura ao enviar o formulário](https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEB8E0A4E2543F47DFA7C4F353D113D):
    Inovação, Complexa, 3 tarefas.
