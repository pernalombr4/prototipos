# Decisões: Conectores no catálogo de Apps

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
