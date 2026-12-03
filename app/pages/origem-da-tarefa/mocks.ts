/**
 * Dado do protótipo Origem da tarefa.
 *
 * Estrutura: o schema real do @be-enlighten/enspace-sdk-schemas (Task, Workflow,
 * WorkflowExecution e NodeExecution), conferido no develop em 03/12/2026 com um
 * fluxo de teste de 1 nó Tarefa. Valores: todos inventados.
 *
 * A cadeia que já existe no banco:
 *   tarefa.node_execution  ->  nó executado (NodeExecution)
 *   nó.workflow_execution  ->  execução (WorkflowExecution)
 *   execução.workflow      ->  fluxo (Workflow), e execução.item -> item de origem
 *
 * O que a cadeia NÃO traz, e por isso mora em mapa separado aqui:
 *  - o gatilho legível ("Item criado em Chamados", "Manual por Mikaela"): o fluxo
 *    guarda só `trigger_ref`;
 *  - quem pode abrir o fluxo: depende do cargo de quem vê;
 *  - o nome do fluxo depois de apagado: a proposta grava o nome na tarefa na hora
 *    da criação (ver `instantaneo`), para a origem sobreviver ao fluxo.
 */
import type { NodeExecution, Task, Workflow, WorkflowExecution } from '@be-enlighten/enspace-sdk-schemas'

/** "Hoje" do protótipo: o dia em que o develop foi visitado. */
export const hoje = new Date('2026-12-03T15:00:00.000Z')

function d(iso: string) {
  return new Date(iso)
}

/* ------------------------------- pessoas ------------------------------- */
export interface Pessoa {
  id: number
  fullname: string
  iniciais: string
}

export const pessoas: Record<number, Pessoa> = {
  4057: { id: 4057, fullname: 'Mikaela Jardim', iniciais: 'MJ' },
  4061: { id: 4061, fullname: 'Rafael Quintanilha', iniciais: 'RQ' },
  4072: { id: 4072, fullname: 'Bruna Sato', iniciais: 'BS' },
  4088: { id: 4088, fullname: 'Ivo Vasconcelos Nogueira', iniciais: 'IV' },
  4095: { id: 4095, fullname: 'Dora Linhares', iniciais: 'DL' },
}

/* -------------------------------- fluxos -------------------------------- */
export type Fluxo = Pick<Workflow, 'id' | 'name' | 'reference' | 'icon' | 'status' | 'version' | 'deleted_at'>

export const fluxos: Record<number, Fluxo> = {
  2014: { id: 2014, name: 'Retorno ao cliente', reference: 'wf-ret', icon: 'i-lucide-phone-outgoing', status: 'active', version: '0.1.0', deleted_at: null },
  2021: { id: 2021, name: 'Triagem de chamados', reference: 'wf-tri', icon: 'i-lucide-inbox', status: 'active', version: '1.4.0', deleted_at: null },
  2033: { id: 2033, name: 'Aprovação de compras acima de R$ 5.000', reference: 'wf-cmp', icon: 'i-lucide-receipt', status: 'active', version: '2.0.1', deleted_at: null },
  2040: { id: 2040, name: 'Onboarding de novo colaborador com checklist de acessos, equipamentos e treinamentos obrigatórios', reference: 'wf-onb', icon: 'i-lucide-user-plus', status: 'active', version: '3.2.0', deleted_at: null },
  // Apagado depois de criar a tarefa: a tarefa continua dizendo o nome dele.
  1987: { id: 1987, name: 'Cobrança de contrato vencido', reference: 'wf-cob', icon: 'i-lucide-banknote', status: 'deleted', version: '1.0.0', deleted_at: d('2026-11-20T10:00:00.000Z') },
}

/* ------------------------------ execuções ------------------------------ */
export type Execucao = Pick<WorkflowExecution, 'id' | 'reference' | 'workflow' | 'version' | 'status' | 'created_at' | 'stopped_at' | 'item'>

