# Decisões: E-mail enviado em arquivo

## Prioridade média · 2026-12-08

- **Pedido (literal):** "essa tarefa agora se tornou de prioridade média. indique isso onde for necessario
  (média/normal), nos 2 workspaces."
- **desenvolvimento-enlighten2:** os cards 608915 e 608916 ganharam Media em "Prioridade da Story" (estava em
  branco). As tarefas 28575, 28576 e 28577 já estavam com prioridade normal.
- **produtos:** o grupo "E-mail enviado em arquivo" da descrição do item PROBB388237943A4D4490B1C379F0818 ganhou a
  linha da prioridade média. As tarefas 28579, 28580 e 28581 já estavam com prioridade normal. A prioridade do item
  (urgente) é do projeto inteiro e ficou como estava.

## Sem a lista da saída, sem o exemplo e sem o rótulo no canvas · 2026-12-08

- **Pedido (literal):** "TIRE do prototipo essa parte do print que mostra a saida do no e a possibilidade de ver
  exemplo do arquivo tem que tirar tambem / e essa badge no canvas tambem nao é pra existir. se ta nos requisitos
  pode tirar e pode tirar tambem do prototipo"
- **Saiu do modal do nó E-mail:** o bloco "Na saída do nó" (as 4 variáveis com a chave e a ajuda "Use em...") e o
  botão "Ver exemplo do arquivo", com a janela da prévia. A seção fica com o texto da variável de saída, "Gerar
  arquivo do e-mail" e "Nome do arquivo".
- **Saiu do canvas:** o rótulo "Arquivo do e-mail" na saída do nó. Ficou o selo do formato (PDF, PNG ou JPEG) ao lado
  do nome do nó, que não estava no print.
- **Requisitos (parte 3):** saíram o RF206 (a lista da saída) e o RF207 (o exemplo), com o buraco na numeração; o
  RF216 ficou só com o selo; a S1 cita só a chave do arquivo. Sem print: RF210 e RF213 (execução do fluxo).
- **Card 608916:** a tarefa 28577 (3. Arquivo do e-mail no nó E-mail do Spaceflow) foi reescrita sem o RF206 e o
  RF207.

## Aprovado e cards no ENSPACE · 2026-12-08

- **Pedido (literal):** "finalizando o prototipo, pode criar os epicos e requisitos. e o card no enspace, workspace
  desenvolvimento-enlighten2 referente a essa demanda. em seguida, pode atualizar este card [...] no workspace de
  produtos. a descriçao deve falar sobre essa nova demanda. as tarefas na aba de tarefas desse item deve trazer uma
  tarefa minha pra garantir esse desenvolvimento, uma tarefa minha de fazer prototipo pra isso (que ja fiz, ja pode
  criar como concluida) e uma do thiago de REVISAR este prototipo."
- **Requisitos:** `requisitos/`, em 2 épicos pela regra "Épico pelo esforço":
  - `cabecalho-no-ver-email/`: usa o que o ENSPACE já guarda de cada envio (remetente, destinatários, Cc, status,
    erro); só a tela muda. 1 documento, sem tarefas, com IDs na faixa 501 para não colidir com o outro épico na
    pasta de prints;
  - `email-em-arquivo/`: pede back-end novo (a geração do arquivo, salvar no campo do item e a espera do envio no nó
    E-mail); 3 partes.
  - Os prints dos requisitos ficam em `evidencias/requisitos/`, gerados de `requisitos/prints.json`. Sem print:
    RF002, RF203, RF208, RF209, RF210, RF211, RF213, RF214 e RF217 (regra do back, execução do fluxo ou o "?" da lista
    aberta).
  - Saíram para "Em aberto" o que o protótipo e a conversa não decidiram: a categoria sem campo de arquivo, o registro
    nos Logs de Auditoria, a falha na geração depois do envio e o seletor de variáveis dos nós seguintes.
