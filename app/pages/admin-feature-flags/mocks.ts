/**
 * Dado do protótipo admin-feature-flags. Tudo inventado, salvo o nome e a chave das flags.
 *
 * - As 10 flags de hoje vêm do seed do back (plugin en-features, develop de 2026-12-02): chave, nome,
 *   status, risco e data de criação como estão. As regras de cada uma (valor no ambiente e os níveis que
 *   mudam a flag) foram escolhidas para a tela mostrar as combinações do esquema de regras: só o
 *   ambiente, ambiente e workspace, ambiente e usuário, e os 3 níveis.
 * - A flag do timesheet é a que vai nascer com os cards do timesheet: a chave é suposição.
 * - A "Nova Tela de Login" (id 12) é inventada: é a flag que já saiu do código.
 * - Tipo e datas (rodada 5) são inventados, escolhidos para mostrar cada caso: lançamento, mudança que
 *   exige ação no mês 2, teste com usuários, operação, prazo vencido e flag fora do código.
 * - Workspaces, pessoas e e-mails são inventados. Nenhum dado de cliente.
 */
import type { Workspace } from '@be-enlighten/enspace-sdk-schemas'

/* -------------------------------------------------------------------------- *
 * Flag                                                                        *
 * -------------------------------------------------------------------------- */

/**
 * O `enspace-sdk-schemas` não tem a entidade Feature: ela só existe no admin. A forma copia o modelo
 * `en_features` do back (feature.settings.json) e o tipo `Feature` do en-admin.
 */
export type StatusDaFlag = 'alpha' | 'beta' | 'experimental' | 'stable'
export type RiscoDaFlag = 'low' | 'medium' | 'high'
/**
 * NOVO: os níveis que podem mudar o valor da flag além do ambiente. Derivado de `porWorkspace` e
 * `porUsuario`; é o que a tela mostra e filtra.
 */
export type Niveis = 'nenhum' | 'workspace' | 'usuario' | 'ambos'
/** NOVO (pedido da redatora): o porte da funcionalidade. */
export type Porte = 'large' | 'medium' | 'small'
/**
 * NOVO (rodada 5): o tipo da flag, da pesquisa de deploy contínuo (2026-11-24). Diz que datas a flag tem
 * e quando ela sai do código. A operação fica no código, sem data.
 */
export type TipoDaFlag = 'lancamento' | 'exigeAcao' | 'beta' | 'operacao'

export interface Flag {
  id: number
  key: string
  name: string
  description: string
  icon: string // no produto é Iconify de várias coleções (carbon, solar); aqui, o lucide mais próximo
  status: StatusDaFlag
  risk: RiscoDaFlag
  docs_url: string
  /** Com `porUsuario`: o valor de quem ainda não escolheu ("Começa ligada"). Sem `porUsuario`, não vale. */
  default_value: boolean
  created_at: string
  /** NOVO: o valor no ambiente, que produtos define. Substitui `enabled` e `hidden`. */
  ambiente: boolean
  /** NOVO: o valor de cada workspace da lista, definido no admin, vence o do ambiente. */
  porWorkspace: boolean
  /** NOVO: onde a flag fica ligada, cada usuário liga ou desliga para si na tela de funcionalidades. */
  porUsuario: boolean
  /** NOVO: porte. */
  porte: Porte
  /** NOVO: data e hora em que o ambiente passa a Ligada sozinho (parte 5), ISO com o fuso de Brasília. */
  virada: string | null
  /** NOVO (rodada 5): o tipo da flag. */
  tipo: TipoDaFlag
  /** NOVO (rodada 5), só na mudança que exige ação: o dia do aviso ao cliente (começa o mês opcional). AAAA-MM-DD. */
  avisoEm: string | null
  /** NOVO (rodada 5), só na mudança que exige ação: o dia em que fica obrigatória ("Agir até"). AAAA-MM-DD. */
  obrigatoriaEm: string | null
  /** NOVO (rodada 5): o prazo para a engenharia tirar a flag do código. Sem valor na operação. AAAA-MM-DD. */
  sairDoCodigoAte: string | null
  /**
   * NOVO (rodada 5): o dia em que a chave saiu do código. O back marca, quando a chave some da lista de
   * flags que o código declara; o admin só lê. A flag fica no admin, só para leitura.
   */
  foraDoCodigoEm: string | null
}

