/**
 * Dado do protótipo "Pontuação de tarefas".
 *
 * A tarefa segue o `Task` do enspace-sdk-schemas (`points`, `priority`,
 * `status`, `item`, `meta`). Os campos que o protótipo precisou inventar vão
 * marcados com INVENTADO.
 *
 * O caso é o do card: o time de Produtos pontua as tarefas que nascem dos
 * chamados pelo tier do cliente, pela prioridade validada e pelo tipo validado.
 * As categorias Chamados e Clientes, os campos e as opções são dado fictício,
 * montado com a estrutura do develop. Nada vem de API; recarregar volta tudo.
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import { calcular } from './pontuacao'

/** "Hoje" fixo no protótipo. */
export const HOJE = '2026-12-05'

export type Situacao = Task['status']
export type Prioridade = Task['priority']

export interface Membro { id: number, nome: string, iniciais: string }

export const membros: Membro[] = [
  { id: 1, nome: 'Ana Ribeiro', iniciais: 'AR' },
  { id: 2, nome: 'Bruno Tavares', iniciais: 'BT' },
  { id: 3, nome: 'Carla Nunes', iniciais: 'CN' },
  { id: 4, nome: 'Diego Martins', iniciais: 'DM' },
  /* O time das demandas, que a regra de bloqueio usa (vinha do protótipo de retenção). */
  { id: 5, nome: 'Bianca Moura', iniciais: 'BM' },
  { id: 6, nome: 'Lívia Assunção', iniciais: 'LA' },
  { id: 7, nome: 'Rafael Teles', iniciais: 'RT' },
  { id: 8, nome: 'Otávio Nery', iniciais: 'ON' },
]

/** O nome do membro, para as telas que mostram o responsável por extenso. */
export const nomeDoMembro = (id: number | null) => membros.find(m => m.id === id)?.nome ?? ''

/* ------------------------------------------------------------------ *
 * Campos que uma regra pode olhar                                     *
 * ------------------------------------------------------------------ */

export type TipoDeCampo = 'opcao' | 'numero' | 'membro' | 'data'

export interface Opcao { valor: string, rotulo: string }

/**
 * Um campo que a regra escolhe no seletor. `caminho` é a trilha que o seletor
 * mostra. Segmento que começa com "@" é texto da interface (traduzido pelo
 * textos.ts); o resto é nome que o cliente deu à categoria ou ao campo.
 */
export interface CampoDaRegra {
  chave: string
  caminho: string[]
  tipo: TipoDeCampo
  opcoes?: Opcao[]
  /** De onde o valor vem: da própria tarefa, do item ligado a ela ou da variável do fluxo. */
  origem: 'tarefa' | 'item' | 'fluxo'
}

const prioridadesDaTarefa: Opcao[] = [
  { valor: 'low', rotulo: '@prioridade.low' },
  { valor: 'normal', rotulo: '@prioridade.normal' },
  { valor: 'high', rotulo: '@prioridade.high' },
  { valor: 'urgent', rotulo: '@prioridade.urgent' },
]

const tiers: Opcao[] = [
  { valor: 'comum', rotulo: 'Cliente comum' },
  { valor: 'vip1', rotulo: 'VIP 1' },
  { valor: 'vip2', rotulo: 'VIP 2' },
  { valor: 'vip3', rotulo: 'VIP 3' },
]
const prioridadesValidadas: Opcao[] = [
  { valor: 'baixa', rotulo: 'Baixa' },
  { valor: 'media', rotulo: 'Média' },
  { valor: 'urgente', rotulo: 'Urgente' },
  { valor: 'critica', rotulo: 'Crítica' },
]
const tiposValidados: Opcao[] = [
  { valor: 'bug', rotulo: 'Bug' },
  { valor: 'melhoria', rotulo: 'Melhoria' },
  { valor: 'duvida', rotulo: 'Dúvida' },
  { valor: 'configuracao', rotulo: 'Configuração' },
]
const origens: Opcao[] = [
  { valor: 'cliente', rotulo: 'Cliente' },
  { valor: 'interno', rotulo: 'Interno' },
]
const membrosComoOpcao: Opcao[] = membros.map(m => ({ valor: String(m.id), rotulo: m.nome }))

