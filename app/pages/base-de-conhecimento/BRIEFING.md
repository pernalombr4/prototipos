# Base de conhecimento universal: briefing

## A demanda

- **Pedido (literal), 2026-12-11:** "nao precisa medir o custo, só protitpar / mas antes me traga sua proposta no corpo do chat aqui. como seria seu prototipo?", e, depois da proposta no chat: "Sim, prototipar".
- **De onde veio:** a proposta de reformulação da base de conhecimento, no repositório de pesquisa (`pesquisa-de-mercado/runs/2026-12-11-base-de-conhecimento/RELATORIO.md`). Ela nasceu de um caso real: um escritório com 76 modelos de resposta a ofícios judiciais, espalhados em 5 categorias, uma por país, que o agente de IA não consegue consultar bem.
- **O que a redatora aprovou na proposta do chat:**
  - base universal do workspace, várias bases por workspace;
  - criar, ler, atualizar e apagar em todos os pontos de contato: tela, agente de IA, Spaceflow, API e MCP;
  - com coleção dentro da base;
  - o Spaceflow entra pela aba "Onde é usada";
  - a tela antiga de perguntas vira a base "Perguntas respondidas", por importação.

## A tela e a jornada

A porta é o item de menu que já existe: **Membro › Knowledge › Knowledge Base**.
Na rodada 3, a porta passa a ser o módulo: Configurações › Sistema › Módulos liga a base, e o item Bases de
conhecimento aparece em Módulos no menu (DECISOES, rodada 3).

| # | Tela | O que a pessoa faz |
|---|---|---|
| 1 | Lista de bases | Vê as bases que pode ver, o que pede atenção (vencidas, rascunhos da IA, arquivos com erro) e quanto a IA lê |
| 2 | Tela da base | Navega por coleção, acha a entrada pela busca da base, filtra por status, validade e campo, age em lote |
| 3 | Entrada | Escreve em texto rico, preenche os campos, anexa arquivos, define validade, publica, vê e restaura versões |
| 4 | Configurar | Geral, Campos, Permissões (cargo, grupo, membro × Ver, Editar, Administrar; base inteira ou coleção) e Uso pela IA |
| 5 | Perguntar ao BENI | Vê o que o BENI encontra: candidatas com trecho e relevância, depois a entrada inteira |
| 6 | Importar | De uma categoria (com o mapa de campos), de planilha, de arquivos em lote ou da tela antiga |
| 7 | Onde é usada e Spaceflow | Vê agentes e fluxos que usam a base; abre o fluxo com o nó "Base de conhecimento" e o gatilho "Entrada venceu" |

## O que é sucesso

- A pessoa acha e mantém o conteúdo sem sair da base: nada de 5 categorias soltas para 1 assunto.
- O agente de IA lê só o que está publicado e dentro da validade, e a tela diz isso em cada entrada.
- A mesma operação existe na tela, no agente, no Spaceflow, na API e no MCP, com as mesmas permissões.
- A tela antiga de perguntas tem para onde ir, sem perder as respostas.

## O que a pesquisa de UX já dizia

Consultado `../enspace-ux-research`, tema `temas/base-de-conhecimento/` (Sessão 2, 2026-09-14, persona leiga):

| Fricção | O que diz | Como o protótipo responde |
|---|---|---|
| S2-F1 | A tela nasce invisível: só aparece se alguém a põe no menu pelo editor de menus | Fora do escopo: a porta continua o item de menu. Fica como pergunta para o épico |
| S2-F2 | A tela inteira é um campo de busca: sem título, sem explicação, sem estado vazio, sem listagem | A tela vira lista de bases com título, descrição, estado vazio com ação e listagem |
| S2-F3 | A busca não devolve nada, nem "nenhum resultado" | Busca da base que acha enquanto se digita, com "Nenhuma entrada contém..." e a passagem para o BENI |
| S2-F4 | O único caminho de publicar está a 6 níveis, dentro da tarefa do fluxo da categoria | Criar e publicar na própria base; pelo Spaceflow, o nó novo |
| S2-F5 | Português vazando na interface em inglês | O texto novo existe nos 3 idiomas |
| S2-F6 | A trilha mostra o segmento da rota ("KnowledgeBase") | Achado da casca, mantido como está (regra 37) |

