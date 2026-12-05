# IA no Spaceflow: o Beni constrói fluxos

## A demanda, como veio

> Preciso de um novo protótipo na relação com o Spaceflow. Hoje, para criar o Spaceflow, a gente não pode contar com usuários que são muito leigos. A gente precisa de um certo conhecimento na tecnologia. Ou que o usuário utilize uma IA de fora, por exemplo, o Claude, para fazer os fluxos para ele. Mesmo que seja uma interface fácil de usar, em nós, de arraste, num canvas, como é o caso do N8N, o usuário não sabe fazer sozinho e a gente não tem uma IA dentro do fluxo que auxilie esse usuário na construção. A gente precisa de uma função, um agente, um plugin, uma skill, qualquer coisa do tipo. O que fizer mais sentido para IA do Nspace, para fazer construção de fluxos no Spaceflow. Basicamente um builder de fluxos do Spaceflow. E a gente precisa conseguir definir quais são os pontos de contato dele, do tipo, é um chat que aparece na hora que o cara vai criar o fluxo e ele pode conversar com a IA em vez de começar do zero. E a IA já lê o workspace todo dele, enfim, toma isso como contexto para sugerir o que ele vai criar, ou então para poder responder as perguntas dele já contextualizadas no workspace. É isso, mas é também ter um botãozinho ali de IA dentro do construtor de Spaceflow. Com essa ajuda, enfim, você precisa pesquisar no mercado como as ferramentas que têm construtores de workflows fazem uso de IA para facilitar a criação, edição, configuração desses fluxos.

Depois da pesquisa e da leitura do código, a redatora validou a proposta em 2026-12-05 ("Validado, prototipe").

- **Tela e jornada:** Configurações › Dados › Spaceflows (a lista e o "Novo Workflow") e o editor do fluxo (canvas, modal
  do nó, aba Execuções), com o chat do Beni.
- **Sucesso:** quem não é técnico descreve o processo em português, entende o plano antes de montar, vê o fluxo nascer no
  canvas desligado e só ativa depois de validar e testar com 1 item.

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (`temas/README.md`, a auditoria de `temas/plataforma` e o `UX_REPORT.md`) por Spaceflow,
fluxo, automação, IA, Beni e assistente. Não há auditoria do construtor nem do chat do Beni. O que há é vizinho:

- **Sessão 1 (BR-GEN-LEIGA), `UX_REPORT.md`:** a persona leiga não sabe ler "Spaceflows" no menu, e o diagnóstico do
  designer é que o ENSPACE é uma plataforma configurável e a pessoa chega esperando um produto pronto. É o mesmo público
  que esta demanda quer atender: quem não monta sistema.
- **`temas/plataforma`:** o contraste dos itens do menu e os rótulos acessíveis da barra do topo. Fora do escopo (casca).

## A pesquisa de mercado e o código

- Relatório completo, com 29 produtos e as fontes: repositório `pesquisa-de-mercado`,
  `runs/2026-12-05-ia-na-construcao-de-fluxos/RELATORIO.md`. O resumo do que serve está no `PESQUISA.md`.
- Leitura do código (develop de 2026-12-05, só leitura, pela skill `investigar-codigo`), no mesmo run,
  `evidencias/leitura-do-codigo.md`. O que pesa no desenho:
  - já existe no back um agente de fluxos (FLOW) que lê o fluxo aberto e devolve o grafo inteiro como proposta, sem
    gravar. Saiu do registro em 2026-06-23 e a tela nunca leu a proposta. A lista de nós que ele conhece não tem 7 tipos
    atuais (os 4 de IA, Atraso, Assinatura e Notificação por comparação);
  - o chat do Beni já aceita os modos leitura, escrita e planejamento e já recebe o fluxo em edição, se a tela mandar;
  - o editor já tem desfazer de até 50 passos, que troca o grafo inteiro de uma vez;
  - todo fluxo nasce ativo. O status "inativo" existe, mas não há rascunho nem rota de validar sem salvar;
  - o esquema dos nós confere a forma, não se a categoria, o campo ou o formulário citados existem;
  - o MCP do ENSPACE (21 ferramentas) não lê nem cria fluxo.

## O Spaceflow e o Beni hoje (develop, 2026-12-05)

Explorado pela tela no workspace de exploração. Criei o fluxo de teste "Teste IA no Spaceflow" (nº 2030), conversei com o
Beni e com o Beni Builder dentro dele e apaguei o fluxo no fim. Nenhum preparo por API.

### O caminho

1. Configurações › Dados › Spaceflows: tabela com Ações, Nome, Descrição, Status, Vers, Gatilho e Criado em
   ([dev-01](evidencias/dev-01-lista-de-fluxos.jpg)).
