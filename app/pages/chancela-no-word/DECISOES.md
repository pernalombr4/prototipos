# Decisões: chancela no plugin do Word

## Rodada 1 · 2026-12-05
- **Pedido (literal):** "fazer com que, no plugin do word, seja possível ter conexao com a funcionalidade de chancelas de usuario e geral pra poder chancelar documentos."
- **Mudou:**
  - o painel do plugin ganha a 3ª aba, **Chancela**, depois de Assistentes (IA) e Templates, com o "?" como as outras;
  - a aba pede o formato (PDF ou DOCX), a chancela (tipo, posição e, na chancela única, tamanho e imagem) e onde
    salvar (item, campo de anexos e nome do arquivo);
  - enquanto a aba está aberta, cada página do documento mostra a **prévia da chancela** no canto e no tamanho do PDF,
    com contorno tracejado; a prévia não entra no documento. Ao mudar canto, tamanho ou imagem, o documento rola até
    a prévia da 1ª página, para a mudança não passar despercebida no canto de baixo;
  - "Chancelar e salvar no item" mostra o carregamento ("Convertendo para PDF e aplicando a chancela..."), depois o
    resultado: o arquivo, o item, o campo, as páginas chanceladas e "Ver o item no ENSPACE";
  - os estados: pessoa sem chancela cadastrada (aviso com "Usar a chancela única" e o botão desligado), chancela
    única sem imagem (a prévia mostra a caixa vazia e o salvar pede a imagem), formato DOCX (aviso de que a chancela
    só se aplica em PDF e o botão vira "Salvar no item") e a chancela que some entre a escolha e a aplicação (RN934:
    o PDF não é salvo).
- **Fronteira:** muda a aba Chancela e a camada de prévia sobre as páginas; não muda a janela do Word, a barra do
  painel, a linha do workspace nem as abas Assistentes (IA) e Templates.
- **Decidido:**
  - **"Chancela geral" é a chancela única.** Mesmos rótulos, opções e ajudas do nó Gerar documento: Chancela do
    usuário e Chancela única, os 4 cantos com Inferior direito marcado, Automático (até 80×80) ou Personalizado (1 a
    80), PNG ou JPEG até 5 MB.
  - **O documento do Word não muda.** O ENSPACE converte uma cópia em PDF no servidor e aplica a chancela, como o
    módulo de assinaturas já faz. No Word para a web o suplemento só recebe DOCX (pesquisa), então o PDF não pode
    nascer no plugin.
  - **A chancela do usuário usa o tamanho de Gestão de Membros**, como o back faz hoje no módulo de assinaturas; o
    campo Tamanho só aparece na chancela única. O nó do Spaceflow deixou isso em aberto (P652).
  - **Formato antes da chancela**, como no nó Gerar documento: DOCX esconde a chancela e mostra o aviso RN931.
  - **O item já vem marcado** quando o documento conhece o item de onde veio (o protótipo supõe o CTR-0201). A busca é
    por referência ou nome, porque o workspace tem centenas de itens (regra 34).
  - **"A chancela é uma imagem no PDF. Ela não substitui a assinatura eletrônica."** no pé da aba, como o Docusign
    separa carimbo de selo com certificado.
- **Descartado:**
  - Pôr a chancela na aba "Documento" proposta no `editor-de-documentos`. Motivo: aquela aba não chegou ao produto, e
    a chancela teria de esperar a entrega dela.
  - Marca d'água do Word no próprio documento. Motivo: fica no cabeçalho, só no centro, e a pessoa apaga.
  - Posição livre por arrasto, o padrão de mercado. Motivo: o produto usa os 4 cantos com margem fixa no fluxo antigo,
    no módulo de assinaturas e no Spaceflow.
- **Não deu:**
  - Abrir o plugin de verdade. Por quê: o manifesto aponta para produção e o código do plugin não está nos
    repositórios que a máquina lê. A casca saiu dos prints do Tango da doc.
  - Ver os textos do plugin em inglês e espanhol. Por quê: os prints são em português; os rótulos EN e ES da casca são
    tradução do protótipo.
  - Explorar por dentro o Docusign para Word e o Acrobat. Por quê: falta conta ou o sim para criar uma.
- **Maquete:**
  - a janela do Word inteira (guias, régua, barra de status);
  - a busca de agentes e de templates, "Gerenciar Agentes", o menu "⋮", o "..." e voltar ao workspace;
  - aplicar espera 1,8 s; nada sai do navegador; o arquivo do resultado não abre;
  - "Usar a imagem de exemplo" põe a chancela desenhada do protótipo;
  - a bandeira troca o idioma de tudo, não só do painel.
- **Em aberto:**
  - **P1:** a chancela única precisa ficar guardada no workspace (uma "chancela geral" que quem administra cadastra 1
    vez), ou cada pessoa envia a imagem no painel? Hoje cada lugar recebe a própria imagem.
  - **P2:** com "Habilitar carimbo personalizado em documentos" desligado em Sistema, o plugin esconde a Chancela do
    usuário?
  - **P3:** o PDF salvo no item substitui o arquivo do campo ou entra ao lado dos que já estão lá?
  - **P4:** o plugin vê só os itens que a pessoa pode editar?
- **CSS próprio:** nenhum `<style>`, `:deep()` nem `!important`. Valores fixos em utilitário: a largura do painel
  (340 px, a do painel do Office) e a página A4 (560 por 792 px, 0,94 px por pt), para a prévia ter a escala do PDF.
  O carimbo desenhado (`_Chancela.vue`, cópia do `no-de-documentos`) usa 1 cor fixa: é a imagem, não a interface.
- **Crítica e acessibilidade (2026-12-05):**
  - percorridos no navegador: chancela do usuário, chancela única sem imagem (o salvar mostra "Envie a imagem da
    chancela." e a caixa vazia na página), imagem de exemplo, os 4 cantos, Personalizado 50 × 50, DOCX, pessoa sem
    chancela, a chancela que some (RN934), o resultado, "Como é hoje", EN e ES (os rótulos cabem no painel de 340 px);
  - contraste medido no painel, claro e escuro: nenhum texto abaixo de 4,5:1, salvo o branco sobre a primária
    (3,39:1 no claro) no botão principal e na aba ativa. É a primária do tema dos protótipos, igual em todos; no
    produto vale o azul;
  - corrigido na rodada: "3 páginas", ".pdf", a hora do resultado e a nota jurídica subiram de cor; o "?" de cada
    opção dos 2 seletores ganhou o rótulo "Ajuda da opção" para leitor de tela; a nota jurídica some no DOCX;
  - a prévia sobre a página é `aria-hidden`: quem usa leitor de tela tem o canto e o tamanho escritos nos campos.
- **Andaime:** trocar de pessoa abre a aba em Chancela do usuário; trocar "Como é hoje" e "Proposta" volta ao
  formulário.
- **Prints da rodada:**
  - ![Chancela do usuário com a prévia no canto](evidencias/proposta-01-chancela-do-usuario.jpg)
  - ![Chancela única no canto superior esquerdo](evidencias/proposta-02-chancela-unica-no-canto.jpg)
  - ![Pessoa sem chancela cadastrada](evidencias/proposta-03-sem-chancela-cadastrada.jpg)
  - ![Formato DOCX](evidencias/proposta-04-formato-docx.jpg)
  - ![Documento chancelado e salvo no item](evidencias/proposta-05-documento-chancelado.jpg)
  - ![A chancela não foi aplicada](evidencias/proposta-06-chancela-nao-aplicada.jpg)
- **Ver:** https://pernalombr4.github.io/prototipos/chancela-no-word/
