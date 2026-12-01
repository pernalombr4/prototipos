/**
 * O dado do protótipo de timesheet. Fictício, tipado pelo schema real da tarefa
 * (`Task` do `@be-enlighten/enspace-sdk-schemas`) e sem nenhuma chamada de rede.
 *
 * O que vem do schema: id, reference, name, description, status, priority,
 * due_date, creator, assigned_to, collaborators, completed_at, completed_by,
 * node_execution, item, type, created_at.
 * O que é inventado está marcado com "INVENTADO" e diz de onde viria.
 *
 * "Hoje" é fixo (quinta-feira, 3/12/2026, 10:40) para a grade da semana ter
 * dias passados com tempo e o prerender sair igual ao que o navegador mostra.
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'

export const HOJE = new Date(2026, 11, 3, 10, 40, 0)

/** Data relativa a hoje: dias de diferença e a hora do dia. */
export function dia(diasAtras: number, hora = 9, minuto = 0) {
  return new Date(HOJE.getFullYear(), HOJE.getMonth(), HOJE.getDate() - diasAtras, hora, minuto, 0)
}

/* ------------------------------------------------------------------ */
/* Membros                                                             */
/* ------------------------------------------------------------------ */

/** O tipo de membro do ENSPACE (viewer, standard, full, owner). Não existe gestor nem convidado. */
export type TipoDeMembro = 'owner' | 'full' | 'standard' | 'viewer'

export interface Pessoa {
  id: number
  nome: string
  tipo: TipoDeMembro
}

export const pessoas: Pessoa[] = [
  { id: 1, nome: 'Bruna Tavares', tipo: 'owner' },
  { id: 2, nome: 'Caio Mendes', tipo: 'standard' },
  { id: 3, nome: 'Débora Lins', tipo: 'standard' },
  { id: 4, nome: 'Eduardo Prado', tipo: 'full' },
  { id: 5, nome: 'Fernanda Kato', tipo: 'standard' },
  { id: 6, nome: 'Gustavo Albuquerque Nogueira de Sá', tipo: 'viewer' },
  // Rodada 10: a Helena é do Comercial, que envia por dia
  { id: 7, nome: 'Helena Ribeiro', tipo: 'standard' },
]

export const pessoaPorId = (id?: number | null) => pessoas.find(p => p.id === id) ?? null
export const iniciais = (nome: string) => nome.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase()

/* ------------------------------------------------------------------ */
/* Tarefas rápidas                                                     */
/* ------------------------------------------------------------------ */

type DoSchema = Pick<Task,
  'id' | 'reference' | 'name' | 'description' | 'status' | 'priority' | 'due_date' | 'creator' | 'assigned_to'
  | 'collaborators' | 'completed_at' | 'completed_by' | 'node_execution' | 'item' | 'type' | 'created_at'>

/** Um campo de formulário que o Spaceflow pediu na tarefa (o `form_result` da tarefa concluída). */
export interface CampoDoFormulario {
  rotulo: string
  valor: string
  tipo: 'texto' | 'numero' | 'data' | 'arquivo' | 'opcao'
}

export interface TarefaRapida extends DoSchema {
  /** INVENTADO para leitura: o nome do item ligado (no produto vem do `item` populado). */
  itemNome?: string
  /** INVENTADO para leitura: os campos do formulário do Spaceflow (no produto, `meta` e `form_result`). */
  formulario?: CampoDoFormulario[]
}

const referencia = (n: number) => `QT${String(n).padStart(4, '0')}A7F3C9E2B1D84F6A`