/** Campos da própria tarefa: valem para toda tarefa, com item ou sem item. */
export const camposDaTarefa: CampoDaRegra[] = [
  { chave: 'tarefa.prioridade', caminho: ['@tarefa', '@campo.prioridade'], tipo: 'opcao', opcoes: prioridadesDaTarefa, origem: 'tarefa' },
  { chave: 'tarefa.responsavel', caminho: ['@tarefa', '@campo.responsavel'], tipo: 'membro', opcoes: membrosComoOpcao, origem: 'tarefa' },
  { chave: 'tarefa.vencimento', caminho: ['@tarefa', '@campo.vencimento'], tipo: 'data', origem: 'tarefa' },
]

/**
 * Campos do item ligado à tarefa, por categoria, navegando pela relação
 * Chamado → Cliente. Só valem quando a tarefa tem item.
 */
export const camposDoItem: CampoDaRegra[] = [
  { chave: 'item.chamados.prioridade_validada', caminho: ['@itemLigado', 'Chamados', 'Prioridade validada'], tipo: 'opcao', opcoes: prioridadesValidadas, origem: 'item' },
  { chave: 'item.chamados.tipo_validado', caminho: ['@itemLigado', 'Chamados', 'Tipo validado'], tipo: 'opcao', opcoes: tiposValidados, origem: 'item' },
  { chave: 'item.chamados.origem', caminho: ['@itemLigado', 'Chamados', 'Origem'], tipo: 'opcao', opcoes: origens, origem: 'item' },
  { chave: 'item.chamados.horas_estimadas', caminho: ['@itemLigado', 'Chamados', 'Horas estimadas'], tipo: 'numero', origem: 'item' },
  { chave: 'item.chamados.cliente.tier', caminho: ['@itemLigado', 'Chamados', 'Cliente', 'Tier'], tipo: 'opcao', opcoes: tiers, origem: 'item' },
  { chave: 'item.chamados.cliente.segmento', caminho: ['@itemLigado', 'Chamados', 'Cliente', 'Segmento'], tipo: 'opcao', opcoes: [{ valor: 'saude', rotulo: 'Saúde' }, { valor: 'juridico', rotulo: 'Jurídico' }, { valor: 'industria', rotulo: 'Indústria' }], origem: 'item' },
]

/**
 * Variáveis do fluxo, no nó do Spaceflow: o gatilho "Item criado em Chamados"
 * entrega o chamado, e a árvore de variáveis navega a relação até o cliente.
 */
export const camposDoFluxo: CampoDaRegra[] = [
  { chave: 'fluxo.chamado.prioridade_validada', caminho: ['@gatilho', 'Chamado', 'Prioridade validada'], tipo: 'opcao', opcoes: prioridadesValidadas, origem: 'fluxo' },
  { chave: 'fluxo.chamado.tipo_validado', caminho: ['@gatilho', 'Chamado', 'Tipo validado'], tipo: 'opcao', opcoes: tiposValidados, origem: 'fluxo' },
  { chave: 'fluxo.chamado.origem', caminho: ['@gatilho', 'Chamado', 'Origem'], tipo: 'opcao', opcoes: origens, origem: 'fluxo' },
  { chave: 'fluxo.chamado.horas_estimadas', caminho: ['@gatilho', 'Chamado', 'Horas estimadas'], tipo: 'numero', origem: 'fluxo' },
  { chave: 'fluxo.chamado.cliente.tier', caminho: ['@gatilho', 'Chamado', 'Cliente', 'Tier'], tipo: 'opcao', opcoes: tiers, origem: 'fluxo' },
]

/* ------------------------------------------------------------------ *
 * Regras                                                              *
 * ------------------------------------------------------------------ */

