# Chancela no plugin do Word

## A demanda, como veio

> fazer com que, no plugin do word, seja possível ter conexao com a funcionalidade de chancelas de usuario e geral pra poder chancelar documentos.

Pedido de protótipo que simule a interação. Veio por outra sessão, depois do protótipo `no-de-documentos` (nó Gerar
documento do Spaceflow, com a seção Chancela), aprovado em 04/12/2026. Os termos e as regras de lá valem aqui, para o
Word e o Spaceflow falarem igual.

- **Tela:** o painel do plugin do ENSPACE dentro do Word.
- **Sucesso:** quem escreve o documento no Word aplica a chancela dele ou a chancela única e salva o PDF chancelado no
  item, sem sair do Word.
- **"Chancela geral"** é a chancela única do produto (a mesma imagem em todas as páginas, a da empresa).

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` em 05/12/2026: o índice dos temas, o `UX_REPORT.md` e o `ENSPACE_UX_AGENT.md`, pelos
termos "word", "plugin", "chancela" e "carimbo". **Não havia nada sobre o plugin do Word nem sobre a chancela.**

O repositório de protótipos tem 2 vizinhos:
- `editor-de-documentos` (out/2026): propôs a aba "Documento" no painel do plugin, com o vínculo ao item e "Salvar no
  ENSPACE" (RF133 a RF141 do `REQUISITOS-WORD.md`). Não chegou ao produto: a doc do plugin não cita essa aba;
- `no-de-documentos` (dez/2026): a seção Chancela do nó Gerar documento e as regras RN931 a RN934.

## O plugin do Word hoje

Fontes, só de leitura: a doc do Word Plugin no `en-docs` (Visão geral, Instalação, Acesso e painel, Assistentes de IA
e playbooks, Templates e blocos inteligentes), as release notes 1.0.0 a 1.1.2 e os prints do Tango dessas páginas.
O código do plugin não está nos repositórios que a máquina lê (front, back, SDK e admin da Enlighten-Brasil); o back só
registra a integração `word_plugin` no catálogo de Integrações.

![Painel hoje: aba Assistentes (IA)](evidencias/hoje-01-painel-assistentes.png)
![Painel hoje: seleção de workspace](evidencias/hoje-02-selecao-de-workspace.png)
![Painel hoje: conversa com um agente](evidencias/hoje-03-chat-com-agente.png)

O fluxo de hoje:
1. Instalação por manifesto (Word para a web, Windows e macOS); a loja da Microsoft segue em homologação.
2. Início › grupo Enspace › **Abrir Painel Enspace** abre o painel à direita.
3. Login com a conta do ENSPACE, sem sair do Word.
4. **Selecione o workspace**: busca, cards ou lista, só os workspaces a que a pessoa tem acesso.
5. 2 abas: **Assistentes (IA)** (agentes revisores, BENI, playbooks, chat sobre o documento) e **Templates** (usar um
   template, criar template do documento, variáveis e blocos inteligentes). A redatora informou em 2026-12-07 a 3ª
   aba, **Tarefas**, que a doc ainda não cita.
6. A IA devolve as mudanças como marcas de revisão do Word.

O que o plugin não faz hoje:
- não abre o documento de um item e não salva o documento num item (o BENI cria um item novo a partir do documento);
- não tem chancela, carimbo nem assinatura.

### A casca do painel, item por item

| Parte | Como é hoje (print) |
|---|---|
| Barra do painel do Office | "Enspace", "..." e fechar |
| Linha do workspace | voltar (troca de workspace), ícone do workspace em quadrado da cor primária, nome cortado com reticências, bandeira do idioma do painel em círculo, menu "⋮" |
| Abas | "Assistentes (IA)", "Templates" e "Tarefas", cada uma com "?", a ativa sublinhada na cor primária. A aba Tarefas foi informada pela redatora em 2026-12-07; sem print nem doc, o conteúdo dela não foi copiado |
| Assistentes | "Conversa com IA" com "?" e o total; busca "Pesquisar agentes..."; alternador cards e lista; card "Gerenciar Agentes" com "Abrir"; grupo "AGENTES ENSPACE"; card do agente com ícone, nome e descrição |
| Templates | "Templates" com o total; busca e filtro de categoria "Todas"; card tracejado "Criar Template do Documento"; aviso vermelho "Atenção ao conteúdo"; cards de template com categoria, descrição, variáveis e data |

A janela do Word ao redor é do Microsoft Word para a web; no protótipo ela é neutra e sem marca.

## As 2 chancelas que o produto já tem

### Chancela do usuário (Gestão de Membros)

![Gestão de Membros › membro › Chancela](evidencias/dev-02-chancela-do-membro.png)

- **Onde:** Configurações › Gestão de Membros › membro › botão **Chancela** (develop, `.../settings/access?tab=members`).
- **Só aparece** com **Habilitar carimbo personalizado em documentos** ligado em Configurações › Sistema ›
  Configurações Adicionais (`enable_stamp_custom`). No workspace de exploração estava desligado.

  ![Sistema: Habilitar carimbo personalizado em documentos](evidencias/dev-01-sistema-carimbo-personalizado-desligado.png)
- **O modal** "Configuração da Chancela": "Definição de tamanho da chancela" (Automático ou Personalizado, largura e
  altura de 1 a 80) e "Configurar uma Chancela" (upload).
- **Grava** `custom_seal` (a imagem) e `seal_configuration` (`size_type`, `width`, `height`) no membro.
- **Lido no código:** o upload do membro aceita só PNG; a chancela única aceita PNG ou JPEG.

### Chancela única

- Uma imagem PNG ou JPEG enviada onde a chancela é configurada: a tarefa do fluxo antigo, o envelope avulso do módulo
  de assinaturas, o nó de Assinatura eletrônica e, na proposta aprovada, o nó Gerar documento.
- **Não existe uma chancela única guardada no workspace.** Cada lugar recebe a própria imagem.

### Como o back aplica (módulo de assinaturas, desde 2026-11-30)

| Regra | Comportamento |
|---|---|
| Tipo `unique` | a imagem enviada |
| Tipo `user` | `custom_seal` e `seal_configuration` do membro que pediu: o tamanho vem de Gestão de Membros |
| Posição | `bottom_right` (padrão), `bottom_left`, `top_right` ou `top_left`, a 10 pt da borda, em todas as páginas |
| Tamanho | `automatic` usa o da imagem; `personalized` usa largura e altura de 1 a 80; o resultado fica em até 80 por 80 pt, com a proporção |
| Documento | PDF, ou DOCX, DOC, ODT e RTF convertidos para PDF pelo OnlyOffice antes |
| Falha | imagem fora do workspace ou membro sem chancela: recusa com o motivo, em vez de mandar o documento sem chancela |

A função que desenha a chancela no PDF já existe no back; não existe rota que só chancele e salve no item, sem enviar
para assinatura. É o que o plugin precisaria.

## Onde trava

- O plugin não conversa com a chancela: quem escreve no Word salva, sobe no ENSPACE e chancela por outro caminho
  (tarefa do fluxo antigo ou envelope do módulo de assinaturas).
- No Word para a web, o suplemento recebe o documento em DOCX, não em PDF (pesquisa, Office.js). A conversão tem de
  ficar no servidor, como o back já faz no módulo de assinaturas.

## Achados de passagem

- **"carimbo" e "chancela" para a mesma coisa:** a chave em Sistema diz "Habilitar carimbo personalizado em
  documentos"; o botão do membro e o modal dizem "Chancela".
- **A chancela do membro aceita só PNG;** a chancela única aceita PNG ou JPEG (lido no código).
- **"80px" no texto de ajuda do modal do membro;** o back mede em pontos (pt).
- **O dono do workspace vê "Os dados do proprietário não podem ser alterados",** mas o botão Chancela aparece no mesmo
  modal quando a chave de Sistema está ligada.

## Preparo

- Nada criado por API. Em Configurações › Sistema do workspace de exploração, liguei a chave da chancela por membro
  para ver o botão e o modal, e desliguei de novo.
- Os prints do painel de hoje são recortes dos prints do Tango da doc; os recortes deixam de fora a seta do mouse
  que está na imagem original. O print do modal do membro é recortado no modal, para não mostrar o e-mail da pessoa.