export const tarefas: TarefaRapida[] = [
  {
    id: 101, reference: referencia(101), name: 'Revisar contrato de fornecimento da Alfa Embalagens',
    description: 'Conferir cláusulas de reajuste e multa antes da assinatura.',
    status: 'working', priority: 'high', due_date: dia(-2, 18), creator: 1, assigned_to: 1, collaborators: [3],
    completed_at: null, completed_by: null, node_execution: null, item: 5501, type: 'generic', created_at: dia(9, 14),
    itemNome: 'Contrato CT-2291',
  },
  {
    id: 102, reference: referencia(102), name: 'Preencher dados do novo fornecedor',
    description: 'Tarefa criada pelo Spaceflow "Cadastro de fornecedor".',
    status: 'pending', priority: 'normal', due_date: dia(-1, 12), creator: 4, assigned_to: 1, collaborators: [],
    completed_at: null, completed_by: null, node_execution: 88012, item: 5502, type: 'form', created_at: dia(2, 9, 15),
    itemNome: 'Fornecedor Beta Logística',
    formulario: [
      { rotulo: 'Razão social', valor: '', tipo: 'texto' },
      { rotulo: 'Prazo de pagamento (dias)', valor: '', tipo: 'numero' },
      { rotulo: 'Comprovante de endereço', valor: '', tipo: 'arquivo' },
    ],
  },
  {
    id: 103, reference: referencia(103), name: 'Preparar pauta da reunião de alinhamento trimestral com a diretoria',
    description: 'Juntar os números de novembro e as pendências abertas.',
    status: 'pending', priority: 'normal', due_date: dia(-4, 9), creator: 1, assigned_to: 2, collaborators: [1, 5],
    completed_at: null, completed_by: null, node_execution: null, item: null, type: 'generic', created_at: dia(5, 11),
  },
  {
    id: 104, reference: referencia(104), name: 'Aprovar reembolso de viagem',
    description: 'Tarefa de aprovação criada pelo Spaceflow "Reembolsos".',
    status: 'pending', priority: 'urgent', due_date: dia(1, 18), creator: 4, assigned_to: 1, collaborators: [],
    completed_at: null, completed_by: null, node_execution: 88040, item: 5510, type: 'approval', created_at: dia(3, 8),
    itemNome: 'Reembolso RB-0412',
  },
  {
    id: 105, reference: referencia(105), name: 'Atualizar planilha de horas faturáveis do cliente Gama',
    description: '',
    status: 'working', priority: 'normal', due_date: null, creator: 3, assigned_to: 3, collaborators: [1],
    completed_at: null, completed_by: null, node_execution: null, item: null, type: 'generic', created_at: dia(7, 10),
  },
  {
    id: 106, reference: referencia(106), name: 'Corrigir cadastro duplicado no CRM',
    description: 'Dois registros para o mesmo CNPJ.',
    status: 'blocked', priority: 'low', due_date: dia(0, 17), creator: 2, assigned_to: 2, collaborators: [],
    completed_at: null, completed_by: null, node_execution: null, item: null, type: 'generic', created_at: dia(6, 16),
  },
  {
    id: 107, reference: referencia(107), name: 'Validar dados do contrato de locação',
    description: 'Tarefa criada pelo Spaceflow "Contratos".',
    status: 'completed', priority: 'high', due_date: dia(1, 18), creator: 4, assigned_to: 1, collaborators: [],
    completed_at: dia(1, 16, 20), completed_by: 1, node_execution: 87990, item: 5490, type: 'form', created_at: dia(4, 9),
    itemNome: 'Contrato CT-2270',
    formulario: [
      { rotulo: 'Locatário', valor: 'Delta Comércio de Alimentos Ltda.', tipo: 'texto' },
      { rotulo: 'Valor mensal', valor: 'R$ 18.400,00', tipo: 'numero' },
      { rotulo: 'Início da vigência', valor: '01/01/2027', tipo: 'data' },
      { rotulo: 'Índice de reajuste', valor: 'IPCA', tipo: 'opcao' },
      { rotulo: 'Contrato assinado', valor: 'contrato-locacao-delta.pdf', tipo: 'arquivo' },
    ],
  },
  {
    id: 108, reference: referencia(108), name: 'Enviar relatório mensal de chamados',
    description: 'Exportar os chamados de novembro e mandar para o comitê.',
    status: 'completed', priority: 'normal', due_date: dia(2, 18), creator: 1, assigned_to: 1, collaborators: [2],
    completed_at: dia(2, 15, 5), completed_by: 1, node_execution: null, item: null, type: 'generic', created_at: dia(8, 9),
  },
  {
    id: 109, reference: referencia(109), name: 'Conferir notas fiscais de entrada',
    description: '',
    status: 'pending', priority: 'low', due_date: dia(-6, 18), creator: 5, assigned_to: 5, collaborators: [],
    completed_at: null, completed_by: null, node_execution: null, item: null, type: 'generic', created_at: dia(1, 15),
  },
  {
    id: 110, reference: referencia(110), name: 'Responder auditoria interna sobre acessos',
    description: 'Prazo do comitê de riscos.',
    status: 'working', priority: 'urgent', due_date: dia(-1, 18), creator: 4, assigned_to: 4, collaborators: [1, 2],
    completed_at: null, completed_by: null, node_execution: null, item: null, type: 'generic', created_at: dia(3, 13),
  },
  {
    id: 111, reference: referencia(111), name: 'Organizar arquivos da pasta compartilhada',
    description: '',
    status: 'pending', priority: 'normal', due_date: null, creator: 2, assigned_to: 2, collaborators: [],
    completed_at: null, completed_by: null, node_execution: null, item: null, type: 'generic', created_at: dia(0, 8, 30),
  },
]