export type Operador = 'igual' | 'diferente' | 'entre' | 'maior' | 'menor' | 'vazio' | 'preenchido'

export const operadoresPorTipo: Record<TipoDeCampo, Operador[]> = {
  opcao: ['igual', 'diferente', 'entre', 'vazio', 'preenchido'],
  membro: ['igual', 'diferente', 'entre', 'vazio', 'preenchido'],
  numero: ['igual', 'diferente', 'maior', 'menor', 'vazio', 'preenchido'],
  data: ['vazio', 'preenchido'],
}

export interface Regra {
  id: number
  /** Chave do campo. Campo que não existe mais deixa a regra inválida. */
  campo: string | null
  /** Trilha que o campo tinha quando a regra foi salva, para o aviso de campo removido. */
  caminhoSalvo?: string[]
  operador: Operador
  valor: string | number | string[] | null
  peso: number
}

export interface ConfiguracaoDePontuacao {
  base: number
  piso: number | null
  teto: number | null
  regras: Regra[]
}

let proximaRegra = 100
export const novaRegraId = () => proximaRegra++

/** As regras do workspace, como o time de Produtos montou (o exemplo do card). */
export function regrasDoWorkspaceIniciais(): ConfiguracaoDePontuacao {
  return {
    base: 1,
    piso: null,
    teto: null,
    regras: [
      { id: 1, campo: 'item.chamados.cliente.tier', operador: 'igual', valor: 'vip3', peso: 3 },
      { id: 2, campo: 'item.chamados.cliente.tier', operador: 'igual', valor: 'vip2', peso: 2 },
      { id: 3, campo: 'item.chamados.cliente.tier', operador: 'igual', valor: 'vip1', peso: 1 },
      { id: 4, campo: 'item.chamados.prioridade_validada', operador: 'igual', valor: 'critica', peso: 3 },
      { id: 5, campo: 'item.chamados.prioridade_validada', operador: 'igual', valor: 'urgente', peso: 2 },
      { id: 6, campo: 'item.chamados.tipo_validado', operador: 'igual', valor: 'bug', peso: 5 },
      { id: 7, campo: 'item.chamados.origem', operador: 'igual', valor: 'interno', peso: -2 },
      { id: 8, campo: 'tarefa.prioridade', operador: 'igual', valor: 'urgent', peso: 1 },
      /* Campo "Canal" foi apagado da categoria Chamados depois da regra salva. */
      { id: 9, campo: null, caminhoSalvo: ['@itemLigado', 'Chamados', 'Canal'], operador: 'igual', valor: 'telefone', peso: 1 },
    ],
  }
}

/** As regras do nó do fluxo "Triagem de chamados". */
export function regrasDoNoIniciais(): ConfiguracaoDePontuacao {
  return {
    base: 1,
    piso: null,
    teto: 10,
    regras: [
      { id: 51, campo: 'fluxo.chamado.cliente.tier', operador: 'igual', valor: 'vip3', peso: 3 },
      { id: 52, campo: 'fluxo.chamado.cliente.tier', operador: 'igual', valor: 'vip2', peso: 2 },
      { id: 53, campo: 'fluxo.chamado.prioridade_validada', operador: 'entre', valor: ['urgente', 'critica'], peso: 2 },
      { id: 54, campo: 'fluxo.chamado.tipo_validado', operador: 'igual', valor: 'bug', peso: 5 },
    ],
  }
}

/* ------------------------------------------------------------------ *
 * Itens e tarefas                                                     *
 * ------------------------------------------------------------------ */

/** Um chamado (item da categoria Chamados), com o cliente resolvido pela relação. */
export interface Chamado {
  id: number
  referencia: string
  titulo: string
  valores: Record<string, string | number | null>
}

