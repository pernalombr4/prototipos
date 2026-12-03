# Campo obrigatório por opção: briefing

## 1. A demanda como veio

Pedido da redatora, 2026-12-03:

> "o modelo do zendesk, no campo, faz sentido pra nós. o do zoho de pedir um status ESPECÍFICO encaixa mais ainda. o do monday também! mas saiba que o quadro, pra nós, é basicamente a leitura de um campo de opçoes organizado como quadro. [...] mas o lugar, pra nós, é no campo, pelo que to vendo. especificamente no campo. obrigatório condicional nao existe no codigo, ok? o que existe é condicional em si. é a visibilidade condicional do campo, que pode ser obrigatória ou nao. mas isso só é computado se o campo aparece em tela, a principio. [...] pode fazer a proposta de salvar no campo do modo correto. e aí pode chamar um subagente pra prototipar essa configuraçao com /prototipo [...] e com base nisso o card será criado."

Antes disso, sobre a experiência de quem arrasta:

> "eu concordo com a sua soluçao, mas o COMO CONFIGURAR isso é o mistério."

**O problema:** no workspace `produtos`, categoria Demandas, quem arrasta o cartão para Cancelado ou Bloqueado não vê
que um fluxo criou uma tarefa para outra pessoa escrever o motivo. A experiência aprovada: ao soltar o cartão numa
coluna que exige dado, abre uma janela curta só com os campos que faltam; Cancelar ou Esc devolvem o cartão; o "Mover
para" do menu abre a mesma janela; a tarefa em segundo plano fica só para mudança sem tela. O objeto deste protótipo
é **onde e como o admin configura quais campos cada opção exige**.

## 2. Tela e jornada do develop

- **Configurar:** Configurações › Estrutura › Categorias › <categoria> › Campos › gaveta "Campo", aba Regras e
  Condições (`/workspaces/<ws>/settings/data/types/<categoria>/fields`).
- **Usar:** Categorias › <categoria>, visualização kanban (`/workspaces/<ws>/types/<categoria>?view=<id>`).

## 3. O que seria sucesso

O admin abre o campo "Motivo do cancelamento", marca que ele é obrigatório quando o Status vai para Cancelado, lê a
frase de conferência e sai sabendo que quem arrastar uma demanda para Cancelado vai ter de escrever o motivo.

## O que a pesquisa de UX já dizia