export const ehDoSpaceflow = (x: TarefaRapida) => !!x.node_execution

/* ------------------------------------------------------------------ */
/* Lançamentos de tempo (tudo INVENTADO: o ENSPACE ainda não tem)      */
/* ------------------------------------------------------------------ */

/**
 * Um lançamento de tempo. É a entidade nova do back: membro, workspace,
 * tarefa opcional, início, fim, nota, faturável e origem. O timer rodando é um
 * lançamento sem fim, guardado no servidor (1 por pessoa).
 */
export interface Lancamento {
  id: number
  quem: number
  /** Tarefa rápida, ou null no lançamento sem tarefa (timer do topo sem vínculo). */
  tarefa: number | null
  inicio: Date
  fim: Date
  nota: string
  faturavel: boolean
  /** Como nasceu: pelo timer ou digitado. */
  origem: 'timer' | 'manual'
  /** Alguém mudou duração, horário ou tarefa depois de gravado. */
  editado: boolean
}

export interface TimerAtivo {
  quem: number
  tarefa: number | null
  inicio: Date
  nota: string
  faturavel: boolean
}

let seq = 1
function l(quem: number, tarefa: number | null, diasAtras: number, h: number, m: number, minutos: number, extra: Partial<Lancamento> = {}): Lancamento {
  const inicio = dia(diasAtras, h, m)
  return { id: seq++, quem, tarefa, inicio, fim: new Date(inicio.getTime() + minutos * 60000), nota: '', faturavel: false, origem: 'timer', editado: false, ...extra }
}

/**
 * Rodada 10: lançamento feito depois da aprovação. A semana de 16/11 da Bruna
 * foi aprovada sem ele; ele fica não enviado e segue num envio complementar.
 */
const tardio = l(1, 103, 15, 10, 0, 50, { origem: 'manual', nota: 'Reunião com a Alfa Embalagens, lançada depois da aprovação' })
export const idDoLancamentoTardio = tardio.id