export const chamados: Chamado[] = [
  { id: 801, referencia: 'CHA-1042', titulo: 'Acesso negado ao painel financeiro', valores: { 'item.chamados.prioridade_validada': 'urgente', 'item.chamados.tipo_validado': 'bug', 'item.chamados.origem': 'cliente', 'item.chamados.horas_estimadas': 6, 'item.chamados.cliente.tier': 'vip3', 'item.chamados.cliente.segmento': 'saude' } },
  { id: 802, referencia: 'CHA-1043', titulo: 'Relatório de contratos com totais errados', valores: { 'item.chamados.prioridade_validada': 'critica', 'item.chamados.tipo_validado': 'bug', 'item.chamados.origem': 'cliente', 'item.chamados.horas_estimadas': 12, 'item.chamados.cliente.tier': 'vip2', 'item.chamados.cliente.segmento': 'juridico' } },
  { id: 803, referencia: 'CHA-1047', titulo: 'Pedido de novo filtro na agenda', valores: { 'item.chamados.prioridade_validada': 'baixa', 'item.chamados.tipo_validado': 'melhoria', 'item.chamados.origem': 'cliente', 'item.chamados.horas_estimadas': 20, 'item.chamados.cliente.tier': 'comum', 'item.chamados.cliente.segmento': 'industria' } },
  { id: 804, referencia: 'CHA-1051', titulo: 'Dúvida sobre permissão de cargos', valores: { 'item.chamados.prioridade_validada': 'media', 'item.chamados.tipo_validado': 'duvida', 'item.chamados.origem': 'cliente', 'item.chamados.horas_estimadas': 1, 'item.chamados.cliente.tier': 'vip1', 'item.chamados.cliente.segmento': 'saude' } },
  { id: 805, referencia: 'CHA-1055', titulo: 'Ajuste no fluxo de aprovação interno', valores: { 'item.chamados.prioridade_validada': 'media', 'item.chamados.tipo_validado': 'configuracao', 'item.chamados.origem': 'interno', 'item.chamados.horas_estimadas': 3, 'item.chamados.cliente.tier': null, 'item.chamados.cliente.segmento': null } },
  { id: 806, referencia: 'CHA-1058', titulo: 'Assinatura digital não retorna o documento', valores: { 'item.chamados.prioridade_validada': 'urgente', 'item.chamados.tipo_validado': 'bug', 'item.chamados.origem': 'cliente', 'item.chamados.horas_estimadas': 8, 'item.chamados.cliente.tier': 'vip3', 'item.chamados.cliente.segmento': 'juridico' } },
]

/** Uma parcela da explicação da pontuação: a regra atendida e o peso. */
export interface Parcela {
  caminho: string[]
  opcoes?: Opcao[]
  operador: Operador
  valor: Regra['valor']
  peso: number
}

/**
 * INVENTADO PELO PROTÓTIPO: a memória do cálculo, gravada na criação da
 * tarefa. O `Task` não tem esse campo; no produto ela caberia em `meta`.
 */
export interface MemoriaDaPontuacao {
  origem: 'regras-do-workspace' | 'regras-do-fluxo' | 'manual' | 'numero-do-fluxo'
  base: number
  parcelas: Parcela[]
  /** Quando o piso, o teto ou o mínimo de 0 mudou o total. */
  ajuste?: { tipo: 'piso' | 'teto' | 'zero', de: number }
  /** Nome do fluxo, quando a tarefa nasceu de um. */
  fluxo?: string
}

/**
 * A Tarefa Rápida do protótipo inteiro: a pontuação e a regra de bloqueio leem a mesma lista.
 * `familia` separa da Tarefa Programada na aba Tarefas do item; `archived` e `deleted` são as marcas de
 * arquivar e de lixeira (`deleted_at`) do `Task`.
 */
export interface TarefaRapida extends Pick<Task, 'id' | 'reference' | 'name' | 'status' | 'priority' | 'points' | 'type'> {
  familia: 'rapida'
  archived?: boolean
  deleted?: boolean
  description: string
  /** `due_date` do schema, como `AAAA-MM-DD`. */
  due_date: string | null
  created_at: string
  assigned_to: number | null
  /** `item` do schema: o id do chamado ou da demanda ligada. */
  item: number | null
  /** INVENTADO: ver `MemoriaDaPontuacao`. */
  pontuacao: MemoriaDaPontuacao | null
}