/** Os campos da rodada 5, para as flags que não usam todos. */
const semDatas = { avisoEm: null, obrigatoriaEm: null, sairDoCodigoAte: null, foraDoCodigoEm: null }

const DOCS = 'https://docs.enspace.io/{language}/docs/user/lab'

export const flagsIniciais: Flag[] = [
  {
    // Inventada (não está no seed): a flag que já saiu do código, para mostrar como ela fica no admin.
    id: 12, key: 'new_login_screen', name: 'Nova Tela de Login', icon: 'i-lucide-log-in',
    description: 'Entre no ENSPACE pela tela de login nova, com acesso por SSO na primeira tela.',
    status: 'stable', risk: 'medium', docs_url: DOCS, default_value: false, created_at: '2026-03-10T09:00:00-03:00',
    ambiente: true, porWorkspace: false, porUsuario: false, porte: 'medium', virada: null,
    tipo: 'lancamento', ...semDatas, sairDoCodigoAte: '2026-10-31', foraDoCodigoEm: '2026-10-28',
  },
  {
    id: 11, key: 'timesheet', name: 'Timesheet', icon: 'i-lucide-clock',
    description: 'Lançamento de horas por tarefa e projeto, com envio para aprovação do gestor.',
    status: 'beta', risk: 'medium', docs_url: DOCS, default_value: false, created_at: '2026-11-28T14:10:00-03:00',
    ambiente: false, porWorkspace: true, porUsuario: false, porte: 'large', virada: '2027-01-15T09:00',
    tipo: 'lancamento', ...semDatas, sairDoCodigoAte: '2027-02-15',
  },
  {
    id: 10, key: 'editor_ai_beni', name: 'BENI nos Campos HTML', icon: 'i-lucide-sparkles',
    description: 'Troque a IA atual dos campos HTML pelo BENI: peça para escrever, revisar ou ajustar o texto e aceite, ajuste ou descarte a proposta.',
    status: 'beta', risk: 'low', docs_url: DOCS, default_value: false, created_at: '2026-11-22T10:02:00-03:00',
    ambiente: true, porWorkspace: false, porUsuario: true, porte: 'medium', virada: null,
    tipo: 'beta', ...semDatas, sairDoCodigoAte: '2027-03-31',
  },
  {
    id: 9, key: 'new_c_flow_item_tasks_view', name: 'Nova Visualização de Tarefas do C-Flow', icon: 'i-lucide-clipboard-check',
    description: 'Experimente a nova interface de visualização de tarefas do C-Flow com melhor performance, filtros avançados e experiência aprimorada.',
    status: 'beta', risk: 'low', docs_url: DOCS, default_value: false, created_at: '2026-07-24T17:04:09-03:00',
    ambiente: true, porWorkspace: false, porUsuario: true, porte: 'small', virada: null,
    tipo: 'beta', ...semDatas, sairDoCodigoAte: '2027-01-29',
  },
  {
    id: 8, key: 'new_item_view', name: 'Nova Visualização de Itens', icon: 'i-lucide-layout-list',
    description: 'Experimente a nova interface de visualização de registros com melhor performance, filtros avançados e experiência aprimorada.',
    status: 'beta', risk: 'low', docs_url: DOCS, default_value: true, created_at: '2026-06-25T11:20:00-03:00',
    ambiente: true, porWorkspace: true, porUsuario: false, porte: 'medium', virada: null,
    tipo: 'exigeAcao', ...semDatas, avisoEm: '2026-11-02', obrigatoriaEm: '2027-01-04', sairDoCodigoAte: '2027-02-01',
  },
  {
    id: 7, key: 'releases_screen', name: 'Nova Tela de Releases', icon: 'i-lucide-git-branch',
    description: 'Teste a nova tela de Releases, permitindo acompanhar novidades, melhorias, correções e versões disponibilizadas na plataforma.',
    status: 'stable', risk: 'low', docs_url: DOCS, default_value: false, created_at: '2026-06-02T09:00:00-03:00',
    ambiente: true, porWorkspace: false, porUsuario: false, porte: 'small', virada: null,
    tipo: 'lancamento', ...semDatas, sairDoCodigoAte: '2026-11-20',
  },
  {
    id: 6, key: 'credentials_screen', name: 'Nova Tela de Credenciais', icon: 'i-lucide-key-round',
    description: 'Teste a nova tela de Credenciais, permitindo cadastrar e gerenciar credenciais reutilizáveis, como Bearer Token, Basic Auth e API Key, para utilização em integrações e automações.',
    status: 'stable', risk: 'medium', docs_url: DOCS, default_value: false, created_at: '2026-06-02T09:00:00-03:00',
    ambiente: false, porWorkspace: false, porUsuario: false, porte: 'medium', virada: null,
    tipo: 'lancamento', ...semDatas,
  },
  {
    id: 5, key: 'logs_screen', name: 'Nova Tela de Logs', icon: 'i-lucide-activity',
    description: 'Teste a nova tela de Logs, permitindo visualizar o histórico de ações dos usuários, incluindo alterações realizadas e eventos registrados no sistema.',
    status: 'stable', risk: 'medium', docs_url: DOCS, default_value: false, created_at: '2026-06-02T09:00:00-03:00',
    ambiente: false, porWorkspace: false, porUsuario: false, porte: 'small', virada: null,
    tipo: 'lancamento', ...semDatas,
  },
  {
    id: 4, key: 'ai_agents_screen', name: 'Nova Tela de Agentes de IA', icon: 'i-lucide-cpu',
    description: 'Teste a nova experiência da tela de Agentes de IA com interface aprimorada e novos recursos de gerenciamento.',
    status: 'stable', risk: 'medium', docs_url: DOCS, default_value: false, created_at: '2026-06-02T09:00:00-03:00',
    ambiente: false, porWorkspace: false, porUsuario: false, porte: 'large', virada: null,
    tipo: 'operacao', ...semDatas,
  },
  {
    id: 3, key: 'workflow_dash_v2', name: 'Novo Dashboard de Workflows', icon: 'i-lucide-layout-dashboard',
    description: 'Acompanhe as execuções dos workflows num painel novo, com filtros por período e por status.',
    status: 'beta', risk: 'medium', docs_url: DOCS, default_value: true, created_at: '2026-05-14T15:30:00-03:00',
    ambiente: true, porWorkspace: false, porUsuario: true, porte: 'medium', virada: null,
    tipo: 'beta', ...semDatas, sairDoCodigoAte: '2027-02-26',
  },
  {
    id: 2, key: 'workflow_editor_v2', name: 'Novo Editor de Workflows', icon: 'i-lucide-workflow',
    description: 'Monte workflows no editor novo, com nós arrastáveis, versões e teste da execução.',
    status: 'beta', risk: 'medium', docs_url: DOCS, default_value: true, created_at: '2026-05-14T15:30:00-03:00',
    ambiente: false, porWorkspace: true, porUsuario: true, porte: 'large', virada: null,
    tipo: 'beta', ...semDatas,
  },
  {
    id: 1, key: 'new_entity_listing', name: 'Nova Listagem de Registros', icon: 'i-lucide-list',
    description: 'Experimente a nova interface de listagem com melhor performance e novos filtros avançados.',
    status: 'beta', risk: 'low', docs_url: DOCS, default_value: false, created_at: '2026-04-30T10:00:00-03:00',
    ambiente: true, porWorkspace: false, porUsuario: true, porte: 'medium', virada: null,
    tipo: 'beta', ...semDatas, sairDoCodigoAte: '2027-01-15',
  },
]