export const execucoes: Record<number, Execucao> = {
  30546: { id: 30546, reference: 'MKHmJOPChceuAxzBKK', workflow: 2014, version: '0.1.0', status: 'working', created_at: d('2026-12-03T14:55:00.000Z'), stopped_at: null, item: null },
  30380: { id: 30380, reference: 'Qa81LxPeT0vNcRw2Zd', workflow: 2014, version: '0.1.0', status: 'error', created_at: d('2026-12-01T12:10:00.000Z'), stopped_at: d('2026-12-02T17:42:00.000Z'), item: null },
  30512: { id: 30512, reference: 'Tr4KxW9mPq2sVbHn7c', workflow: 2021, version: '1.4.0', status: 'working', created_at: d('2026-12-03T12:20:00.000Z'), stopped_at: null, item: 88412 },
  30498: { id: 30498, reference: 'Cp0ZsY3nLk8fGhJw1q', workflow: 2033, version: '2.0.1', status: 'working', created_at: d('2026-12-02T19:05:00.000Z'), stopped_at: null, item: 88390 },
  30401: { id: 30401, reference: 'On7BvC2xMz5aSdFg9h', workflow: 2040, version: '3.2.0', status: 'working', created_at: d('2026-11-28T11:30:00.000Z'), stopped_at: null, item: 88201 },
  29870: { id: 29870, reference: 'Cb3NmQ6wEr1tYuIo4p', workflow: 1987, version: '1.0.0', status: 'working', created_at: d('2026-11-14T09:00:00.000Z'), stopped_at: null, item: 87990 },
  // 28110 saiu do histórico de execuções: a tarefa guarda o número e a data.
}

/**
 * Execução que a tarefa aponta, mas que não existe mais na lista de execuções.
 * O texto da tela usa a data e a referência gravadas na tarefa.
 */
export const execucoesForaDoHistorico: Record<number, Pick<Execucao, 'id' | 'reference' | 'workflow' | 'created_at'>> = {
  28110: { id: 28110, reference: 'Hx2PoL7kJu9yTr5eWq', workflow: 2021, created_at: d('2026-08-12T13:40:00.000Z') },
}

/* -------------------------------- gatilho -------------------------------- */
export interface Gatilho {
  tipo: 'manual' | 'item-criado' | 'item-movido' | 'agendado'
  /** Quem clicou em Executar, no gatilho manual. */
  pessoa?: number
  /** Categoria do item, nos gatilhos de item. */
  categoria?: string
  /** Etapa, no gatilho de item movido. */
  etapa?: string
}

export const gatilhoDaExecucao: Record<number, Gatilho> = {
  30546: { tipo: 'manual', pessoa: 4057 },
  30380: { tipo: 'manual', pessoa: 4061 },
  30512: { tipo: 'item-criado', categoria: 'Chamados' },
  30498: { tipo: 'item-movido', categoria: 'Pedidos de compra', etapa: 'Aguardando aprovação' },
  30401: { tipo: 'item-criado', categoria: 'Colaboradores' },
  29870: { tipo: 'agendado' },
  28110: { tipo: 'item-criado', categoria: 'Chamados' },
}

/* --------------------------- itens de origem --------------------------- */
export interface ItemDeOrigem {
  id: number
  reference: string
  /** Rótulo que a tela mostra: código e título do item. */
  titulo: string
  categoria: string
}

export const itens: Record<number, ItemDeOrigem> = {
  88412: { id: 88412, reference: 'CH-1042', titulo: 'Cliente sem acesso ao portal', categoria: 'Chamados' },
  88390: { id: 88390, reference: 'PC-0091', titulo: '12 notebooks para o time de suporte', categoria: 'Pedidos de compra' },
  88201: { id: 88201, reference: 'COL-0318', titulo: 'Ana Paiva', categoria: 'Colaboradores' },
  87990: { id: 87990, reference: 'CT-2231', titulo: 'Contrato Atlas Engenharia', categoria: 'Contratos' },
  86120: { id: 86120, reference: 'CH-0877', titulo: 'Boleto com valor errado', categoria: 'Chamados' },
}

/* --------------------------- nós executados --------------------------- */
export type NoExecutado = Pick<NodeExecution, 'id' | 'reference' | 'status' | 'workflow_execution'> & {
  /** `node.data.label`: o nome que a pessoa deu ao nó no editor. */
  etapa: string
  tipo: 'task' | 'approval' | 'form'
}

