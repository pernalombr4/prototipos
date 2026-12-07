/**
 * O dado do protótipo: a categoria Demandas, com o campo Status (lista de
 * seleção que o kanban lê como colunas), as demandas e as tarefas ligadas a
 * cada uma.
 *
 * Estrutura tirada do develop e do código (2026-12-05):
 *  - o campo é o `Field` do SDK; cada opção é `{ label, value, colorScheme }`,
 *    com o valor interno separado do rótulo;
 *  - os 10 status são os da categoria Demandas do workspace produtos;
 *  - Tarefa Rápida: o `Task` do SDK, com `item` (1 item só), `status`
 *    pending, working, blocked ou completed, `priority`, `type` e as marcas
 *    `archived` e `deleted_at`;
 *  - Tarefa Programada: o `c-flow-item-tasks` do fluxo da categoria, com
 *    `work_status` waiting, working, complete ou removed. O SDK 0.21 não tipa
 *    esse modelo; os campos vêm do código do back.
 * Valores inventados: títulos, pessoas e datas são fictícios.
 */
import type { Field, Task } from '@be-enlighten/enspace-sdk-schemas'
import { membros, regrasDoWorkspaceIniciais, type TarefaRapida, tarefasIniciais, valoresDaTarefa } from './mocksPontos'
import { calcular } from './pontuacao'

export type { TarefaRapida }

export const workspace = { name: 'Produto Aurora', reference: 'produto-aurora' }
export const categoria = { name: 'Demandas', reference: 'demandas' }
/** As categorias que a regra de retenção pode escolher. Só Demandas tem itens no protótipo. */
export const CATEGORIAS = [categoria, { name: 'Chamados', reference: 'chamados' }]
export const EU = { nome: 'Helena Prado', iniciais: 'HP' }

export type Cor = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info'

export interface Opcao {
  label: string
  value: string
  colorScheme: Cor
}

export type Familia = 'rapida' | 'programada'
export type StatusRapida = Task['status']
export type StatusProgramada = 'waiting' | 'working' | 'complete' | 'removed'

/** O que libera uma Tarefa Rápida na regra: um status (fora Pendente) ou uma ação (arquivar, mandar para a lixeira). */
export type Liberacao = Exclude<StatusRapida, 'pending'> | 'archived' | 'deleted'
export const LIBERACOES_POR_STATUS: Liberacao[] = ['working', 'blocked', 'completed']
export const LIBERACOES_POR_ACAO: Liberacao[] = ['archived', 'deleted']

/** PROPOSTA: 1 condição = 1 campo de opções e os valores internos aceitos ("é um de"). */
export interface Condicao {
  id: number
  campo: string
  valores: string[]
}

/** PROPOSTA: as condições do grupo valem juntas (e); os grupos da regra são alternativas (ou). */
export interface GrupoDeCondicoes {
  id: number
  condicoes: Condicao[]
}

/**
 * PROPOSTA (não existe no develop): a regra de retenção mora nas Tarefas Rápidas (rodada 3), no nível do
 * workspace, porque a Tarefa Rápida é do workspace e só aponta para o item (`tasks.item` → `c-items`).
 * `categoria` diz de que itens a regra trata, porque os campos das condições são os dessa categoria.
 * Quando a gravação muda um campo das condições e deixa o item atendendo a 1 grupo, as Tarefas Rápidas do
 * item fora de `liberam` seguram a gravação.
 */
export interface RegraDeTarefas {
  id: number
  nome: string
  descricao: string
  ativa: boolean
  /** `reference` da categoria dos itens. */
  categoria: string
  grupos: GrupoDeCondicoes[]
  liberam: Liberacao[]
  criado: string
  criadoPor: string
}

