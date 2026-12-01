# Decisões: Conectores no catálogo de Apps

## Rodada 3 · 2026-11-30

- **Pedido (literal):**
  - "saiba que nao vai ter "em breve" ja vamos disponibilizar todas."
  - "e nao precisa prototipar a interface de interaçao com o salesforce. basta colocar os links reais dos conectores no prototipo e o usuario na hora de testar vai chegar neles. eles estao no card do enspace dedicado a isso"
- **Mudou:**
  - os 4 conectores entram disponíveis: sai o estado "Em breve" (selo no cartão e na página, botão desligado e aviso) e o controle P3 do andaime. A pergunta P3 do card está respondida;
  - "Abrir conector" abre, numa aba nova, o endereço real de cada conector, o da tabela do card: ENCOURT em `https://www.encourt.io`, HubSpot em `https://external.integrations.enspace.io`, QuickBooks em `https://quickbooks.connector.enspace.io` e Salesforce em `https://salesforce.connector.enspace.io`;
  - sai a maquete da tela do conector (rodada 2) e o controle "Ambiente" do andaime: quem testa chega à tela real do conector.
- **Fronteira:** a aba Conectores, o cartão e a página do conector ficam como na rodada 2; nada muda no resto da tela.
- **Descartado:**
  - "Em breve" para Salesforce e QuickBooks. Motivo: os 4 saem juntos;
  - a maquete da tela do conector. Motivo: a tela é do conector e já existe no ar.
- **Para o dev:** a tarefa 1 do card continua: os conectores HubSpot, QuickBooks e Salesforce aceitarem o ambiente dedicado, como está na rodada 2. Ela acontece no site de cada conector, então não tem tela no protótipo; o print da tela no ar fica em [evidencias/conector-salesforce-onde-fica.jpg](evidencias/conector-salesforce-onde-fica.jpg), com o bloco "Onde fica o seu Salesforce" que o ambiente do ENSPACE pode seguir.
- **Ver:** https://pernalombr4.github.io/prototipos/conectores-no-catalogo-de-apps/ · [aba Conectores](evidencias/prototipo-aba-conectores.jpg)
- **Card (30/11/2026, com o "pode gravar no card" da redatora, no mesmo card do tema):** a descrição virou o épico ([requisitos/epico.md](requisitos/epico.md)), com 2 tarefas: "1. Ambiente dedicado nos conectores" e "2. Aba Conectores no catálogo de Apps". O campo Dependências diz que a tarefa 1 entra antes do catálogo. A pergunta do "Em breve" saiu. "Abrir conector" não leva o ambiente (resposta da redatora em 30/11/2026): o cliente informa o endereço na tela do conector.

## Rodada 2 · 2026-11-30

- **Pedido (literal):**
  - "considere que sao conectores, nao integraçoes nativas ok? entao pode dividir na tela de apps uma área de conectores. ou colocar um novo menu, se achar necessario. olhe como outros produtos fazem essa area de integraçoes e conectores, apps etc usando /deep-research pra tomar essa decisao"
  - "quando vai pra tela do conector, o usuario deve ser permitido a conectar um domínio proprio [...] o usuario deve ser permitido a colocar a url de ambiente separado do enspce dele [...] e isso deve funcionar. hoej ta fucnoinando so pra quem ta no ambiente compartilhado (be.enspace.io). tem que ser a tarefa 1 do card e estar declarado nas dependências (campo de dependencias do card)"
- **Decisão de navegação: área dentro de Apps, sem item novo de menu.** A pesquisa leu 22 produtos: nenhum dá item de menu próprio ao app de parceiro que se instala fora; o item irmão de "Apps" aparece só para outro tipo de objeto (chave, webhook, conexão), que é o que Credenciais e Webhooks já são no ENSPACE. Relatório: `pesquisa-de-mercado/runs/2026-11-30-conectores-na-navegacao/RELATORIO.md`.
- **Mudou:**
  - Apps ganha 2 abas abaixo do título: "Integrações" (a tela do develop, sem mudança) e "Conectores", cada uma com a contagem (9 e 4);
  - a aba Conectores abre com 1 linha que diz onde eles se instalam: "Os conectores ligam o ENSPACE a sistemas de parceiros. A instalação e a configuração de cada um acontecem no site do conector.";
  - "Conectores" sai da lista de categorias da aba Integrações;
  - no HubSpot, no QuickBooks e no Salesforce, "Abrir conector" leva o endereço do ambiente de onde a pessoa saiu (be.enspace.io ou o dedicado);
  - a tela do conector (site de fora) ganha o bloco "Onde fica o seu ENSPACE", no mesmo desenho do bloco "Onde fica o seu Salesforce" que o conector já tem: Compartilhado (be.enspace.io) ou Dedicado, com o campo do endereço. Vindo do catálogo, o campo chega preenchido, com "Preenchido com o ambiente de onde você veio."; endereço fora de `*.enspace.io` mostra "Informe um endereço do ENSPACE, como suaempresa.enspace.io." e o botão não segue;
  - o rodapé do cartão do conector diz em qual ambiente a pessoa entra: "Depois, entra com o seu usuário do ENSPACE em suaempresa.enspace.io."