2. "+ Novo Workflow" abre o modal "Novo Workflow": Nome (obrigatório), Descrição (até 300 caracteres) e Ícone, com
   Cancelar e Criar ([dev-02](evidencias/dev-02-novo-workflow.jpg)). Nada oferece ajuda para montar.
3. Criar abre o editor com Start ("Quando o fluxo for iniciado manualmente") ligado a End, já **Ativo**, versão v0.0.1
   ([dev-03](evidencias/dev-03-editor-do-fluxo-novo.jpg)).
4. O botão flutuante do Beni fica no canto de baixo, por cima do minimapa. Abre uma janela flutuante sobre o canvas:
   seletor de agente (BENI, BENI BUILDER, REVIEWER), "Como posso ajudar você hoje?", 2 sugestões genéricas ("Sobre o que é
   este workspace?", "Crie uma tarefa urgente para mim"), anexar, modo e modelo ([dev-04](evidencias/dev-04-beni-no-editor.jpg)).
5. O modo alterna entre "Padrão" e "Planejamento" num clique ([dev-05](evidencias/dev-05-modo-planejamento.jpg)).

### Onde trava

- **O Beni não sabe que está num fluxo.** Pedi "Monte este fluxo para mim: quando um item for criado em qualquer
  categoria, enviar um e-mail ao criador". A resposta foi um plano em texto que manda ir a "Configurações → Dados →
  Workflows", a tela onde a pessoa já estava, e trocar para o Beni Builder. Os nomes de nó do plano ("Item criado",
  "Condição") não são os da paleta.
- **O raciocínio aparece em inglês** enquanto o Beni pensa ("Then write the plan in Portuguese..."), com o nome das
  ferramentas internas ([dev-06](evidencias/dev-06-raciocinio-em-ingles.jpg)).
- **Expandir o chat sai do fluxo:** abre a página Assistente de IA › Chat, sem o canvas
  ([dev-07](evidencias/dev-07-expandir-sai-do-fluxo.jpg)).
- **O Beni Builder também não monta:** "não há tool de Spaceflow/workflow, nem para ler nem para escrever"; o fluxo "só
  pode ser editado pela interface". No lugar, oferece criar campos e cargos
  ([dev-08](evidencias/dev-08-builder-sem-ferramenta-de-fluxo.jpg)). O Beni prometeu uma coisa que o Builder não faz.
- **O fluxo nasce ativo**, sem nó nenhum além de Start e End.

### O que já existe e funciona (e fica)

- O chat do Beni, com agente, modo Planejamento, modelo, anexo, histórico e nova conversa.
- O editor: painel do fluxo, abas, paleta "Nós Disponíveis", modal do nó, desfazer, zoom, organizar e minimapa.
- A aba Execuções, com a entrada e a saída de cada nó.

### Achados de passagem (ficam fora desta proposta)

- O botão do Beni cobre o minimapa do editor.
- O Beni Builder afirmou "Módulo Spaceflow: nenhum módulo ativo" num workspace em que o Spaceflow funciona.

## A casca da tela, item por item

Cópia de `nos-de-dados-do-spaceflow/_CascaDoEnspace.vue` (copiada do develop em 2026-12-05), conferida de novo nesta data:

- **Menu lateral:** cabeçalho do workspace com sigla e slug; Buscar com Ctrl K; grupos Membro (Início, Spaceflows,
  Categorias, Tarefas, Agenda, Relatórios, Knowledge), Módulos (Assinaturas), Configurações (Visão Geral, Sistema,
  Estrutura, Gestão de Membros, Interface, E-mails, Integrações, Agentes de IA, Logs) e Ajuda.
- **Barra do topo:** recolher menu, voltar, avançar, recarregar, início, trilha com Ctrl B e estrela, idioma, tema,
  Suporte, notificações e avatar.
- **Lista de Spaceflows:** título "Configurações do Spaceflows", busca "Buscar workflows...", colunas, "+ Novo Workflow",
  tabela e paginação "25 por página".
- **Editor:** painel do fluxo à esquerda (nome, versão, selo Ativo, CONTROLE, IDENTIFICAÇÃO, DETALHES, HISTÓRICO); abas
  Editor, Execuções, Versões, Comentários, Logs; paginador "1/5" e Salvar; canvas com zoom, organizar e o botão de
  adicionar nó; o botão flutuante do Beni.
- **Chat do Beni:** cabeçalho com arrastar, histórico, nova conversa, expandir e fechar; seletor de agente; campo "Digite
  sua pergunta..."; anexar, modo e modelo.

## Preparo

Nenhum. O que o protótipo mostra de workspace (categorias Solicitações de compra, Contratos e Fornecedores, os campos, os
cargos e as caixas de e-mail) é dado inventado no `mocks.ts`.