export const REGRAS_INICIAIS: RegraDeTarefas[] = [
  {
    id: 1,
    nome: 'Em produção exige as tarefas concluídas',
    descricao: 'Nota da release, tutorial e homologação antes do deploy.',
    ativa: true,
    categoria: 'demandas',
    grupos: [{ id: 11, condicoes: [{ id: 111, campo: 'status', valores: ['em_producao'] }] }],
    liberam: ['completed', 'archived', 'deleted'],
    criado: '05/12/2026',
    criadoPor: 'Helena Prado',
  },
  {
    id: 2,
    nome: 'Bug só fecha sem tarefa pendente',
    descricao: 'Cancelar ou marcar como não reproduzível com a investigação em dia.',
    ativa: true,
    categoria: 'demandas',
    grupos: [
      { id: 21, condicoes: [{ id: 211, campo: 'tipo', valores: ['bug'] }, { id: 212, campo: 'status', valores: ['cancelado', 'nao_reproduzivel'] }] },
      { id: 22, condicoes: [{ id: 221, campo: 'prioridade', valores: ['critica'] }, { id: 222, campo: 'status', valores: ['cancelado'] }] },
    ],
    liberam: ['blocked', 'completed', 'archived', 'deleted'],
    criado: '05/12/2026',
    criadoPor: 'Helena Prado',
  },
  {
    id: 3,
    nome: 'Chamado só encerra com o retorno ao cliente',
    descricao: 'A resposta ao cliente e a pesquisa de satisfação antes de encerrar.',
    ativa: true,
    categoria: 'chamados',
    grupos: [{ id: 31, condicoes: [{ id: 311, campo: 'status', valores: ['encerrado'] }] }],
    liberam: ['completed', 'archived', 'deleted'],
    criado: '06/12/2026',
    criadoPor: 'Rafael Teles',
  },
]

export interface CampoMock extends Pick<Field, 'refId' | 'name' | 'type'> {
  /** Nome do tipo como a tela do develop mostra. */
  tipoNaTela: string
  options?: Opcao[]
  /** Hoje: `validation` (Validações Básicas). */
  validation?: string[]
  criado: string
}

export const STATUS: Opcao[] = [
  { label: 'A refinar', value: 'a_refinar', colorScheme: 'neutral' },
  { label: 'Na fila', value: 'na_fila', colorScheme: 'info' },
  { label: 'Em progresso', value: 'em_progresso', colorScheme: 'primary' },
  { label: 'Em homologação', value: 'em_homologacao', colorScheme: 'warning' },
  { label: 'Em revisão', value: 'em_revisao', colorScheme: 'warning' },
  { label: 'Aprovada para deploy', value: 'aprovada_para_deploy', colorScheme: 'success' },
  { label: 'Bloqueado', value: 'bloqueado', colorScheme: 'error' },
  { label: 'Cancelado', value: 'cancelado', colorScheme: 'error' },
  { label: 'Em produção', value: 'em_producao', colorScheme: 'success' },
  { label: 'Não reproduzível', value: 'nao_reproduzivel', colorScheme: 'neutral' },
]

/** Os status das 2 famílias, na ordem das colunas do develop. Rótulos no textos.ts. */
export const STATUS_RAPIDA: StatusRapida[] = ['pending', 'working', 'blocked', 'completed']
export const STATUS_PROGRAMADA: StatusProgramada[] = ['waiting', 'working', 'complete', 'removed']
export const COR_RAPIDA: Record<StatusRapida, Cor> = { pending: 'info', working: 'warning', blocked: 'error', completed: 'success' }
export const COR_PROGRAMADA: Record<StatusProgramada, Cor> = { waiting: 'info', working: 'warning', complete: 'success', removed: 'neutral' }

export const CAMPOS_INICIAIS: CampoMock[] = [
  { refId: 'titulo', name: 'Título', type: 'inputText', tipoNaTela: 'Texto Curto', validation: ['required'], criado: '14/03/2026' },
  { refId: 'descricao', name: 'Descrição', type: 'EnTextArea', tipoNaTela: 'Texto Longo', criado: '14/03/2026' },
  { refId: 'status', name: 'Status', type: 'EnlDropdown', tipoNaTela: 'Lista de Seleção Única', options: STATUS, validation: ['required'], criado: '14/03/2026' },
  {
    refId: 'tipo',
    name: 'Tipo',
    type: 'EnlDropdown',
    tipoNaTela: 'Lista de Seleção Única',
    options: [
      { label: 'Bug', value: 'bug', colorScheme: 'error' },
      { label: 'Melhoria', value: 'melhoria', colorScheme: 'info' },
      { label: 'Nova funcionalidade', value: 'nova_funcionalidade', colorScheme: 'primary' },
    ],
    criado: '14/03/2026',
  },
  {
    refId: 'prioridade',
    name: 'Prioridade',
    type: 'radioButton',
    tipoNaTela: 'Botões de Seleção única',
    options: [
      { label: 'Baixa', value: 'baixa', colorScheme: 'neutral' },
      { label: 'Média', value: 'media', colorScheme: 'info' },
      { label: 'Alta', value: 'alta', colorScheme: 'warning' },
      { label: 'Crítica', value: 'critica', colorScheme: 'error' },
    ],
    criado: '14/03/2026',
  },
  { refId: 'responsavel_produto', name: 'Responsável de produto', type: 'EnPerson', tipoNaTela: 'Pessoa', criado: '02/04/2026' },
  { refId: 'previsao_entrega', name: 'Previsão de entrega', type: 'EnlCalendar', tipoNaTela: 'Data (Calendário)', criado: '21/07/2026' },
]