export const nosExecutados: Record<number, NoExecutado> = {
  170181: { id: 170181, reference: 'wf-ne-LVLxzd0D4fjklJaA', status: 'working', workflow_execution: 30546, etapa: 'Ligar para o cliente', tipo: 'task' },
  170102: { id: 170102, reference: 'wf-ne-Pq7Rt2Yx', status: 'completed', workflow_execution: 30380, etapa: 'Pedir avaliação do atendimento', tipo: 'task' },
  170160: { id: 170160, reference: 'wf-ne-Mn3Bv8Cx', status: 'working', workflow_execution: 30512, etapa: 'Classificar urgência', tipo: 'task' },
  170150: { id: 170150, reference: 'wf-ne-Gh6Jk1Lz', status: 'working', workflow_execution: 30498, etapa: 'Aprovação do Financeiro', tipo: 'approval' },
  170044: { id: 170044, reference: 'wf-ne-Df9Sa4Qw', status: 'working', workflow_execution: 30401, etapa: 'Liberar acessos', tipo: 'task' },
  170045: { id: 170045, reference: 'wf-ne-Er2Ty5Ui', status: 'working', workflow_execution: 30401, etapa: 'Dados bancários do colaborador', tipo: 'form' },
  169611: { id: 169611, reference: 'wf-ne-Zx8Cv3Bn', status: 'working', workflow_execution: 29870, etapa: 'Cobrar o cliente', tipo: 'task' },
  160233: { id: 160233, reference: 'wf-ne-Wq1As6Dz', status: 'completed', workflow_execution: 28110, etapa: 'Conferir a triagem', tipo: 'task' },
}

/* -------------------- o que a proposta grava na tarefa -------------------- */
/**
 * Instantâneo gravado na criação da tarefa (proposta). Com ele a origem
 * sobrevive ao fluxo apagado e à execução que saiu do histórico.
 * No back, isto pode morar em `meta` da tarefa ou ser resolvido na leitura:
 * decisão em aberto no DECISOES.md.
 */
export interface Instantaneo {
  fluxoId: number
  fluxoNome: string
  execucaoId: number
  execucaoReferencia: string
  execucaoInicio: Date
  etapa: string
}

/* -------------------------------- tarefas -------------------------------- */
function tarefa(parcial: Partial<Task> & Pick<Task, 'id' | 'reference' | 'name' | 'status'>): Task {
  return {
    created_at: d('2026-12-01T11:00:00.000Z'),
    updated_at: d('2026-12-01T11:00:00.000Z'),
    deleted_at: null,
    description: null,
    workspace: 'atendimento',
    type: 'generic',
    priority: 'normal',
    due_date: null,
    points: 0,
    meta: {},
    creator: 4057,
    assigned_to: 4057,
    completed_by: null,
    completed_at: null,
    node_execution: null,
    item: null,
    notification_task: false,
    archived: false,
    collaborators: null,
    external_task: null,
    permissions: null,
    tag_ids: [],
    ...parcial,
    // Atualizado em: a conclusão, se houver; senão, a criação. Nunca antes da criação.
    ...(parcial.updated_at ? {} : { updated_at: parcial.completed_at ?? parcial.created_at ?? d('2026-12-01T11:00:00.000Z') }),
  } as Task
}