/* -------------------------------------------------------------------------- *
 * Workspaces do ambiente                                                      *
 * -------------------------------------------------------------------------- */

type WorkspaceDoAdmin = Pick<Workspace, 'id' | 'name' | 'reference' | 'status' | 'description' | 'icon' | 'members_count'> & {
  created_at: string // no schema é Date; aqui fica em texto para o mock ser escrito à mão
  owner: string // vem de outra rota no admin (/api/workspaces/:id/members?type=owner)
  credits: number // vem da carteira (/api/wallets)
}

function ws(id: number, name: string, reference: string, members: number, created: string, extra: Partial<WorkspaceDoAdmin> = {}): WorkspaceDoAdmin {
  return {
    id, name, reference, status: 'active', description: null, icon: 'i-lucide-briefcase', members_count: members,
    created_at: created, owner: `owner@${reference}.exemplo.com.br`, credits: 1000 + (id * 37) % 4000, ...extra,
  }
}

export const workspaces: WorkspaceDoAdmin[] = [
  ws(1, 'ENSPACE Interno', 'enspace-interno', 48, '2024-02-10T09:00:00-03:00', { icon: 'i-lucide-rocket', description: 'Workspace da equipe ENSPACE' }),
  ws(2, 'Cliente Piloto', 'cliente-piloto', 23, '2025-03-18T10:00:00-03:00', { icon: 'i-lucide-flag', description: 'Piloto do timesheet' }),
  ws(3, 'Cliente B', 'cliente-b', 15, '2025-05-02T14:00:00-03:00'),
  ws(4, 'Cliente A', 'cliente-a', 61, '2024-08-21T08:30:00-03:00'),
  ws(5, 'Construtora Horizonte', 'horizonte-obras', 112, '2024-11-05T09:12:00-03:00', { icon: 'i-lucide-hard-hat' }),
  ws(6, 'Vale Verde Agronegócios', 'vale-verde', 37, '2025-01-14T16:40:00-03:00', { icon: 'i-lucide-sprout' }),
  ws(7, 'Instituto Aurora de Pesquisa Clínica e Desenvolvimento Tecnológico', 'aurora-pesquisa', 9, '2025-07-30T11:00:00-03:00', { icon: 'i-lucide-flask-conical' }),
  ws(8, 'Logística Rota Sul', 'rota-sul', 74, '2024-09-09T13:25:00-03:00', { icon: 'i-lucide-truck' }),
  ws(9, 'Seguradora Atlântica', 'atlantica-seguros', 203, '2023-12-01T09:00:00-03:00', { icon: 'i-lucide-shield' }),
  ws(10, 'Escritório Moura e Lima', 'moura-lima', 18, '2025-02-27T17:05:00-03:00', { icon: 'i-lucide-scale' }),
  ws(11, 'Hospital Santa Clara', 'santa-clara', 156, '2024-04-16T07:50:00-03:00', { icon: 'i-lucide-hospital' }),
  ws(12, 'Energia Solar Nordeste', 'solar-nordeste', 42, '2025-06-11T10:10:00-03:00', { icon: 'i-lucide-sun' }),
  ws(13, 'Rede Farma Popular', 'farma-popular', 89, '2024-10-03T15:00:00-03:00', { icon: 'i-lucide-pill' }),
  ws(14, 'Cooperativa Campo Forte', 'campo-forte', 27, '2025-08-19T09:45:00-03:00', { icon: 'i-lucide-wheat' }),
  ws(15, 'Têxtil Fio de Ouro', 'fio-de-ouro', 33, '2025-04-07T08:00:00-03:00', { icon: 'i-lucide-shirt' }),
  ws(16, 'Banco Comunitário Integra', 'integra-banco', 64, '2024-06-28T12:00:00-03:00', { icon: 'i-lucide-landmark' }),
  ws(17, 'Escola Nova Geração', 'nova-geracao', 51, '2025-02-03T07:30:00-03:00', { icon: 'i-lucide-graduation-cap' }),
  ws(18, 'Mineração Serra Alta', 'serra-alta', 98, '2024-03-22T06:40:00-03:00', { icon: 'i-lucide-mountain' }),
  ws(19, 'Transportes Litoral', 'transportes-litoral', 46, '2025-09-15T14:20:00-03:00', { icon: 'i-lucide-bus' }),
  ws(20, 'Alimentos Bom Prato', 'bom-prato', 71, '2024-12-12T10:00:00-03:00', { icon: 'i-lucide-utensils' }),
  ws(21, 'Consultoria Prisma', 'prisma-consultoria', 12, '2025-10-08T16:00:00-03:00', { icon: 'i-lucide-triangle' }),
  ws(22, 'Clínica Sorriso Pleno', 'sorriso-pleno', 8, '2025-11-01T09:00:00-03:00', { icon: 'i-lucide-smile' }),
  ws(23, 'Imobiliária Porto do Sul', 'porto-sul-imoveis', 25, '2025-03-30T11:30:00-03:00', { icon: 'i-lucide-house' }),
  ws(24, 'Metalúrgica Aço Forte', 'aco-forte', 133, '2024-01-19T07:00:00-03:00', { icon: 'i-lucide-factory' }),
  ws(25, 'Agência Pixel e Papel', 'pixel-papel', 14, '2025-07-02T15:15:00-03:00', { icon: 'i-lucide-palette' }),
  ws(26, 'Prefeitura de Vila Bonita', 'vila-bonita', 210, '2024-05-06T08:00:00-03:00', { icon: 'i-lucide-building-2' }),
  ws(27, 'Laboratório Vida Plena', 'vida-plena-lab', 39, '2025-01-28T13:00:00-03:00', { icon: 'i-lucide-microscope' }),
  ws(28, 'Hotel Mar Azul', 'mar-azul', 22, '2025-12-01T10:00:00-03:00', { icon: 'i-lucide-hotel' }),
  ws(29, 'Distribuidora Norte Sul', 'norte-sul', 57, '2024-07-17T09:30:00-03:00', { icon: 'i-lucide-package' }),
  ws(30, 'Teste de carga (não usar)', 'teste-carga', 1, '2026-01-09T18:00:00-03:00', { status: 'inactive', icon: 'i-lucide-flask-round' }),
  ws(31, 'Startup Órbita', 'orbita', 6, '2026-03-12T11:00:00-03:00', { icon: 'i-lucide-orbit' }),
  ws(32, 'Construções Ponte Firme', 'ponte-firme', 44, '2025-05-20T08:10:00-03:00', { icon: 'i-lucide-construction' }),
  ws(33, 'Clube Atlético Estrela', 'estrela-clube', 19, '2025-08-05T19:00:00-03:00', { icon: 'i-lucide-star' }),
  ws(34, 'Editora Página Viva', 'pagina-viva', 11, '2025-10-22T14:00:00-03:00', { icon: 'i-lucide-book-open' }),
  ws(35, 'Fundação Raízes', 'fundacao-raizes', 30, '2025-04-25T09:00:00-03:00', { icon: 'i-lucide-tree-pine' }),
  ws(36, 'Conta bloqueada por inadimplência', 'bloqueada-exemplo', 4, '2024-11-30T10:00:00-03:00', { status: 'blocked', icon: 'i-lucide-lock' }),
]