Procurei no `enspace-ux-research` (`temas/README.md`, temas `categorias` e `plataforma`, e o `UX_REPORT.md` por
"obrigat", "kanban", "arrast", "condicion", "visibilidade"). Não havia fricção registrada sobre campo obrigatório por
status nem sobre o arrasto no kanban de itens. A única citação de "obrigatório" é a S3-F4 (campo obrigatório "Modelo
de e-mail" sem opções), de outro assunto.

## Fase 2: o develop hoje (2026-12-03)

Workspace de exploração, só leitura: a regra desta tarefa é não gravar nada no ENSPACE. Toda gaveta e janela abertas
foram fechadas sem salvar. Nenhum preparo por API.

### Telas visitadas

| Tela | URL (sem host) | Print |
|---|---|---|
| Campos de uma categoria | `/workspaces/teste-ux/settings/data/types/leve/fields` | `develop-01-campos-da-categoria.jpg` |
| Gaveta do campo, Definição | `/workspaces/teste-ux/settings/data/types/orcamento_teste_valor_virtual/fields` (Editar em "Preco") | `develop-02-campo-definicao.jpg` |
| Gaveta do campo, Regras e Condições | mesma | `develop-03-regras-e-condicoes.jpg` |
| Validações Básicas aberta | mesma | `develop-04-validacoes-basicas-obrigatorio.jpg` |
| Janela de uma condicional (Adicionar em Ou Condicionais) | mesma | `develop-05-condicional-valor-alvo-digitado.jpg` |
| Criar campo, tipo Lista de Seleção Única | `/.../orcamento_teste_valor_virtual/fields` (Criar) | `develop-06-lista-de-selecao-configuracao.jpg` |
| Lista Personalizada com opções | `/.../leve/fields` (Editar em "Lista de Selecao Multipla") | `develop-07-lista-personalizada-opcoes.jpg` |
| Janela de uma opção (Adicionar) | `/.../orcamento_teste_valor_virtual/fields` | `develop-08-opcao-rotulo-e-valor.jpg` |
| Lista de itens | `/workspaces/teste-ux/types/leve?view=default` | `develop-09-lista-de-itens.jpg` |
| Nova Visualização, tipo Kanban | mesma (+ Visualizar, Kanban) | `develop-10-kanban-configuracao.jpg` |
| Status da categoria | `/workspaces/teste-ux/settings/data/types/leve/status` | `develop-11-status-da-categoria.jpg` |

### O fluxo real, em passos (para tornar um motivo obrigatório em Cancelado, hoje)

1. Configurações › Estrutura › Categorias › Demandas › Campos.
2. Na linha do campo, o menu da coluna Ações › Editar: abre a gaveta "Campo - <nome>".
3. Aba **Regras e Condições**.
4. Em **Validações Básicas** (lista de marcação múltipla), marcar **Obrigatório**. A mesma lista tem Somente E-mail,
   Somente Link, Somente Letras, Somente Números e outras.
5. Em **Condicionais › Ou Condicionais › Adicionar**: na janela, escolher o **Campo Referência** (Status), o
   **Operador** (Igual) e **digitar** o **Valor Alvo** (`cancelado`, o valor interno da opção, não o rótulo).
6. Salvar a janela e Salvar a gaveta.
7. Resultado: o campo só aparece quando o Status é Cancelado e, aparecendo, é obrigatório. No kanban, o arrasto não
   abre formulário, então nada é cobrado (código, nota abaixo).

### O que já existe e funciona

- A gaveta do campo, com 6 abas: Definição, Visual, Interface e Formatação (só em alguns tipos), Regras e Condições,
  Eventos de Campo, Ajuda.
- Regras e Condições: Validações Básicas, Valor Inicial, Preservar Dados e Condicionais (Ou e E).
- A condição usa campo, operador (Igual, Não é igual, Maior, Menor, Maior ou igual, menor ou igual, Contém e outros) e
  valor.
- Campo de opções: Configuração de Opções (Caixa de Busca, Editável, Origem da Lista) e Lista Personalizada, com
  Exportar, Importar, as opções numeradas ("01 Em análise") com engrenagem e Adicionar.
- A opção tem **Rótulo** e **Valor** separados, Color Scheme (Primária, Sucesso, Aviso, Erro, Info), Icon e Descrição.
- Kanban: a Nova Visualização tipo Kanban pede **Agrupar por** (um campo), **Ordenar cartões** e o construtor do
  cartão. Nada por coluna.

### Onde trava (achados)

1. **"Obrigatório" é um item de Validações Básicas** (`develop-04`), ao lado de "Somente E-mail". Não há como dizer
   "obrigatório só em Cancelado" sem amarrar à visibilidade.
2. **O Valor Alvo da condicional é digitado** (`develop-05`). Para Status, o admin precisa saber e digitar o valor
   interno (`cancelado`); um erro de digitação cria uma condição que nunca vale, sem aviso.
3. **O admin digita o Valor da opção** (`develop-08`), separado do rótulo. Se a tela deixa editar o Valor de uma
   opção já salva, a regra que guarda o valor quebra. Não conferido na tela (a sessão não grava); fica para o dev.
4. **"Status" tem 2 sentidos** (`develop-11`): a categoria tem uma tela "Status" (Nome e Descrição; modelo
   `c-stage-status`, o status de etapa dos fluxos), separada do campo de opções "Status" que o kanban lê. A regra
   nova se refere ao campo de opções. Lido no código: `enlighten-api@develop 435e0a686`,
   `docs/pt-BR/migration-structure-rewrite.md:217`.
5. **A categoria não tem nome no singular.** A frase pedida ("Quem mover uma demanda...") precisa de "demanda"; o
   protótipo usa "um item de Demandas" (`DECISOES.md`).

### O kanban

O workspace de exploração não tem visualização kanban de itens nem campo de opções numa categoria com kanban; montar
uma seria gravar no develop. **Sem evidência visual do quadro ao vivo: a sessão não grava no ENSPACE.** O quadro do
protótipo é o `EnKanbanBoard` do SDK 0.21, com o menu do cartão do SDK. O que o código diz (nota
`pesquisa-de-mercado\runs\2026-12-03-configuracao-do-campo-exigido-por-etapa\evidencias\notas\enspace-codigo.md`):

- as colunas são as opções do campo de agrupamento (`{ label, value, colorScheme }`);
- a visualização não guarda nada por coluna; ordem e colunas ocultas ficam no navegador;
- o arrasto confere só a permissão de editar e grava o campo de agrupamento; "Mover para" usa a mesma função;
- o servidor, na atualização parcial, confere só os campos que vieram na gravação;
- o kanban de tarefas já abre uma confirmação no meio do arrasto e desfaz se a pessoa recusa.

## A casca da tela, item por item

Copiada do develop em 2026-12-03 (`develop-01`, `develop-09`), em `_CascaDoEnspace.vue`.

- **Menu lateral:** workspace com nome e referência; Buscar... (Ctrl K); **Membro:** Início, Spaceflows, Categorias
  (abre), Tarefas (abre), Agenda, Relatórios, Knowledge; **Módulos:** Assinaturas; **Configurações:** Visão Geral,
  Sistema, Estrutura (abre: Categorias, Listas, Spaceflow), Gestão de Membros, Interface, E-mails, Integrações,
  Agentes de IA, Logs; **Ajuda:** Releases, Documentação.
- **Barra do topo:** voltar, avançar, recarregar, início, a trilha (workspace › Configurações › Dados › Categorias ›
  <categoria> › Campos), Ctrl B, estrela; à direita a bandeira do idioma, o tema, Suporte, o sino com 99+ e o avatar.
- **Campos:** voltar e o nome da categoria; o cartão "Campos" com "Criar +", exportar e configurar; busca e filtro;
  recarregar e "ID ↓"; a tabela com Ações, Nome do campo, Referência técnica, Rótulo Visível, Criado em, Ícone,
  Esquema de... (cabeçalho cortado na tela; o valor é "Primária"), Tipo de Campo, Ou Condicionais, E Condicionais,
  Espaço Reservado, Ordenação, Ajuda, Instrução; o rodapé "Mostrando 1 até N de N Campos".
- **Gaveta "Campo - <nome>":** as 6 abas; na Definição, Nome do campo, Referência técnica (com o aviso), Rótulo
  Visível, Tipo de Campo, Configurações Específicas ou Configuração de Opções, Salvar verde de largura inteira e
  Pré-visualização do campo.
- **Lista de itens:** visualizações em abas com "+ Visualizar"; Pesquisar registros, Criado em, Todo o período,
  exportar, colunas, filtros, configurar e "+ Novo registro".

**Achados da casca, deixados como estão:** o cabeçalho "Esquema de..." cortado; "menor ou igual" com minúscula na
lista de operadores; o placeholder "any_value" no Campo Referência da condicional.