export const tarefas: Task[] = [
  /* -------------------------- criadas por fluxo -------------------------- */
  // A do develop: o fluxo de teste com 1 nó Tarefa, disparado à mão.
  tarefa({
    id: 16422,
    reference: 'bVeHZk3ivQPKBnkddCrRNZGzdbiNKCbg',
    name: 'Entrar em contato com o cliente',
    description: '<p>Ligue para o cliente e registre o retorno.</p>',
    status: 'pending',
    due_date: d('2026-12-03T14:55:27.000Z'),
    created_at: d('2026-12-03T14:55:02.000Z'),
    creator: 4057,
    assigned_to: 4057,
    node_execution: 170181,
  }),
  tarefa({
    id: 16430,
    reference: 'Kc8vTq1ZpXr6WnBm2LsYd4Hf7Gj0AeUo',
    name: 'Classificar o chamado por urgência',
    description: '<p>Leia o chamado e marque a urgência antes de passar para o atendimento.</p>',
    status: 'pending',
    priority: 'high',
    due_date: d('2026-12-04T12:20:00.000Z'),
    created_at: d('2026-12-03T12:20:03.000Z'),
    creator: 4088,
    assigned_to: 4057,
    node_execution: 170160,
    item: 88412,
  }),
  tarefa({
    id: 16418,
    reference: 'Ap3QwErTy7UiOp1AsDfGh5JkLz9XcVbN',
    name: 'Aprovar a compra de 12 notebooks',
    type: 'approval',
    status: 'pending',
    priority: 'urgent',
    due_date: d('2026-12-05T19:00:00.000Z'),
    created_at: d('2026-12-02T19:05:04.000Z'),
    creator: 4072,
    assigned_to: 4057,
    node_execution: 170150,
    item: 88390,
  }),
  tarefa({
    id: 16380,
    reference: 'Lb5NmQ2wEr8tYuIo3PaSd6FgHj1KlZxC',
    name: 'Liberar acessos de Ana Paiva',
    status: 'working',
    due_date: d('2026-12-04T21:00:00.000Z'),
    created_at: d('2026-11-28T11:30:05.000Z'),
    creator: 4095,
    assigned_to: 4057,
    node_execution: 170044,
    item: 88201,
  }),
  tarefa({
    id: 16381,
    reference: 'Fm9BvC4xMz2aSdFg7hJkL0qWeRtYuIoP',
    name: 'Preencher os dados bancários do colaborador',
    type: 'form',
    status: 'blocked',
    created_at: d('2026-11-28T11:30:06.000Z'),
    creator: 4095,
    assigned_to: 4061,
    node_execution: 170045,
    item: 88201,
  }),
  tarefa({
    id: 16201,
    reference: 'Cc1VbN6mQw3ErTy8UiOp2AsDfGh5JkLz',
    name: 'Cobrar o contrato vencido em novembro',
    status: 'pending',
    priority: 'high',
    due_date: d('2026-11-21T12:00:00.000Z'),
    created_at: d('2026-11-14T09:00:04.000Z'),
    creator: 4057,
    assigned_to: 4057,
    node_execution: 169611,
    item: 87990,
  }),
  tarefa({
    id: 16399,
    reference: 'Sv7XcV2bNm5QwEr9TyUi1OpAs4DfGh8J',
    name: 'Pedir ao cliente a avaliação do atendimento',
    status: 'completed',
    created_at: d('2026-12-01T12:10:03.000Z'),
    completed_at: d('2026-12-02T17:40:00.000Z'),
    completed_by: 4057,
    creator: 4061,
    assigned_to: 4057,
    node_execution: 170102,
  }),
  tarefa({
    id: 15002,
    reference: 'Ol4KjH8gF2dSa6QwE0rTyU3iOp7LzXcV',
    name: 'Conferir a triagem do chamado de boleto',
    status: 'completed',
    created_at: d('2026-08-12T13:40:05.000Z'),
    completed_at: d('2026-08-12T16:02:00.000Z'),
    completed_by: 4057,
    creator: 4088,
    assigned_to: 4057,
    node_execution: 160233,
    item: 86120,
  }),

  /* ---------------------------- criadas à mão ---------------------------- */
  tarefa({
    id: 16425,
    reference: 'Mn2BvC7xZa4SdF9gHj1KlQw6ErTy3UiO',
    name: 'Atualizar a planilha de metas do trimestre',
    status: 'pending',
    due_date: d('2026-12-10T21:00:00.000Z'),
    created_at: d('2026-12-02T13:15:00.000Z'),
    creator: 4072,
    assigned_to: 4057,
  }),
  tarefa({
    id: 16410,
    reference: 'Rt6YuI1oPa8SdF3gHj5KlZ0xCv7BnM2q',
    name: 'Revisar o contrato do fornecedor de limpeza',
    status: 'working',
    priority: 'low',
    created_at: d('2026-12-01T18:00:00.000Z'),
    creator: 4057,
    assigned_to: 4057,
  }),
  tarefa({
    id: 16402,
    reference: 'Wq9EsR2dTf5GyH8uJi1KoL4pAz7XsC0v',
    name: 'Marcar a reunião de alinhamento com o time de suporte',
    status: 'pending',
    created_at: d('2026-12-01T15:30:00.000Z'),
    creator: 4061,
    assigned_to: 4057,
  }),
  tarefa({
    id: 16350,
    reference: 'Pz3XoC6iV9uB2yN5tM8rL1eK4wJ7qH0g',
    name: 'Organizar a pasta de documentos do cliente Atlas',
    status: 'completed',
    created_at: d('2026-11-25T12:00:00.000Z'),
    completed_at: d('2026-11-27T19:00:00.000Z'),
    completed_by: 4057,
    creator: 4057,
    assigned_to: 4057,
  }),
]

/* ----------------------- quem pode abrir o quê ----------------------- */
/**
 * Perfis de quem vê a tarefa. Hoje a lista e a página do fluxo abrem para
 * qualquer membro do workspace; o menu Spaceflows depende do cargo. A regra de
 * "pode abrir" é decisão em aberto: aqui ela é por fluxo, para mostrar os 2 casos.
 */
export type Perfil = 'admin' | 'membro'

export const fluxosQueOPerfilAbre: Record<Perfil, number[] | 'todos'> = {
  admin: 'todos',
  // O membro do Suporte abre os fluxos do Suporte e não abre o de compras
  // (restrito ao Financeiro) nem o de onboarding (restrito ao RH).
  membro: [2014, 2021],
}

export const usuarioAtual = 4057