/* -------------------------------------------------------------------------- *
 * Lista de workspaces de cada flag (NOVO, RF002)                              *
 * -------------------------------------------------------------------------- */

export interface WorkspaceNaFlag {
  flagId: number
  workspaceId: number
  ligada: boolean
  incluidoEm: string
  incluidoPor: string
}

export const listaInicial: WorkspaceNaFlag[] = [
  { flagId: 11, workspaceId: 1, ligada: true, incluidoEm: '2026-11-28T15:02:00-03:00', incluidoPor: 'Bruna Tavares' },
  { flagId: 11, workspaceId: 2, ligada: true, incluidoEm: '2026-12-01T10:40:00-03:00', incluidoPor: 'Bruna Tavares' },
  { flagId: 2, workspaceId: 1, ligada: true, incluidoEm: '2026-05-20T09:00:00-03:00', incluidoPor: 'Rafael Nunes' },
  { flagId: 2, workspaceId: 5, ligada: true, incluidoEm: '2026-08-11T14:15:00-03:00', incluidoPor: 'Rafael Nunes' },
  { flagId: 2, workspaceId: 9, ligada: false, incluidoEm: '2026-09-02T16:30:00-03:00', incluidoPor: 'Bruna Tavares' },
  /* Rodada 6: a flag 2 com 8 workspaces, para o "+N" e o popover da coluna Workspaces aparecerem. */
  { flagId: 2, workspaceId: 11, ligada: true, incluidoEm: '2026-09-10T10:00:00-03:00', incluidoPor: 'Rafael Nunes' },
  { flagId: 2, workspaceId: 13, ligada: true, incluidoEm: '2026-09-10T10:00:00-03:00', incluidoPor: 'Rafael Nunes' },
  { flagId: 2, workspaceId: 16, ligada: true, incluidoEm: '2026-09-10T10:00:00-03:00', incluidoPor: 'Rafael Nunes' },
  { flagId: 2, workspaceId: 24, ligada: true, incluidoEm: '2026-10-05T15:20:00-03:00', incluidoPor: 'Bruna Tavares' },
  { flagId: 2, workspaceId: 18, ligada: false, incluidoEm: '2026-10-05T15:22:00-03:00', incluidoPor: 'Bruna Tavares' },
  { flagId: 8, workspaceId: 26, ligada: false, incluidoEm: '2026-11-18T08:45:00-03:00', incluidoPor: 'Bruna Tavares' },
]