- **Fronteira:** muda a aba Conectores, o destino de "Abrir conector" e o bloco "Onde fica o seu ENSPACE"; não muda o resto da tela de Apps (a aba Integrações é a cópia do develop), nem o resto da tela do conector, que é cópia do que está no ar em 30/11/2026.
- **Descartado:**
  - item "Conectores" no menu, ao lado de Apps, Credenciais e Webhooks. Motivo: nenhum dos 22 produtos faz; com 4 entradas, cria a dúvida "o HubSpot fica em Apps ou em Conectores?";
  - Conectores como mais uma categoria no meio das nativas (rodada 1). Motivo: o pedido de separar conector de integração nativa;
  - selo "Externo" no cartão. Motivo: a separação já está na aba.
- **Maquete:**
  - a tela do conector abre nesta rota, numa aba nova (`?conector=<slug>&ambiente=<endereço>`); no produto, abre o endereço do conector;
  - o ENCOURT abre o site dele: pela documentação do ENCOURT, ele já aceita a instância do ENSPACE;
  - "Conectar com ..." mostra um aviso do que o conector faz depois;
  - a tela do QuickBooks não abre no ar (o domínio aguarda DNS): os textos dela seguem o modelo do HubSpot;
  - as cores da tela do conector são as dos tokens dos protótipos, não as do conector;
  - "Ambiente" no andaime troca o ambiente de onde o catálogo foi aberto; `suaempresa.enspace.io` é inventado.
- **Movimento:** os cartões da aba Conectores entram em cascata; na maquete da tela do conector (tirada na rodada 3), o campo do endereço entrava com deslize curto.
- **Para o dev:**
  - a aba é um filtro do mesmo catálogo: o conector continua sendo uma `category` do bootstrap;
  - **tarefa 1 do card (dependência):** os conectores HubSpot, QuickBooks e Salesforce aceitarem o ambiente dedicado. Hoje eles entram sempre no login e na API do ambiente compartilhado. Cada ambiente dedicado tem a própria API (`api.<ambiente>.enspace.io`) e o próprio realm de login, e publica os 2 endereços na configuração pública do ambiente (medido em 30/11/2026 em 2 ambientes). Pela documentação de arquitetura dos conectores, o client de login de cada um existe só no realm do ambiente compartilhado;
  - "Abrir conector" com o ambiente na URL é desejável: sem ele, a pessoa escolhe o ambiente na tela do conector.
- **Crítica e acessibilidade:**
  - as opções de "Onde fica o seu ENSPACE" são botões com `aria-pressed`, como as do Salesforce; o campo tem nome acessível e o erro aparece abaixo dele;
  - o bloco novo fica abaixo do bloco do Salesforce porque o login do ENSPACE vem depois do login do Salesforce;
  - a aba Conectores esconde os 4 cartões até o clique; a contagem na aba avisa que eles existem.
- **Ver:** https://pernalombr4.github.io/prototipos/conectores-no-catalogo-de-apps/ · [aba Conectores](evidencias/prototipo-aba-conectores.jpg) · [tela do conector no ar](evidencias/conector-salesforce-onde-fica.jpg)

## Rodada 1 · 2026-11-30

