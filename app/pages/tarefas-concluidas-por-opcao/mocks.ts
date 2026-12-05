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

export const workspace = { name: 'Produto Aurora', reference: 'produto-aurora' }
export const categoria = { name: 'Demandas', reference: 'demandas' }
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

/**
 * PROPOSTA (não existe no develop): a regra mora no campo de opções.
 * Grava os VALORES internos das opções que exigem as tarefas concluídas,
 * as famílias de tarefa que contam e os status que liberam o item.
 */
export interface RegraDeTarefas {
  valores: string[]
  familias: Familia[]
  liberam: { rapida: StatusRapida[], programada: StatusProgramada[] }
}

export interface CampoMock extends Pick<Field, 'refId' | 'name' | 'type'> {
  /** Nome do tipo como a tela do develop mostra. */
  tipoNaTela: string
  options?: Opcao[]
  /** Hoje: `validation` (Validações Básicas). */
  validation?: string[]
  /** PROPOSTA: ver `RegraDeTarefas`. Só em campo de opções. */
  tarefas?: RegraDeTarefas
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

export const REGRA_INICIAL: RegraDeTarefas = {
  valores: ['em_producao'],
  familias: ['rapida', 'programada'],
  liberam: { rapida: ['completed'], programada: ['complete', 'removed'] },
}

export const CAMPOS_INICIAIS: CampoMock[] = [
  { refId: 'titulo', name: 'Título', type: 'inputText', tipoNaTela: 'Texto Curto', validation: ['required'], criado: '14/03/2026' },
  { refId: 'descricao', name: 'Descrição', type: 'EnTextArea', tipoNaTela: 'Texto Longo', criado: '14/03/2026' },
  { refId: 'status', name: 'Status', type: 'EnlDropdown', tipoNaTela: 'Lista de Seleção Única', options: STATUS, validation: ['required'], tarefas: REGRA_INICIAL, criado: '14/03/2026' },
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

/** Tarefa Rápida, no formato do `Task` do SDK (só os campos que a tela usa). */
export interface TarefaRapida extends Pick<Task, 'id' | 'name' | 'status' | 'priority' | 'type'> {
  familia: 'rapida'
  /** `item`: o id do item ligado. */
  item: number
  responsavel: string
  created_at: string
  archived?: boolean
}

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
function rapida(item: number, name: string, status: StatusRapida, responsavel: string, extra: Partial<TarefaRapida> = {}): TarefaRapida {
  n += 1
  return { familia: 'rapida', id: 9100 + n, item, name, status, priority: 'normal', type: 'generic', responsavel, created_at: `2026-11-${String(10 + (n % 18)).padStart(2, '0')}T14:20:00`, ...extra }
}
function programada(item: number, name: string, work_status: StatusProgramada, responsavel: string, sla: TarefaProgramada['sla'] = 'no_prazo'): TarefaProgramada {
  n += 1
  return { familia: 'programada', id: 273500 + n, item, name, work_status, sla, tipo: categoria.reference, responsavel }
}

export const TAREFAS_INICIAIS: TarefaMock[] = [
  /* DEM-4109: 2 abertas, 1 concluída e 1 programada aguardando. É o caso da demanda. */
  rapida(4109, 'Escrever a nota da release', 'pending', 'Bianca Moura'),
  rapida(4109, 'Gravar o tutorial no Tango', 'working', 'Lívia Assunção', { priority: 'high' }),
  rapida(4109, 'Revisar o texto da tela', 'completed', 'Rafael Teles'),
  programada(4109, 'Homologar em develop', 'waiting', 'Otávio Nery', 'atrasado'),
  /* DEM-4110: tudo concluído; move direto. */
  rapida(4110, 'Conferir a correção em develop', 'completed', 'Otávio Nery'),
  programada(4110, 'Homologar em develop', 'complete', 'Otávio Nery'),
  /* DEM-4111: 1 aberta só, do tipo aprovação (conclui na tela da tarefa). */
  rapida(4111, 'Aprovar o texto do e-mail de aviso', 'pending', 'Rafael Teles', { type: 'approval' }),
  /* DEM-4106: tarefa bloqueada (conta como aberta na regra inicial). */
  rapida(4106, 'Testar com a planilha do cliente', 'blocked', 'Otávio Nery'),
  /* DEM-4107 não tem tarefa: move direto. */
  /* Em produção: concluídas, e 1 arquivada aberta, que não conta. */
  rapida(4114, 'Atualizar a documentação', 'completed', 'Bianca Moura'),
  rapida(4114, 'Avisar o cliente piloto', 'pending', 'Lívia Assunção', { archived: true }),
  rapida(4115, 'Escrever a nota da release', 'completed', 'Bianca Moura'),
  programada(4115, 'Homologar em develop', 'removed', 'Otávio Nery'),
  /* Outras etapas, para a aba Tarefas não ficar vazia. */
  rapida(4104, 'Reproduzir com 2 delegações', 'working', 'Rafael Teles', { priority: 'high' }),
  rapida(4105, 'Desenhar a visão de calendário', 'pending', 'Lívia Assunção'),
]