export const lancamentosIniciais: Lancamento[] = [
  // Bruna (pessoa 1), esta semana
  l(1, 101, 3, 9, 0, 95, { faturavel: true, nota: 'Leitura das cláusulas 1 a 8' }),
  l(1, 108, 3, 14, 0, 50),
  l(1, null, 3, 16, 30, 30, { origem: 'manual', nota: 'Reunião de equipe' }),
  l(1, 101, 2, 9, 30, 120, { faturavel: true }),
  l(1, 108, 2, 13, 30, 75, { origem: 'manual' }),
  l(1, 107, 1, 10, 0, 45, { faturavel: true, nota: 'Conferência dos valores' }),
  l(1, 107, 1, 15, 10, 70, { faturavel: true }),
  l(1, 104, 1, 17, 0, 20, { origem: 'manual', editado: true }),
  l(1, 105, 0, 8, 30, 40),
  // Bruna, semana passada
  l(1, 101, 7, 9, 0, 180, { faturavel: true }),
  l(1, 108, 8, 10, 0, 90),
  l(1, null, 9, 14, 0, 60, { origem: 'manual', nota: 'Treinamento' }),
  l(1, 103, 10, 11, 0, 45),
  // Outras pessoas, esta semana
  // Caio (rodada 7): a semana enviada traz os 4 pontos para conferir (editado, sem tarefa, sobreposição e dia vazio)
  l(2, 103, 3, 9, 0, 140, { nota: 'Levantamento dos números do trimestre' }),
  l(2, 110, 3, 13, 0, 300),
  l(2, 106, 2, 9, 0, 60, { origem: 'manual', editado: true, nota: 'Mesclagem de 14 cadastros' }),
  l(2, 110, 2, 10, 30, 240),
  l(2, null, 2, 15, 0, 120, { origem: 'manual', nota: 'Atendimento a fornecedor' }),
  l(2, 110, 1, 9, 0, 200),
  l(2, 103, 1, 11, 30, 90, { nota: 'Revisão da pauta com a diretoria' }),
  l(2, 111, 1, 14, 0, 180),
  l(3, 101, 3, 10, 0, 60, { faturavel: true }),
  l(3, 105, 2, 9, 0, 260, { faturavel: true }),
  l(3, 105, 1, 9, 0, 300, { faturavel: true }),
  l(4, 110, 3, 9, 0, 240),
  l(4, 110, 2, 9, 0, 420),
  l(4, 104, 1, 14, 0, 30, { origem: 'manual' }),
  l(5, 109, 2, 13, 0, 80),
  l(5, 103, 1, 10, 0, 35, { origem: 'manual' }),
  // Helena (rodada 10): Comercial, envio diário. Segunda e terça aprovadas, quarta enviada, quinta por enviar
  l(7, 111, 3, 9, 0, 240),
  l(7, 106, 3, 14, 0, 210, { faturavel: true }),
  l(7, 111, 2, 9, 0, 300),
  l(7, null, 2, 15, 0, 120, { origem: 'manual', nota: 'Visita a cliente' }),
  l(7, 106, 1, 9, 0, 420, { faturavel: true }),
  l(7, 111, 0, 8, 0, 150),
  // Bruna, as 3 semanas aprovadas antes (rodada 6: "Meus envios" mostra o registrado de cada uma)
  ...semanaCheia(17, [101, 108], 470),
  ...semanaCheia(24, [107, 103], 480),
  ...semanaCheia(31, [101, 104], 455),
  tardio,
]

/** Segunda a sexta de uma semana passada, 2 lançamentos por dia. `segunda` é quantos dias atrás cai a segunda. */
function semanaCheia(segunda: number, tarefas: [number, number], minutosPorDia: number): Lancamento[] {
  const manha = 240
  return [0, 1, 2, 3, 4].flatMap(i => [
    l(1, tarefas[0], segunda - i, 9, 0, manha, { faturavel: true }),
    l(1, tarefas[1], segunda - i, 14, 0, minutosPorDia - manha),
  ])
}

/** Timers que já estavam rodando quando a tela abriu: o da Débora e o do Eduardo. O da Bruna começa parado. */
export const timersIniciais: TimerAtivo[] = [
  { quem: 3, tarefa: 105, inicio: dia(0, 9, 55), nota: '', faturavel: true },
  { quem: 4, tarefa: 110, inicio: dia(0, 8, 10), nota: '', faturavel: false },
]