let proximoId = 23140
export const novoId = () => proximoId++
export function novaReferencia(): string {
  return `${(proximoId * 7919).toString(16)}C4E1F07B3D5A28C6E9F1B4D7A0C3E5`.slice(0, 32).toUpperCase()
}

/** Os valores que uma regra do workspace enxerga numa tarefa: os dela e os do item ligado. */
export function valoresDaTarefa(t: Pick<TarefaRapida, 'priority' | 'assigned_to' | 'due_date' | 'item'>): Record<string, string | number | null> {
  const chamado = chamados.find(c => c.id === t.item)
  return {
    'tarefa.prioridade': t.priority,
    'tarefa.responsavel': t.assigned_to === null ? null : String(t.assigned_to),
    'tarefa.vencimento': t.due_date,
    ...(chamado?.valores ?? {}),
  }
}

/** Os valores que o gatilho do fluxo entrega, a partir do chamado. */
export function valoresDoFluxo(chamado: Chamado): Record<string, string | number | null> {
  return Object.fromEntries(Object.entries(chamado.valores).map(([k, v]) => [k.replace('item.chamados.', 'fluxo.chamado.'), v]))
}

type Semente = Omit<TarefaRapida, 'points' | 'pontuacao' | 'familia' | 'type'> & (
  | { origem: 'regras-do-workspace' }
  | { origem: 'regras-do-fluxo', fluxo: string }
  | { origem: 'manual', pontos: number }
  | { origem: 'numero-do-fluxo', fluxo: string, pontos: number }
  | { origem: 'antes' }
)