export interface Demanda {
  id: number
  reference: string
  status: string
  title: string
  tipo: string
  prioridade: string
  responsavel: string
  solicitante: string
  created_at: string
  updated_at: string
}

const P = ['Rafael Teles', 'Bianca Moura', 'Otávio Nery', 'Lívia Assunção']

const base: [string, string, string, string][] = [
  ['a_refinar', 'Filtro por responsável no painel de SLA', 'melhoria', 'media'],
  ['a_refinar', 'Atalho de teclado para duplicar item', 'melhoria', 'baixa'],
  ['na_fila', 'Campo de CEP não completa o endereço em formulário público', 'bug', 'alta'],
  ['na_fila', 'Assinatura em lote para contratos de fornecedores', 'nova_funcionalidade', 'alta'],
  ['em_progresso', 'Notificação duplicada ao delegar tarefa', 'bug', 'critica'],
  ['em_progresso', 'Visualização de calendário na tela de itens', 'nova_funcionalidade', 'media'],
  ['em_homologacao', 'Importar planilha com colunas fora de ordem', 'melhoria', 'media'],
  ['em_homologacao', 'Data limite aparece um dia antes no fuso de Lisboa', 'bug', 'alta'],
  ['em_revisao', 'Novo construtor de relatórios com gráficos de barras empilhadas', 'nova_funcionalidade', 'media'],
  ['aprovada_para_deploy', 'Contador de caracteres no Texto Longo', 'melhoria', 'baixa'],
  ['aprovada_para_deploy', 'Erro 500 ao salvar formulário com repetidor vazio', 'bug', 'critica'],
  ['aprovada_para_deploy', 'Ordenar anexos por data de envio', 'melhoria', 'media'],
  ['bloqueado', 'Integração com o ERP do cliente piloto', 'nova_funcionalidade', 'alta'],
  ['cancelado', 'Tema de alto contraste só para o portal externo', 'melhoria', 'baixa'],
  ['em_producao', 'Cópia do link externo da tarefa', 'melhoria', 'media'],
  ['em_producao', 'Campo de moeda com conversão por data', 'nova_funcionalidade', 'alta'],
  ['nao_reproduzivel', 'Tela branca ao abrir item pelo e-mail', 'bug', 'alta'],
]

export const DEMANDAS_INICIAIS: Demanda[] = base.map(([status, title, tipo, prioridade], i) => ({
  id: 4100 + i,
  reference: `DEM-${4100 + i}`,
  status,
  title,
  tipo,
  prioridade,
  responsavel: P[i % P.length]!,
  solicitante: 'pessoa@exemplo.com',
  created_at: `2026-${String(8 + (i % 3)).padStart(2, '0')}-${String(3 + i).padStart(2, '0')}T09:30:00`,
  updated_at: `2026-11-${String(30 - i).padStart(2, '0')}T10:00:00`,
}))

/** Tarefa Programada do fluxo da categoria (`c-flow-item-tasks`). */
export interface TarefaProgramada {
  familia: 'programada'
  id: number
  item: number
  /** Nome da tarefa no fluxo (coluna "Tarefa"). */
  name: string
  work_status: StatusProgramada
  sla: 'atrasado' | 'no_prazo'
  /** Coluna "Tipo": a categoria do item, como no develop. */
  tipo: string
  responsavel: string
}

export type TarefaMock = TarefaRapida | TarefaProgramada

let n = 0
/** Tarefa Rápida de uma demanda, no formato único do protótipo, com os pontos das regras do workspace. */
function rapida(item: number, name: string, status: StatusRapida, responsavel: string, extra: Partial<TarefaRapida> = {}): TarefaRapida {
  n += 1
  const base = {
    familia: 'rapida' as const,
    id: 9100 + n,
    reference: `${(9100 + n).toString(16).toUpperCase()}D4E6A1C3B5F7092E8A4C6E1B3D5F7A9`.slice(0, 32),
    item,
    name,
    description: '',
    status,
    priority: 'normal' as const,
    type: 'generic' as const,
    due_date: null,
    created_at: `2026-11-${String(10 + (n % 18)).padStart(2, '0')}T14:20:00`,
    assigned_to: membros.find(m => m.nome === responsavel)?.id ?? null,
    ...extra,
  }
  const r = calcular(regrasDoWorkspaceIniciais(), valoresDaTarefa(base))
  return { ...base, points: r.total, pontuacao: { origem: 'regras-do-workspace', ...r.memoria } }
}
function programada(item: number, name: string, work_status: StatusProgramada, responsavel: string, sla: TarefaProgramada['sla'] = 'no_prazo'): TarefaProgramada {
  n += 1
  return { familia: 'programada', id: 273500 + n, item, name, work_status, sla, tipo: categoria.reference, responsavel }
}

