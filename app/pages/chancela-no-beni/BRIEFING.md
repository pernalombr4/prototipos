# Chancela do usuário pelo BENI

## A demanda, como veio

> "fazer com que o beni/ a ia do enspace tenha a capacidade de usar a chancela do usuário que ta conversando no momento"
>
> "se julgar que o da ia com cahncela nao precisa ser prototipado, ok. basta criar o card"

## Tela e jornada

O chat do BENI, flutuante e em tela cheia (Assistente de IA › Chat), no pedido de um documento.

## O que é sucesso

Quem conversa com o BENI pede a chancela num documento e recebe o PDF com a própria chancela em cada página, sem sair
da conversa.

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (índice de temas, `UX_REPORT.md` e todos os `.md`) por "BENI", "chancela",
"assistente", "IA" e "stamp". Nada sobre chancela nem sobre ferramentas do BENI.

O que já existe neste repositório sobre o BENI: `central-de-agentes-de-ia/BRIEFING.md`, que registrou as ferramentas
do chat e a falta de confirmação antes de ferramenta que grava.

## O develop hoje

Visitado em 2026-12-05, no workspace de exploração, pelo Chrome.

| Tela | URL | Print |
|---|---|---|
| Chat do BENI, pedido de PDF e da chancela | `/workspaces/<ws>/ai/chat/<id>` | `evidencias/develop-01-beni-gera-pdf.jpg` |
| A resposta sobre a chancela | idem | `evidencias/develop-02-beni-explica-que-nao-chancela.jpg` |

Pedido feito ao BENI: gerar um PDF de 1 página e dizer se consegue aplicar a chancela de quem conversa.

- O BENI chamou `generateDocument` e `getWorkspaceMembers`, gerou `declaracao-de-teste.pdf` e devolveu o link, válido
  por 7 dias.
- Sobre a chancela, respondeu que não consegue: a ferramenta de membros não traz a imagem da chancela, a geração de
  PDF não insere imagem e o preenchimento de PDF só preenche campo de formulário.

## Lido no código do ENSPACE (develop, 2026-12-05)

Leitura pela skill `investigar-codigo` (back `enlighten-api@develop 33710c6a4`, front `en-space@develop a4f725ade`,
SDK `en-sdk@develop 74d6648`). As citações ficaram no rascunho da sessão; aqui, o que vale para a proposta.

**A chancela hoje**

- Cada membro guarda a imagem da chancela e o tamanho próprio (Automático ou Personalizado, com largura e altura). Quem
  grava é o modal do membro em Gestão de Membros.
- O back já tem a função que aplica a chancela em todas as páginas de um PDF, no canto pedido (padrão: inferior
  direito), com o limite de 80 por 80 pontos. Imagem em outro formato que não PNG ou JPEG é convertida.
- Documento Word (DOCX, DOC, ODT, RTF) é convertido em PDF antes da chancela, no caminho do nó de Assinatura
  eletrônica.
- Quem aplica hoje: a tarefa de chancela do fluxo antigo, o campo PDF com chancela (no envio do arquivo) e o nó de
  Assinatura eletrônica do Spaceflow.
- Sem chancela cadastrada, a tarefa do fluxo antigo pula a chancela sem erro; o nó de Assinatura eletrônica para com
  "O solicitante não tem chancela configurada no cadastro de membro deste workspace".
- A tarefa do fluxo antigo grava o PDF chancelado ao lado do documento, sem substituí-lo.

**O BENI hoje**

- Ferramentas no modo Padrão: consulta de estrutura, itens, tarefas, membros (só leitura) e utilitários (e-mail,
  `generateDocument`, `readFile`, `inspectPdfForm`, `fillPdfForm`, base de conhecimento, data, busca na web).
- O modo Planejamento só lê: sem gravação, e-mail nem geração de documento.
- `generateDocument` devolve um link do arquivo, válido por 7 dias, e não grava em campo de item.
- `fillPdfForm` é o precedente mais próximo: baixa um PDF por endereço, edita, sobe o arquivo novo e devolve o link.
- O anexo da conversa chega à ferramenta como endereço; `readFile` lê anexo e arquivo de campo do item.
- A ferramenta conhece o membro da conversa e confere a permissão dele antes de agir. Sem membro (execução por fluxo),
  roda sem conferência.
- **Não existe:** confirmação antes de ferramenta (só o texto do prompt pede confirmação para mudança de estrutura) e
  nenhuma ferramenta do BENI usa chancela. Buscas feitas: termos de aprovação e confirmação no plugin de IA, no front e
  no SDK; "chancela", "seal", "custom_seal" e "stamp" no plugin de IA, no MCP e nas pastas de IA do front; nomes de
  branch com chancela, seal, stamp ou carimbo.

## Onde trava

- O BENI não tem acesso à chancela de quem conversa e não tem ferramenta que aplique imagem em PDF.