/* ------------------------------------------------------------------ */
/* Visualizações salvas da tela de tarefas rápidas                     */
/* ------------------------------------------------------------------ */

/** Campos que o cartão do quadro mostra como tag. "tempo" é o novo. */
export type CampoDeTag = 'status' | 'assigned_to' | 'external' | 'collaborators' | 'priority' | 'tempo'
/** Colunas da visualização em tabela. "tempo" é a nova. */
export type CampoDeColuna = 'id' | 'name' | 'created_at' | 'due_date' | 'status' | 'assigned_to' | 'priority' | 'tempo'

export interface Visualizacao {
  id: string
  nome: string
  tipo: 'kanban' | 'tabela'
  icone: string
  tags: CampoDeTag[]
  colunas: CampoDeColuna[]
}

export const visualizacoesIniciais: Visualizacao[] = [
  { id: 'padrao', nome: '', tipo: 'kanban', icone: 'i-lucide-clipboard-check', tags: ['priority'], colunas: [] },
  { id: 'minhas-horas', nome: 'Com tempo registrado', tipo: 'kanban', icone: 'i-lucide-timer', tags: ['priority', 'tempo'], colunas: [] },
  { id: 'lista-tempo', nome: 'Lista com tempo', tipo: 'tabela', icone: 'i-lucide-table-2', tags: [], colunas: ['id', 'name', 'status', 'assigned_to', 'due_date', 'tempo'] },
]

/* ------------------------------------------------------------------ */
/* Fase 3: jornada de trabalho e aprovação (INVENTADO)                 */
/* ------------------------------------------------------------------ */

/** Horas por dia da semana, de segunda (0) a domingo (6). */
export type Jornada = [number, number, number, number, number, number, number]
export const jornadaPadrao: Jornada = [8, 8, 8, 8, 8, 0, 0]
/** Exceções por pessoa: quem trabalha meio período. */
export const jornadasPorPessoa: Record<number, Jornada> = { 5: [4, 4, 4, 4, 4, 0, 0] }

export type StatusDaSemana = 'aberta' | 'enviada' | 'alteracoes' | 'aprovada'
/**
 * Status de cada semana de cada pessoa (rodada 6). Chave "pessoa:AAAA-MM-DD",
 * com a segunda-feira da semana. Semana sem chave: não enviada.
 * Você (1) tem a semana passada devolvida, para a lista "Meus envios".
 */
export const semanasIniciais: Record<string, StatusDaSemana> = {
  '2:2026-11-30': 'enviada', '3:2026-11-30': 'enviada', '4:2026-11-30': 'aprovada', '5:2026-11-30': 'alteracoes',
  '1:2026-11-23': 'alteracoes', '2:2026-11-23': 'aprovada', '3:2026-11-23': 'aprovada', '4:2026-11-23': 'aprovada', '5:2026-11-23': 'aprovada',
  '1:2026-11-16': 'aprovada', '1:2026-11-09': 'aprovada', '1:2026-11-02': 'aprovada',
}
/** O motivo do pedido de alterações, pela mesma chave (INVENTADO). */
export const motivosIniciais: Record<string, string> = {
  '1:2026-11-23': 'Faltou o lançamento da reunião de quinta-feira com a Alfa Embalagens.',
  '5:2026-11-30': 'Separe o tempo faturável do tempo interno na conferência das notas fiscais.',
}

/**
 * Rodada 7: o histórico de cada semana, que o painel Atividade da revisão
 * mostra (no ClickUp, "Activity": envio e comentários). Chave "pessoa:AAAA-MM-DD".
 */