export const TAREFAS_INICIAIS: TarefaMock[] = [
  /* As tarefas dos chamados, que a pontuação usa (vinham do protótipo de pontuação). */
  ...tarefasIniciais(),
  /* DEM-4109: 2 Rápidas abertas, 1 concluída, 1 na lixeira e 1 Programada aguardando (não conta). É o caso da demanda. */
  rapida(4109, 'Escrever a nota da release', 'pending', 'Bianca Moura'),
  rapida(4109, 'Gravar o tutorial no Tango', 'working', 'Lívia Assunção', { priority: 'high' }),
  rapida(4109, 'Revisar o texto da tela', 'completed', 'Rafael Teles'),
  rapida(4109, 'Traduzir o aviso para o espanhol', 'pending', 'Bianca Moura', { deleted: true }),
  programada(4109, 'Homologar em develop', 'waiting', 'Otávio Nery', 'atrasado'),
  /* DEM-4110: tudo concluído; move direto. */
  rapida(4110, 'Conferir a correção em develop', 'completed', 'Otávio Nery'),
  programada(4110, 'Homologar em develop', 'complete', 'Otávio Nery'),
  /* DEM-4111: 1 aberta só, do tipo aprovação (conclui na tela da tarefa). */
  rapida(4111, 'Aprovar o texto do e-mail de aviso', 'pending', 'Rafael Teles', { type: 'approval' }),
  /* DEM-4106: tarefa bloqueada. Segura Em produção; não segura a regra dos bugs, que libera Bloqueada. */
  rapida(4106, 'Testar com a planilha do cliente', 'blocked', 'Otávio Nery'),
  /* DEM-4107 não tem tarefa: move direto em qualquer regra. */
  /* Em produção: concluídas, e 1 arquivada aberta, que não conta. */
  rapida(4114, 'Atualizar a documentação', 'completed', 'Bianca Moura'),
  rapida(4114, 'Avisar o cliente piloto', 'pending', 'Lívia Assunção', { archived: true }),
  rapida(4115, 'Escrever a nota da release', 'completed', 'Bianca Moura'),
  /* Já em produção com tarefa pendente: é o caso das 28 tarefas concluídas à mão. Conta no aviso de impacto. */
  rapida(4115, 'Avisar os clientes da mudança', 'pending', 'Lívia Assunção'),
  programada(4115, 'Homologar em develop', 'removed', 'Otávio Nery'),
  /* Outras etapas, para a aba Tarefas não ficar vazia. */
  rapida(4104, 'Reproduzir com 2 delegações', 'working', 'Rafael Teles', { priority: 'high' }),
  rapida(4105, 'Desenhar a visão de calendário', 'pending', 'Lívia Assunção'),
  /* DEM-4107 e DEM-4102 (bugs): cancelar com tarefa pendente cai na regra dos bugs. */
  rapida(4102, 'Reproduzir no formulário público', 'pending', 'Otávio Nery'),
]

/** Os campos de opções de Chamados, para a regra de retenção dessa categoria. Valores inventados. */
export const CAMPOS_CHAMADOS: CampoMock[] = [
  {
    refId: 'status',
    name: 'Status',
    type: 'EnlDropdown',
    tipoNaTela: 'Lista de Seleção Única',
    options: [
      { label: 'Novo', value: 'novo', colorScheme: 'info' },
      { label: 'Em atendimento', value: 'em_atendimento', colorScheme: 'primary' },
      { label: 'Aguardando cliente', value: 'aguardando_cliente', colorScheme: 'warning' },
      { label: 'Encerrado', value: 'encerrado', colorScheme: 'success' },
    ],
    criado: '10/02/2026',
  },
  {
    refId: 'severidade',
    name: 'Severidade',
    type: 'EnlDropdown',
    tipoNaTela: 'Lista de Seleção Única',
    options: [
      { label: 'Baixa', value: 'baixa', colorScheme: 'neutral' },
      { label: 'Média', value: 'media', colorScheme: 'info' },
      { label: 'Alta', value: 'alta', colorScheme: 'error' },
    ],
    criado: '10/02/2026',
  },
]