- **Cards** no `desenvolvimento-enlighten2`, na `user_story`, com a descrição do épico, o Critério de Aceite
  (`criterio-de-aceite.md` de cada épico) e o link do protótipo. Responsável, tipo, prioridade, status e branch em
  branco.
  - "[E-MAILS] Cabeçalho do e-mail na janela Ver E-mail", id 608915, sem tarefas:
    https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USEA1C75476C4D8479A97F5A0CB61234
  - "[E-MAILS] E-mail enviado em arquivo: exportar em PDF, PNG ou JPEG, salvar no item e gerar no nó E-mail do
    Spaceflow", id 608916, tarefas 28575, 28576 e 28577:
    https://be.enspace.io/workspaces/desenvolvimento-enlighten2/types/user_story/USE0F77A61026F346A99AA427D018E65
  - Conferido na tela: a aba Tarefas mostra as 3 partes; a tarefa 1 tem 16 caixas e os 10 prints carregados
    (`evidencias/card-tarefas-no-enspace.jpg`).
- **Card de eficiência** PROBB388237943A4D4490B1C379F0818 (workspace `produtos`): a descrição ganhou o grupo "E-mail
  enviado em arquivo", com os 2 cards; o resto ficou como estava. Tarefas novas:
  - "Garantir o desenvolvimento do e-mail enviado em arquivo" (28579), da redatora, pendente; conclui quando os 2
    cards chegam a Em Produção;
  - "Protótipo do e-mail enviado em arquivo" (28580), da redatora, concluída, com início e fim em 08/12/2026;
  - "Revisar o protótipo do e-mail enviado em arquivo" (28581), do Thiago Arruda, pendente, vence em 09/12/2026.
- **No índice:** o protótipo passa a **aprovado**.
- **Relevância proposta pelo agente, para a redatora confirmar:** Desejável RF006, RF010, RF004, RF016, RF108, RF203,
  RF216 e RF505; nenhum Opcional (o RF207, único Opcional, saiu depois); o resto, Obrigatório.

## Rodada 1 · 2026-12-08 · o protótipo da proposta validada

- **Pedido (literal):**
  > temos o seguinte cenario: o cliente manualmente envia um email e em seguida tira print do email e coloca num docx
  > pra virar pdf depois. precisamos corbir esse caso de uso dele com uma funcionalidade nova no enspace que permita
  > transformar o email em arquivo. basicamente, tipo a funçao de impressao que tem no windows quando geramos email
  > mesmo. um "extrair" ou algo do tipo, como imagem (png, jpeg, jpg...) ou pdf. mas especialmente pdf seria
  > importante, mas tem que ter os 2 como possibilidade ja na primeira fase ok? isso precisa poder acontecer: no
  > spaceflow (o arquivo como saída do nó pra fazermos o que quisermos com ele - enviar por email, incluir num item
  > por crud...); manualmente na tela de emails enviados. e talvez tenha algum outro ponto de contato que nao estou
  > pensado.

  Validação da proposta: "Valido, pode montar", com as 4 recomendações aceitas:
  1. o arquivo é uma opção dentro do nó E-mail, não um nó novo;
  2. exportar vários e-mails de uma vez fica fora da fase 1;
  3. "Salvar no item" entra na fase 1;
  4. e-mail longo em imagem sai numa peça só, sem cortar.
- **Base:** `BRIEFING.md` (develop e código em 2026-12-08) e `PESQUISA.md` (26 produtos).

### A jornada: 3 portas, 1 arquivo

```mermaid
flowchart LR
  A[E-mails Enviados<br>menu da linha ou Ver E-mail] -->|Exportar| X[Janela Exportar e-mail<br>formato, nome, prévia]
  B[Item › pasta E-mails<br>menu da linha ou Ver E-mail] -->|Exportar| X
  X -->|Baixar| D[Arquivo no computador]
  X -->|Salvar num campo do item<br>só na pasta do item| C[Campo de arquivo do item]
  S[Spaceflow › nó E-mail<br>seção Arquivo do e-mail] -->|saída do nó| V["{{ nodes.email_1.arquivo }}"]
  V --> N1[CRUD: campo do item]
  V --> N2[outro E-mail: Anexos]
  V --> N3[Assinatura: documento]
```

As 3 portas geram o mesmo arquivo: o mesmo cabeçalho, o mesmo corpo e o mesmo rodapé (componente
`_ArquivoDoEmail.vue`, usado na janela Exportar).