export interface EventoDaSemana {
  tipo: 'enviada' | 'reenviada' | 'retirada' | 'alteracoes' | 'aprovada' | 'reaberta' | 'comentario'
  quem: number
  em: Date
  texto?: string
  /** No pedido de alterações: as linhas apontadas (tarefa, ou 0 para "sem tarefa") e o que ajustar em cada uma. */
  apontamentos?: Record<number, string>
}
const enviadaEaprovada = (quem: number, aprovador: number, enviada: number, aprovada: number): EventoDaSemana[] => [
  { tipo: 'enviada', quem, em: dia(enviada, 17, 45) },
  { tipo: 'aprovada', quem: aprovador, em: dia(aprovada, 9, 10) },
]
export const historicoInicial: Record<string, EventoDaSemana[]> = {
  '2:2026-11-30': [{ tipo: 'enviada', quem: 2, em: dia(0, 9, 40) }],
  '3:2026-11-30': [{ tipo: 'enviada', quem: 3, em: dia(1, 18, 5) }],
  '4:2026-11-30': [
    { tipo: 'enviada', quem: 4, em: dia(1, 17, 30) },
    { tipo: 'comentario', quem: 1, em: dia(0, 8, 55), texto: 'Na quarta-feira, a resposta à auditoria entrou como manual. Confirme o horário.' },
    { tipo: 'comentario', quem: 4, em: dia(0, 9, 2), texto: 'Horário confirmado. Foi uma reunião fora da agenda.' },
    { tipo: 'aprovada', quem: 1, em: dia(0, 9, 5) },
  ],
  '5:2026-11-30': [
    { tipo: 'enviada', quem: 5, em: dia(1, 16, 0) },
    {
      tipo: 'alteracoes', quem: 4, em: dia(0, 9, 15), texto: 'Separe o tempo faturável do tempo interno na conferência das notas fiscais.',
      apontamentos: { 109: 'Marque como faturável só o tempo das notas do cliente Gama.' },
    },
  ],
  '1:2026-11-23': [
    { tipo: 'enviada', quem: 1, em: dia(6, 18, 0) },
    {
      tipo: 'alteracoes', quem: 4, em: dia(3, 9, 30), texto: 'Faltou o lançamento da reunião de quinta-feira com a Alfa Embalagens.',
      apontamentos: { 101: 'Inclua a reunião de quinta-feira com a Alfa Embalagens.', 0: 'Indique a tarefa deste lançamento.' },
    },
  ],
  '2:2026-11-23': enviadaEaprovada(2, 1, 6, 3),
  '3:2026-11-23': enviadaEaprovada(3, 1, 6, 3),
  '4:2026-11-23': enviadaEaprovada(4, 1, 6, 3),
  '5:2026-11-23': enviadaEaprovada(5, 4, 6, 3),
  '1:2026-11-16': enviadaEaprovada(1, 4, 13, 10),
  '1:2026-11-09': enviadaEaprovada(1, 4, 20, 17),
  '1:2026-11-02': enviadaEaprovada(1, 4, 27, 24),
}
/** As linhas apontadas que continuam valendo, pela mesma chave: somem quando a semana é aprovada. */
export const apontamentosIniciais: Record<string, Record<number, string>> = {
  '5:2026-11-30': { 109: 'Marque como faturável só o tempo das notas do cliente Gama.' },
  '1:2026-11-23': { 101: 'Inclua a reunião de quinta-feira com a Alfa Embalagens.', 0: 'Indique a tarefa deste lançamento.' },
}
/**
 * Grupos de membros do workspace (o ENSPACE já tem grupos em Gestão de Membros;
 * os nomes e a composição são INVENTADOS). O número de membros simula um
 * workspace grande: a configuração não lista pessoa por pessoa.
 */
export interface Grupo { id: string, nome: string, membros: number[], total: number }
export const grupos: Grupo[] = [
  { id: 'financeiro', nome: 'Financeiro', membros: [2, 3], total: 184 },
  { id: 'juridico', nome: 'Jurídico', membros: [5], total: 62 },
  { id: 'diretoria', nome: 'Diretoria', membros: [1, 4], total: 9 },
  { id: 'operacoes', nome: 'Operações', membros: [6], total: 731 },
  // Rodada 10: o Caio também está no Comercial, e os 2 grupos têm regras diferentes (conflito)
  { id: 'comercial', nome: 'Comercial', membros: [2, 7], total: 262 },
]