## O que o develop faz hoje

Visto no Chrome da redatora, workspace `teste-ux`, em 2026-12-11.

| Print | O que mostra |
|---|---|
| `evidencias/dev-01-tela-de-hoje-e-menu.jpg` | `/workspaces/teste-ux/KnowledgeBase`: só o rótulo "Buscar Pergunta" e o campo; o menu Knowledge aberto com "Knowledge Base" |
| `evidencias/dev-02-busca-sem-retorno.jpg` | "contrato" digitado: nada muda na tela, nem a mensagem de nenhum resultado |
| `evidencias/dev-03-central-de-agentes.jpg` | `/settings/ai/agents`: a Central de Agentes IA. O formulário Criar Agente (Essencial, Personalização, Testar) não tem campo de base de conhecimento |

Lido no código (skill `investigar-codigo`, detalhe em `pesquisa-de-mercado/runs/2026-12-11-base-de-conhecimento/evidencias/estado-atual-no-codigo.md`):

- a tela de hoje lê as perguntas públicas respondidas e filtra no navegador; não tem IA;
- o back já tem o plugin de base de conhecimento com bases, documentos, envio e busca semântica (trecho de 1.000 caracteres, corte de relevância 0,6), sem tela, sem permissão por base, sem versão e sem validade;
- o agente guarda `knowledge_base_ids` (está no SDK, `Agent`), mas o chat não repassa essa lista à busca automática;
- o Spaceflow só alcança a base pelo nó Agente de IA; não há nó nem gatilho de base.

## A casca da tela, item por item

Copiada do develop em 2026-12-11 (dev-01 e dev-03) e da casca do protótipo `caixas-com-dominio-proprio` (2026-12-09), sem a entrada Domínios, que era proposta de lá.

| Parte | O que foi copiado |
|---|---|
| Menu lateral | Workspace e slug no topo; Buscar com Ctrl K; grupos Membro (Início, Spaceflows, Categorias, Tarefas, Agenda, Relatórios, Knowledge com o filho Knowledge Base), Módulos (Assinaturas), Configurações (Visão Geral, Sistema, Estrutura com Categorias, Listas e Spaceflow, Gestão de Membros, Interface, E-mails, Integrações, Agentes de IA, Logs) e Ajuda (Releases, Documentação); seta para recolher. Largura de 240 px, medida no develop em 2026-12-11 |
| Barra do topo | Recolher, voltar, avançar, recarregar, início; a trilha com Ctrl B e a estrela; idioma, tema, Suporte, sino com 99+ e o avatar |
| Trilha | "KnowledgeBase" como no develop, também em português |
| Listas | A barra (busca suave, colunas visíveis, criar, recolher filtros), a tabela com ordenar e filtrar no cabeçalho e Ações em 1º, o rodapé com total e páginas e a gaveta redimensionável: cópias de `caixas-com-dominio-proprio` |
| Spaceflow | O editor (abas, painel do fluxo, grade, cards, zoom) e o modal de nó (faixas ENTRADA e SAÍDA), cópias do mesmo protótipo |

**Achados da casca, sem correção aqui:** "Knowledge" e "Knowledge Base" em inglês no menu em português; a trilha com o segmento da rota.

## Cenário e dados

- Dado fictício em `mocks.ts`. Nenhum dado de cliente: o volume (76 modelos em 5 países) é o do caso real; os textos são inventados.
- Workspace fictício "Escritório Modelo", 4 bases: Respostas a ofícios judiciais (5 coleções, 76 entradas), Políticas de RH (PDFs, 1 com erro de leitura), Procedimentos do atendimento (vencidas e 2 rascunhos da IA) e Perguntas respondidas (a que veio da tela antiga).
- 3 perfis no andaime: Owner, Analista jurídico e Atendente, cada um com acessos diferentes.
- Nada foi criado no develop: a exploração só leu.