- **Pedido (literal):** "tem um card no enspace pedindo pra adicionar cards de 3 ou 4 novas integraçoes na tela de apps do enspace. busque por esse card e faça a prototipaçao disso, considerando a nova tela de integraçoes que ta disponivel em develop. use /investigar-codigo e olhe em tela tambem como está em develop pra só usar a mesmíssima estética, sem mudanças"
- **Mudou:**
  - categoria "Conectores" no catálogo, com ENCOURT, HubSpot, QuickBooks e Salesforce, na mesma ordenação das outras categorias (pelo nome traduzido: em português cai entre Canais de Mensagem e Documentos);
  - cartão do conector com o mesmo UCard do cartão de app: logo h-10, nome, descrição em 3 linhas e botão outline com seta no rodapé;
  - no cartão, sem selo de instalação (como o Word Plugin), com a linha "Compatível com" no estilo da linha de credenciais do cartão de assinatura (ícone de tomada, texto pequeno e esmaecido) e o botão "Ver conector", com ícone de olho;
  - página do conector igual à do Word Plugin: voltar "Integrações", cartão com logo e nome, 1 botão no topo à direita e cartão "Sobre";
  - na página, o botão "Abrir conector", com o ícone de link externo, que abre o endereço numa aba nova; nenhum formulário de instalação nem selo de instalação (RF008);
  - na página, o aviso neutro "A instalação e a configuração deste conector acontecem no site dele, fora do ENSPACE." (RN001), no lugar onde as outras integrações mostram o aviso de permissão;
  - a trilha mostra o nome do conector, como faz com o Word Plugin.
- **Fronteira:** muda a categoria Conectores, o cartão e a página do conector; não muda nada do resto da tela (casca, título, botões do topo, assinatura eletrônica, os outros 4 apps, esqueleto e erro), que é cópia do develop de 30/11/2026.
- **Proposta para as perguntas do card (andaime, não é decisão):**
  - P3, "Salesforce e QuickBooks em breve": selo "Em breve" no cartão e na página, "Abrir conector" desligado e o aviso "Este conector ainda não está disponível. O botão Abrir conector fica liberado quando ele for lançado." A pesquisa mostra que o padrão do mercado é esconder o que não saiu; o selo só tem precedente no Twenty de 2024;
  - P2, "Salesforce e QuickBooks sem logo": um quadrado neutro com o ícone de tomada no lugar do logo, e o nome só no título.
- **Descartado:**
  - selo "Externo" no cartão. Motivo: nenhum dos 8 catálogos pesquisados usa, e o card não pede;
  - o nome do conector no lugar do logo (P2). Motivo: o nome aparecia 2 vezes no cartão.
- **Maquete:**
  - os logos dos 4 conectores são provisórios (P1 do card): HubSpot, QuickBooks e Salesforce com o símbolo da marca e o nome; ENCOURT com um ícone de balança e o nome. Os logos dos outros apps são os arquivos do produto, reduzidos;
  - "Gerenciar" dos provedores de assinatura, "Instalar integração" e "Baixar manifesto" mostram um aviso de que não fazem parte do protótipo;
  - "Como funciona" e "Credenciais cadastradas" não fazem nada;
  - o estado de erro e o de carregamento saem do andaime; o carregamento dura 0,9 s;
  - a cor primária é a do tema dos protótipos; no develop, o workspace de exploração usa azul.
- **Movimento:** os 4 cartões de Conectores entram em cascata; a página entra com deslize curto; a troca entre catálogo e página tem transição. O produto não tem animação de entrada nessa tela: o padrão de qualidade do card pede animação, e ela fica só no que é novo.
- **Para o dev:**
  - "Conectores" é mais uma `category` do bootstrap, com a chave de tradução nos 3 idiomas;
  - o conector precisa de um tipo próprio no catálogo, como o Word Plugin tem o `isDownloadOnlyIntegration`, e de um endereço externo, que hoje nenhuma integração tem (no protótipo, `external_url`);
  - "Compatível com" cabe no `additional_info`, que já existe no tipo (o Word Plugin grava `compatibility`);
  - o logo segue o padrão `/images/integrations/<slug>[_dark].png`.
- **Crítica e acessibilidade:**
  - o botão "Abrir conector" leva no nome acessível "(Abre em uma nova aba)", além do ícone;
  - o quadrado sem logo tem `role="img"` com o nome do conector;
  - a linha "Compatível com" usa `text-dimmed`, como a linha de credenciais do produto: o contraste fica abaixo de 4,5:1 no claro. Ficou igual ao produto, pelo pedido de não mudar a estética; vale revisar as 2 linhas juntas;
  - no espanhol, "Gestión de miembros" corta no menu lateral: é da casca, igual ao develop;
  - nenhum CSS próprio: só props, `ui` e utilitários com token.
- **Ver:** https://pernalombr4.github.io/prototipos/conectores-no-catalogo-de-apps/ · [catálogo](evidencias/prototipo-conectores.jpg) · [página](evidencias/prototipo-pagina-hubspot.jpg)