/**
 * Quem aprova a semana de quem, em 3 camadas (fase 3, INVENTADO):
 * a exceção por pessoa vale primeiro, depois a regra do grupo, depois o padrão.
 * 0 = sem aprovação.
 */
export interface RegrasDeAprovacao {
  padrao: number
  porGrupo: { grupo: string, aprovador: number }[]
  porPessoa: Record<number, number>
}
export const aprovacaoInicial: RegrasDeAprovacao = {
  padrao: 4,
  porGrupo: [{ grupo: 'financeiro', aprovador: 1 }, { grupo: 'comercial', aprovador: 4 }],
  // O aprovador padrão não aprova a própria semana: a exceção resolve.
  porPessoa: { 4: 1 },
}

/* ------------------------------------------------------------------ */
/* Rodada 10: ritmo de envio (INVENTADO)                               */
/* ------------------------------------------------------------------ */

/**
 * O ritmo de envio: de quanto em quanto tempo a pessoa manda o tempo para
 * aprovação. "A cada lançamento" envia sozinho quando o lançamento é salvo.
 */
export type Ritmo = 'diario' | 'semanal' | 'mensal' | 'lancamento'
/** A regra de uma camada: o ritmo e se a pessoa pode escolher o intervalo do envio. */
export interface RegraDeEnvio { ritmo: Ritmo | null, livre: boolean }
/**
 * As regras de envio, nas mesmas camadas do aprovador: exceção por pessoa,
 * grupo e padrão do workspace. Sem padrão, quem não tem regra escolhe o
 * intervalo e não tem prazo.
 */
export interface RegrasDeEnvio {
  padrao: RegraDeEnvio
  porGrupo: { grupo: string, ritmo: Ritmo, livre: boolean }[]
  porPessoa: Record<number, { ritmo: Ritmo, livre: boolean }>
  /** O prazo: dias úteis depois do fim do período e a hora. */
  prazo: { diasUteis: number, hora: string }
}
export const regrasDeEnvioIniciais: RegrasDeEnvio = {
  padrao: { ritmo: 'semanal', livre: false },
  porGrupo: [
    { grupo: 'comercial', ritmo: 'diario', livre: false },
    { grupo: 'financeiro', ritmo: 'semanal', livre: false },
    { grupo: 'juridico', ritmo: 'mensal', livre: true },
  ],
  porPessoa: {},
  prazo: { diasUteis: 1, hora: '18:00' },
}
/**
 * Pessoa em 2 ou mais grupos com regras diferentes (de envio ou de aprovador):
 * o grupo que vale para ela, escolhido pelo owner. Começa vazio: o Caio está em
 * conflito até o owner escolher.
 */
export const grupoQueValeInicial: Record<number, string> = {}

/**
 * Envios que não são semanais, pela chave "pessoa:início:fim" (fim fora).
 * Os semanais vêm de `semanasIniciais`. O lote é montado pelos lançamentos do
 * intervalo.
 */
export const enviosExtrasIniciais: { chave: string, status: StatusDaSemana, historico: EventoDaSemana[] }[] = [
  { chave: '7:2026-11-30:2026-12-01', status: 'aprovada', historico: [{ tipo: 'enviada', quem: 7, em: dia(3, 18, 2) }, { tipo: 'aprovada', quem: 4, em: dia(2, 9, 0) }] },
  { chave: '7:2026-12-01:2026-12-02', status: 'aprovada', historico: [{ tipo: 'enviada', quem: 7, em: dia(2, 17, 40) }, { tipo: 'aprovada', quem: 4, em: dia(1, 9, 5) }] },
  { chave: '7:2026-12-02:2026-12-03', status: 'enviada', historico: [{ tipo: 'enviada', quem: 7, em: dia(1, 18, 10) }] },
]
