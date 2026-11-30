# Pesquisa: conectores que se instalam fora do produto

Relatório completo, com fonte e data de cada afirmação:
`pesquisa-de-mercado/runs/2026-11-30-conectores-no-catalogo-de-apps/RELATORIO.md` (2026-11-30).

A pergunta: como cada catálogo de integrações mostra um app que se instala ou se configura **fora** do produto, e como marca o que ainda não saiu. Só páginas públicas, documentação e código aberto, sem conta e sem login. Sem prints: o navegador não renderizou a captura, e o relatório registra o motivo. Os rótulos estão transcritos no relatório.

## As referências obrigatórias e as extras

| Produto | Como resolve | Serve ao ENSPACE | Não serve |
|---|---|---|---|
| **Notion** | Card todo clicável, sem botão. Na página: "Get connection" quando instala no Notion, "Learn more" quando o parceiro configura fora. Os 2 em aba nova, sem ícone. | O rótulo muda conforme o lugar da instalação. | "Learn more" não avisa que a pessoa sai do produto. |
| **Twenty** | Card é link para a página; 1 botão no topo ("Install" ou "Connect", aba nova). Em 2024, "Soon" no lugar do botão e "Go to Windmill" com seta de link externo. | O mais parecido com o ENSPACE: 1 botão no topo da página. Único precedente de "Em breve" e de ícone externo. | Não agrupa por categoria. |
| **ClickUp** | App Center por categoria, card com "Add" e o estado (Connected). O Zapier usa o mesmo "Install" e manda ao Zapier. | Filtro "Works with". | O rótulo não diferencia o que se configura fora. |
| **monday.com** | App comum: "Install app". Assistente de IA configurado fora: "Connect" com ícone de página externa, que abre janela nova, numa seção própria. "You can use your app in:" no corpo. | O padrão mais próximo de "Abrir conector": ícone externo, janela nova e seção própria. | Selos de destaque por volume de instalação. |
| **Pipefy** | Aba "Integrations" no pipe; Integrations Hub; modelos do Zapier com "Use this zap", que leva ao Zapier. | Estado vazio que oferece integração sob medida. | A tela por dentro não aparece na ajuda. |
| Slack | Botão de instalar e link secundário "Learn more" para o site do desenvolvedor. | Separa o botão principal do link externo. | |
| HubSpot | Tipo "App" ou "Connector" no card e na página; bloco "Requirements" com o plano exigido no outro sistema. | "Connector" como tipo; requisitos visíveis. | Selo de parceiro por nível. |
| Attio | "Install app" em aba nova; seção "Configure" com os passos feitos no outro produto. | A seção que explica a configuração fora. | Mesmo rótulo para tudo, sem ícone. |

## O padrão que todos seguem

- O card fica igual aos outros e só abre a página do app, sem selo de "externo".
- A página tem 1 botão principal no topo; o rótulo muda conforme o lugar da instalação.
- O link externo abre em aba ou janela nova.
- O catálogo agrupa por categoria ou tipo; alguns dão seção ou tipo próprio ao que se conecta fora (monday, HubSpot).

## O que nenhum deles faz

- Nenhum põe no card um selo "Externo" ou "Instalado fora".
- Nenhum catálogo atual mostra card "Em breve". O único caso é o Twenty de 2024.
- Só o monday põe ícone de link externo no botão principal; os outros abrem em aba nova sem avisar.

## O que isso decide no protótipo

- Cartão do conector igual aos outros, sem selo novo; "Ver conector" leva à página (convenção de todos).
- "Abrir conector" com o ícone de link externo e aba nova (monday, Twenty de 2024): avisa que a pessoa sai do ENSPACE, o que só 1 dos 8 faz.
- 1 linha na página dizendo que a instalação e a configuração acontecem no site do conector (Attio, HubSpot).
- "Conectores" como categoria, como a seção própria do monday e o tipo do HubSpot.
- "Em breve" fica como estado do andaime, para a resposta à P3: o padrão do mercado é esconder o que não saiu.

## Rodada 2: área dentro de Apps ou item de menu

Relatório completo: `pesquisa-de-mercado/runs/2026-11-30-conectores-na-navegacao/RELATORIO.md` (2026-11-30), 22 produtos de CRM, gestão de trabalho, CLM, colaboração e automação, só páginas públicas.

| Achado | Exemplos |
|---|---|
| Nenhum dá item de menu próprio ao app do parceiro que se instala fora | 17 juntam app da casa e de parceiro no mesmo catálogo, com filtro, selo ou categoria: Teams, Jira, Linear, HubSpot ("Connector" é categoria da loja), Notion, Attio |
| O item irmão de "Apps" é outro tipo de objeto | Zendesk ("Apps", "Webhooks", "APIs", "Connections"); Pipedrive ("Marketplace apps" e "Webhooks" em "Tools and apps") |
| Quem separa usa objeto, permissão, controle ou tecnologia, nunca o lugar da instalação | Teams tirou os agentes embutidos da lista de apps por terem outro controle; Ironclad separa pelo mantenedor, num 2º nível |
| "Connector" tem outro sentido em Slack e Microsoft (passo de fluxo) | por isso a aba leva 1 linha que diz o que é |

**O que isso decide:** Conectores fica dentro de Apps, numa aba com contagem, e o menu não muda.