/* -------------------------------------------------------------------------- *
 * Histórico (NOVO, parte 4)                                                   *
 * -------------------------------------------------------------------------- */

export type Nivel = 'ambiente' | 'workspace' | 'usuario'

export interface Registro {
  id: number
  flagId: number
  quando: string
  quem: string // "Sistema" na criação pelo deploy; "Admin de ambientes" no valor no ambiente e na data de virada
  nivel: Nivel
  /** O que mudou: valor no ambiente, níveis, valor inicial, data de virada, porte, tipo, datas do lançamento ou saída do código (ambiente); a referência (workspace); o e-mail (usuário). */
  alvo: string
  antes: string | null // chave de texto ou valor livre; null = "fora da lista" ou "sem valor"
  depois: string | null
  /** Rodada 11: registros de uma ação só (vários workspaces incluídos, a lista que sai com o nível). */
  lote?: number
}

/* Os valores de antes e depois são chaves do dicionário (ambiente.on, niveis.workspace, ws.ligada...) ou texto livre. */
export const historicoInicial: Registro[] = [
  { id: 1, flagId: 11, quando: '2026-11-28T14:10:00-03:00', quem: 'Sistema', nivel: 'ambiente', alvo: 'alvo.ambiente', antes: null, depois: 'ambiente.off' },
  { id: 2, flagId: 11, quando: '2026-11-28T14:58:00-03:00', quem: 'Bruna Tavares', nivel: 'ambiente', alvo: 'alvo.niveis', antes: 'niveis.nenhum', depois: 'niveis.workspace' },
  { id: 3, flagId: 11, quando: '2026-11-28T15:02:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'enspace-interno', antes: null, depois: 'ws.ligada' },
  { id: 4, flagId: 11, quando: '2026-11-30T09:12:00-03:00', quem: 'Rafael Nunes', nivel: 'usuario', alvo: 'caio.mendes@exemplo.com.br', antes: null, depois: 'pref.forcadaLigada' },
  { id: 5, flagId: 11, quando: '2026-12-01T10:40:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'cliente-piloto', antes: null, depois: 'ws.ligada', lote: 2 },
  { id: 6, flagId: 11, quando: '2026-12-01T10:40:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'cliente-b', antes: null, depois: 'ws.ligada', lote: 2 },
  { id: 7, flagId: 11, quando: '2026-12-01T16:05:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'cliente-b', antes: 'ws.ligada', depois: 'ws.desligada' },
  { id: 8, flagId: 11, quando: '2026-12-01T16:07:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'cliente-b', antes: 'ws.desligada', depois: null },
  { id: 9, flagId: 11, quando: '2026-12-02T09:30:00-03:00', quem: 'Admin de ambientes', nivel: 'ambiente', alvo: 'alvo.virada', antes: null, depois: '2027-01-15T09:00' },
  { id: 10, flagId: 8, quando: '2026-06-25T11:20:00-03:00', quem: 'Sistema', nivel: 'ambiente', alvo: 'alvo.ambiente', antes: null, depois: 'ambiente.off' },
  { id: 16, flagId: 8, quando: '2026-12-01T09:00:00-03:00', quem: 'Admin de ambientes', nivel: 'ambiente', alvo: 'alvo.ambiente', antes: 'ambiente.off', depois: 'ambiente.on' },
  { id: 11, flagId: 8, quando: '2026-06-25T11:20:00-03:00', quem: 'Sistema', nivel: 'ambiente', alvo: 'alvo.niveis', antes: null, depois: 'niveis.usuario' },
  { id: 12, flagId: 8, quando: '2026-11-17T09:00:00-03:00', quem: 'Rafael Nunes', nivel: 'ambiente', alvo: 'alvo.niveis', antes: 'niveis.usuario', depois: 'niveis.workspace' },
  { id: 13, flagId: 8, quando: '2026-11-18T08:45:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'vila-bonita', antes: null, depois: 'ws.desligada' },
  { id: 14, flagId: 2, quando: '2026-05-14T15:30:00-03:00', quem: 'Sistema', nivel: 'ambiente', alvo: 'alvo.niveis', antes: null, depois: 'niveis.ambos' },
  { id: 15, flagId: 2, quando: '2026-09-02T16:30:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'atlantica-seguros', antes: null, depois: 'ws.desligada' },
  { id: 17, flagId: 8, quando: '2026-10-20T14:00:00-03:00', quem: 'Rafael Nunes', nivel: 'ambiente', alvo: 'alvo.tipo', antes: 'tipo.beta', depois: 'tipo.exigeAcao' },
  { id: 18, flagId: 12, quando: '2026-03-10T09:00:00-03:00', quem: 'Sistema', nivel: 'ambiente', alvo: 'alvo.ambiente', antes: null, depois: 'ambiente.off' },
  { id: 19, flagId: 12, quando: '2026-10-01T09:00:00-03:00', quem: 'Admin de ambientes', nivel: 'ambiente', alvo: 'alvo.ambiente', antes: 'ambiente.off', depois: 'ambiente.on' },
  { id: 20, flagId: 12, quando: '2026-10-28T18:20:00-03:00', quem: 'Sistema', nivel: 'ambiente', alvo: 'alvo.foraDoCodigo', antes: null, depois: '2026-10-28' },
  /*
   * Rodada 11: a flag 5 deixou de mudar por workspace, e os 2 workspaces saíram da lista junto (lote 1).
   * A flag 11 recebeu 2 workspaces de uma vez (lote 2, nos registros 5 e 6), para a linha do tempo mostrar a ação agrupada.
   */
  { id: 21, flagId: 5, quando: '2026-06-02T09:00:00-03:00', quem: 'Sistema', nivel: 'ambiente', alvo: 'alvo.ambiente', antes: null, depois: 'ambiente.off' },
  { id: 22, flagId: 5, quando: '2026-06-02T09:00:00-03:00', quem: 'Sistema', nivel: 'ambiente', alvo: 'alvo.niveis', antes: null, depois: 'niveis.workspace' },
  { id: 23, flagId: 5, quando: '2026-06-03T10:00:00-03:00', quem: 'Rafael Nunes', nivel: 'workspace', alvo: 'enspace-interno', antes: null, depois: 'ws.ligada' },
  { id: 24, flagId: 5, quando: '2026-10-14T11:00:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'cliente-piloto', antes: null, depois: 'ws.ligada' },
  { id: 25, flagId: 5, quando: '2026-11-26T17:40:00-03:00', quem: 'Bruna Tavares', nivel: 'ambiente', alvo: 'alvo.niveis', antes: 'niveis.workspace', depois: 'niveis.nenhum', lote: 1 },
  { id: 26, flagId: 5, quando: '2026-11-26T17:40:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'cliente-piloto', antes: 'ws.ligada', depois: null, lote: 1 },
  { id: 27, flagId: 5, quando: '2026-11-26T17:40:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'enspace-interno', antes: 'ws.ligada', depois: null, lote: 1 },
  /* A flag 2: o histórico das inclusões da lista dela, com os 3 workspaces de 10/09 numa ação só (lote 3) e Serra Alta ligada e depois desligada. */
  { id: 28, flagId: 2, quando: '2026-05-14T15:30:00-03:00', quem: 'Sistema', nivel: 'ambiente', alvo: 'alvo.ambiente', antes: null, depois: 'ambiente.off' },
  { id: 29, flagId: 2, quando: '2026-05-20T09:00:00-03:00', quem: 'Rafael Nunes', nivel: 'workspace', alvo: 'enspace-interno', antes: null, depois: 'ws.ligada' },
  { id: 30, flagId: 2, quando: '2026-08-11T14:15:00-03:00', quem: 'Rafael Nunes', nivel: 'workspace', alvo: 'horizonte-obras', antes: null, depois: 'ws.ligada' },
  { id: 31, flagId: 2, quando: '2026-09-10T10:00:00-03:00', quem: 'Rafael Nunes', nivel: 'workspace', alvo: 'santa-clara', antes: null, depois: 'ws.ligada', lote: 3 },
  { id: 32, flagId: 2, quando: '2026-09-10T10:00:00-03:00', quem: 'Rafael Nunes', nivel: 'workspace', alvo: 'farma-popular', antes: null, depois: 'ws.ligada', lote: 3 },
  { id: 33, flagId: 2, quando: '2026-09-10T10:00:00-03:00', quem: 'Rafael Nunes', nivel: 'workspace', alvo: 'integra-banco', antes: null, depois: 'ws.ligada', lote: 3 },
  { id: 34, flagId: 2, quando: '2026-10-05T15:20:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'aco-forte', antes: null, depois: 'ws.ligada' },
  { id: 35, flagId: 2, quando: '2026-10-05T15:22:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'serra-alta', antes: null, depois: 'ws.ligada' },
  { id: 36, flagId: 2, quando: '2026-10-06T09:10:00-03:00', quem: 'Bruna Tavares', nivel: 'workspace', alvo: 'serra-alta', antes: 'ws.ligada', depois: 'ws.desligada' },
]