### O arquivo

| Parte | O que leva |
|---|---|
| Faixa de identificação | "E-mail enviado pelo ENSPACE" e o nome do workspace |
| Cabeçalho | De, Para, Cc (se houver), Responder para (se houver), data do envio com o fuso, Assunto, Status com a cor, Motivo (só com erro) e Item |
| Corpo | como foi enviado: com o layout ENSPACE (tipo 3), a faixa do topo e o rodapé do layout; sem layout (tipo 1), só o corpo |
| Anexos | nome e tamanho; o arquivo do anexo não entra |
| Rodapé | "Gerado pelo ENSPACE em <data> por <pessoa ou fluxo>. E-mail <id>." e, no PDF, a página |

- **Cco fica fora.** Quem recebe o arquivo não pode ver quem estava em cópia oculta; é a regra de todo cliente de
  e-mail que imprime (PESQUISA, "O padrão que todos seguem").
- **Status impresso, exportação liberada em qualquer status.** Um e-mail com erro também serve de prova (de que o
  envio foi tentado). O arquivo diz o status, e a janela avisa antes quando ele não é Enviado.
- **Modelo do SendGrid (tipo 2):** o ENSPACE não guarda o HTML final que o SendGrid monta (BRIEFING, "Lido no
  código"). O arquivo traz o corpo guardado, e a janela avisa que a aparência do modelo não vem. Pergunta para o
  dev: dá para buscar o HTML renderizado no SendGrid na hora de exportar?
- **PDF em A4 e imagem numa peça só** (recomendação 4). PNG sem perda; JPEG menor.
- **Nome padrão:** `<assunto>_<AAAA-MM-DD>`, sem os caracteres que o Windows recusa; a extensão aparece ao lado do
  campo e não se edita.

### Tela E-mails Enviados e pasta E-mails do item

- **"Exportar" no menu da linha**, abaixo de Ver E-mail e Reenviar E-mail: a ação mora onde as outras ações do e-mail
  já moram.
- **"Exportar" no topo da janela Ver E-mail**, com contorno e ícone (botão, não link). Quem abriu o e-mail para
  conferir exporta dali, sem voltar à lista.
- **Cabeçalho na janela Ver E-mail.** Hoje a janela mostra só o corpo. Sem remetente, destinatário e data, a pessoa
  não confere o que vai para o arquivo. O cabeçalho é o mesmo do arquivo.
- **"Salvar no item" é um Destino dentro da janela Exportar**, não um 4º item no menu da linha. Mesma janela, mesmo
  formato e mesma prévia; o destino só aparece na pasta do item, onde existe item. O toast de sucesso tem "Ver no
  item", que abre a Visão Geral com o arquivo no campo.

### Spaceflow: opção dentro do nó E-mail (recomendação 1)

- **Seção "Arquivo do e-mail" no fim do modal do nó**, depois de Anexos, com a aparência dos outros campos.
- **"Gerar arquivo do e-mail" em lista com "?" por opção:** Não gerar (padrão), PDF, PNG, JPEG. "Não gerar" deixa o
  nó como é hoje: quem não liga a opção não vê diferença.
- **Nome do arquivo com variável.** Vazio, segue o nome padrão.
- **O nó espera o e-mail sair.** Hoje o nó conclui quando o e-mail entra na fila (BRIEFING, "Lido no código"). Sem
  esperar, o arquivo sairia com o status Na fila. Se o envio falhar, o nó termina com erro, como hoje. É regra para o
  dev; a tela não mostra aviso sobre isso (pedido da redatora em 2026-12-08, abaixo).
- **Texto da seção em termo técnico:** "Gera o arquivo do e-mail enviado e o grava na variável de saída arquivo do
  nó, no formato {id, name, url, mime}." Quem configura fluxo lê variável de saída; texto vago deixa a dúvida de
  onde o arquivo vai parar.
- **Sem lista das variáveis no modal:** o texto da seção diz a variável de saída; a lista e a alça de arrastar
  saíram (pedidos da redatora em 2026-12-08).
- **A saída segue o nó Assinatura:** o arquivo no formato `{id, name, url, mime}`, o mesmo do `signed_document`, para
  caber em Anexos de outro nó de E-mail, num campo de arquivo pelo CRUD e no documento da Assinatura. Os nomes
  `nodes.email_1.arquivo` é sugestão; quem decide a chave é o dev.
- **No canvas:** o card do nó diz o formato (selo PDF, PNG ou JPEG) ao lado do nome. O nó
  "Salvar comprovante" (CRUD) é o exemplo de uso; o CRUD já existe.

### A fronteira

- **Muda:**
  - E-mails Enviados e pasta E-mails do item: o item "Exportar" no menu da linha;
  - janela Ver E-mail: o botão Exportar e o cabeçalho;
  - a janela Exportar e-mail, nova;
  - modal do nó E-mail: a seção Arquivo do e-mail;
  - card do nó E-mail no canvas: o selo do formato.
- **Não muda:** a casca (menu, topo, trilha), as colunas, a busca, o filtro e a paginação da lista, Reenviar, as abas
  da janela Ver E-mail, os campos do nó E-mail que já existem, o editor do Spaceflow, o nó CRUD e os campos do item.

### Descartado

- **Nó novo "Gerar arquivo do e-mail".** Pediria ao fluxo um 2º nó só para ler o que o 1º acabou de enviar. A
  redatora escolheu a opção dentro do nó (recomendação 1).
- **Exportar vários de uma vez** (seleção na lista, ZIP ou PDF único): fica fora da fase 1 (recomendação 2).
- **"Salvar no item" como item separado no menu da linha:** duplicaria a janela; o destino dentro dela resolve.
- **Imprimir pelo navegador (`window.print`)**: depende do navegador da pessoa, não serve ao Spaceflow e não dá
  arquivo igual nas 3 portas.
- **.eml, eventos de entrega e abertura, e-mails recebidos, chancela no arquivo:** fora da fase 1, como na proposta.

### Achados da casca (ficam como estão)

- A coluna "Email" mostra "-" e a coluna "E-mail em Cópia" mostra o destinatário Para.
- O título da tela é "Emails Enviados" e o menu diz "E-mails Enviados".

### Não deu

- **A pasta E-mails do item não foi vista no develop:** o workspace de exploração não tem categoria com essa pasta.
  O código diz que ela usa a mesma lista e a mesma janela da tela E-mails Enviados; o protótipo repete a lista dentro
  da tela do item copiada do protótipo pastas-do-item.
- **O arquivo real:** a prévia é HTML desenhado como o arquivo; Baixar não gera arquivo.

### Maquete

- Baixar mostra o carregamento e o toast; nenhum arquivo é gerado.
- Salvar no item grava o nome do arquivo no campo, em memória; recarregar a página zera.
- Reenviar mostra a confirmação e o toast; nada sai.
- O canvas do Spaceflow é desenho estático.
- "Simular falha ao gerar", no andaime, mostra o erro da janela Exportar.

### Crítica e acessibilidade

Conferido no Chrome em 2026-12-08, em claro e escuro, PT, EN e ES, nas 3 telas, com o `medir-contraste.js`.

- **Corrigido nesta rodada:**
  - a janela Exportar fechava no 1º clique dentro dela quando aberta pelo menu da linha (o foco voltava ao botão ▾).
    A janela agora abre depois que o menu fecha;
  - status e motivo do arquivo em verde e vermelho sobre branco davam 3,8:1. O texto ficou escuro e a cor foi
    para um ponto ao lado;
  - a faixa ENSPACE do layout (branco sobre magenta, 3,4:1) passou a texto grande (20 px, negrito), que pede 3:1;
  - o rodapé do layout e a legenda "1 página A4" subiram de tom (4,4:1 para mais de 4,5:1);
  - os botões de página anterior e seguinte ganharam rótulo para leitor de tela;
  - "Anexos (0)" virou "Anexos", seguido de "Sem anexos.";
  - os nós do canvas ficaram mais afastados para o rótulo "Arquivo do e-mail" caber entre o E-mail e o CRUD (o
    rótulo saiu depois; o espaço ficou, igual entre todos os nós).
- **Fica, é do tema copiado:** o magenta do tema sobre branco dá 3,4:1 em texto pequeno (botão primário, item ativo
  do menu, página atual). Está no `main.css` copiado do en-docs, fora do escopo desta proposta.
- **Teclado:** menu da linha, janelas e listas são do Nuxt UI (Reka): abrem com Enter, fecham com Esc e devolvem o
  foco. Cada botão só com ícone tem rótulo.
- **Texto que estoura:** em espanhol, "Descargar" e os rótulos do menu cabem; o nome do arquivo longo rola dentro
  do campo, com a extensão fixa ao lado.

### Ajustes da redatora no nó (2026-12-08)

- **Pedido (literal):**
  > alem disso, no nó nao deve ser possivel definir a ordem das variveis de saida. isso é inuti. trabalho a toa pro
  > user
  >
  > nao precisamos também do blockquote azul no nó. esse aviso nao é necessário.
  >
  > Gera um arquivo do e-mail depois que ele sai, para os próximos nós usarem.
  >
  > esse texto ta ruim tambem no nó. pode explicar que fica como variavel de saida. pode usar termo tecnico nese caso
  > pra nao florear demais e acabar sendo inconclusivo, como ta agora.
- **Mudou:** saíram a alça de arrastar das variáveis e o aviso azul de espera; o texto da seção diz a variável de
  saída e o formato; a ajuda das variáveis diz "Use em", não "Arraste para".

### Nenhuma marca de proposta na tela

Pedido da redatora em 2026-12-08: "nao precisa dessa badge de \"novo\" nas telas, ok? senao o edv vai achar que é pra
fazer fundo rosa e badge de novo em todo lugar que vc indicar no visual".

Saíram o selo Novo e o fundo rosa da seção do nó, o selo Novo e o contorno rosa do campo do item, o contorno do nó
E-mail e a borda tracejada do nó CRUD. O que é proposta se lê no `DECISOES.md` ("A fronteira") e na alternância
"Como é hoje" e "Proposta" da barra do protótipo, nunca na tela.

### Evidência

- `evidencias/dev-01` a `dev-06`: o develop em 2026-12-08 (BRIEFING).
- `evidencias/proposta-01-menu-da-linha.jpg`: Exportar no menu da linha.
- `evidencias/proposta-02-exportar-pdf.jpg`: a janela Exportar, em PDF.
- `evidencias/proposta-03-ver-email.jpg`: a janela Ver E-mail com o cabeçalho e o botão Exportar.
- `evidencias/proposta-04-salvar-no-item.jpg`: o Destino "Salvar num campo do item".
- `evidencias/proposta-05-campo-do-item.jpg`: o arquivo no campo Comprovantes de envio.
- `evidencias/proposta-06-no-email-arquivo.jpg`: a seção Arquivo do e-mail no nó, sem a lista da saída nem o exemplo.
- `evidencias/proposta-07-canvas.jpg`: o fluxo com o selo PDF e o CRUD que usa o arquivo.
- `evidencias/proposta-08-escuro-espanhol-erro.jpg`: escuro, espanhol, e-mail com erro.

### CSS próprio

Nenhum arquivo de CSS novo. Classes utilitárias além dos tokens, com o motivo:
- a grade do canvas (`bg-[linear-gradient…]`) e a curva das arestas: copiadas do protótipo no-de-documentos;
- `[writing-mode:vertical-rl]` nas faixas ENTRADA e SAÍDA do modal do nó: o develop escreve na vertical e o Nuxt UI
  não tem componente para isso;
- a prévia do arquivo usa só tokens semânticos e acompanha o tema. No produto, o arquivo sai sempre claro; no
  protótipo, o escuro serve para conferir contraste da prévia.

### Ver

- Lista: andaime › E-mails Enviados › Proposta › menu ▾ de qualquer linha › Exportar.
- Ver E-mail: menu ▾ › Ver E-mail › Exportar no topo.
- Salvar no item: andaime › Pasta E-mails do item › Exportar › Destino "Salvar num campo do item".
- Spaceflow: andaime › Nó E-mail no Spaceflow (o modal abre na seção nova).
- Estados: andaime › Estado da lista (Com e-mails, Sem e-mails, Carregando, Erro ao carregar) e Simular falha.