const sementes: Semente[] = [
  { id: 23101, reference: '7F3A91C2E4B84D0FA6C15E2B9D8F7A10', name: 'Corrigir o acesso negado ao painel financeiro', description: 'Cliente sem acesso desde a atualização de ontem. Conferir as permissões do cargo.', status: 'pending', priority: 'urgent', due_date: '2026-12-04', created_at: '2026-12-03T09:12:00', assigned_to: 1, item: 801, origem: 'regras-do-fluxo', fluxo: 'Triagem de chamados' },
  { id: 23102, reference: '2B8E47D1C9A04F6E8B37D2A1C5F9E086', name: 'Refazer os totais do relatório de contratos', description: 'A soma da coluna Valor não bate com a planilha do cliente.', status: 'working', priority: 'high', due_date: '2026-12-08', created_at: '2026-12-02T14:40:00', assigned_to: 2, item: 802, origem: 'regras-do-workspace' },
  { id: 23103, reference: 'C41D9E8A7B2F4C05A9E36B1D8C7F2E43', name: 'Estudar o novo filtro da agenda', description: 'Levantar o que o cliente usa hoje e propor o filtro.', status: 'pending', priority: 'low', due_date: '2026-12-19', created_at: '2026-12-01T10:05:00', assigned_to: 3, item: 803, origem: 'regras-do-workspace' },
  { id: 23104, reference: '9E6F2A1D4C8B47E3B5A09D2E1F6C8A74', name: 'Responder a dúvida sobre permissão de cargos', description: 'Enviar o passo a passo da documentação com o print da tela de cargos.', status: 'completed', priority: 'normal', due_date: '2026-12-02', created_at: '2026-11-30T16:20:00', assigned_to: 4, item: 804, origem: 'regras-do-workspace' },
  { id: 23105, reference: '5A0C8E3F1B9D42A6C7E48F1A2D3B9C65', name: 'Ajustar o fluxo de aprovação interno', description: 'Pedido do time financeiro. Não é chamado de cliente.', status: 'blocked', priority: 'normal', due_date: '2026-12-10', created_at: '2026-12-02T11:00:00', assigned_to: 1, item: 805, origem: 'regras-do-workspace' },
  { id: 23106, reference: 'E8B1D6C4A2F04E97D3C51A8B6E2F0D19', name: 'Investigar o retorno da assinatura digital', description: 'O documento assinado não volta para o item. Reproduzir no develop antes de abrir o bug.', status: 'working', priority: 'urgent', due_date: '2026-12-05', created_at: '2026-12-04T08:30:00', assigned_to: 3, item: 806, origem: 'regras-do-workspace' },
  { id: 23107, reference: '1D7C3A9E5F2B48C0A6D94E3B7C1F5A82', name: 'Preparar a pauta da reunião de produto', description: 'Juntar os pontos abertos da semana.', status: 'pending', priority: 'normal', due_date: '2026-12-09', created_at: '2026-12-04T17:45:00', assigned_to: 2, item: null, origem: 'regras-do-workspace' },
  { id: 23108, reference: 'B3F9E2C7D1A54B86E0C27F9D4A1B6E38', name: 'Revisar as notas da release de dezembro', description: 'Conferir os 3 idiomas antes da publicação.', status: 'pending', priority: 'high', due_date: '2026-12-11', created_at: '2026-11-28T09:00:00', assigned_to: 4, item: null, origem: 'manual', pontos: 5 },
  { id: 23109, reference: '6C2A8F4E1D9B43A7C5E80B2D6F3A9C17', name: 'Atualizar o tutorial de prazo final', description: 'Regravar os steps com a tela nova.', status: 'working', priority: 'normal', due_date: null, created_at: '2026-11-20T13:15:00', assigned_to: null, item: null, origem: 'numero-do-fluxo', fluxo: 'Rotina de documentação', pontos: 3 },
  { id: 23110, reference: 'F0E4B7A2C8D14F39B6A52E8C1D7F4B90', name: 'Conferir o cadastro de fornecedores antigos', description: 'Tarefa criada antes das regras de pontuação.', status: 'pending', priority: 'low', due_date: null, created_at: '2026-10-14T10:00:00', assigned_to: null, item: null, origem: 'antes' },
  { id: 23111, reference: 'A7D2C9E4F1B84A63C0E95D7B2F8A1C46', name: 'Validar o orçamento do projeto de integração com o time de engenharia', description: 'Conferir as horas previstas e devolver a planilha revisada ao comercial.', status: 'completed', priority: 'high', due_date: '2026-12-01', created_at: '2026-11-26T15:30:00', assigned_to: 1, item: null, origem: 'manual', pontos: 8 },
]

export function tarefasIniciais(): TarefaRapida[] {
  const doWorkspace = regrasDoWorkspaceIniciais()
  const doNo = regrasDoNoIniciais()
  return sementes.map((s) => {
    const { origem, ...base } = s as Semente & Record<string, unknown>
    const tarefa = { familia: 'rapida', type: 'generic', ...base } as Omit<TarefaRapida, 'points' | 'pontuacao'>
    delete (tarefa as Record<string, unknown>).fluxo
    delete (tarefa as Record<string, unknown>).pontos
    if (s.origem === 'regras-do-workspace') {
      const r = calcular(doWorkspace, valoresDaTarefa(s))
      return { ...tarefa, points: r.total, pontuacao: { origem: s.origem, ...r.memoria } }
    }
    if (s.origem === 'regras-do-fluxo') {
      const r = calcular(doNo, valoresDoFluxo(chamados.find(c => c.id === s.item)!))
      return { ...tarefa, points: r.total, pontuacao: { origem: s.origem, fluxo: s.fluxo, ...r.memoria } }
    }
    if (s.origem === 'manual')
      return { ...tarefa, points: s.pontos, pontuacao: { origem: 'manual', base: 0, parcelas: [] } }
    if (s.origem === 'numero-do-fluxo')
      return { ...tarefa, points: s.pontos, pontuacao: { origem: 'numero-do-fluxo', fluxo: s.fluxo, base: 0, parcelas: [] } }
    return { ...tarefa, points: 0, pontuacao: null }
  })
}
