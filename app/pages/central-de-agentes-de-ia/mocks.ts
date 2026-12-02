/**
 * O dado do protótipo. Tudo fictício: empresa, pessoas, processos, valores.
 *
 * A estrutura do agente vem do `Agent` do enspace-sdk-schemas (nome, slug,
 * descrição, papel, abordagem, instruções, regras, estilo, modelo, tipo,
 * ferramentas, base de conhecimento, status, ícone, origem). Os campos que a
 * proposta acrescenta vêm marcados com PROPOSTA.
 *
 * O caso que guia o mock é um agente que monta respostas a ofícios judiciais a
 * partir das respostas aprovadas, num documento fixado do conhecimento. Nenhum texto, nome ou número de cliente real
 * entra aqui (regra 13): "Aurora Pagamentos" e os processos são inventados.
 */
import modelosProntos from './modelos-prontos.json'
import type { Agent } from '@be-enlighten/enspace-sdk-schemas'
import { ferramentas, pedeConfirmacaoPorPadrao } from './catalogo'

/* ────────────────────────────── Pessoas ────────────────────────────── */

/** `saiu`: a pessoa saiu do workspace; o agente dela fica sem dono (rodada 7). */
export interface Pessoa { id: number, nome: string, iniciais: string, cargo: string, saiu?: boolean }

export const pessoas: Pessoa[] = [
  { id: 1, nome: 'Renata Lopes', iniciais: 'RL', cargo: 'Coordenadora jurídica' },
  { id: 2, nome: 'Thiago Moreira', iniciais: 'TM', cargo: 'Analista de BPO' },
  { id: 3, nome: 'Juliana Prado', iniciais: 'JP', cargo: 'Analista de BPO' },
  { id: 4, nome: 'Carlos Eduardo Albuquerque de Vasconcellos', iniciais: 'CV', cargo: 'Gerente de operações' },
  { id: 5, nome: 'Marina Tavares', iniciais: 'MT', cargo: 'Administradora do workspace' },
  { id: 6, nome: 'Paulo Siqueira', iniciais: 'PS', cargo: 'Analista jurídico', saiu: true },
]

export const pessoaPorId = (id: number) => pessoas.find(p => p.id === id)!

/** Quem está usando o protótipo. */
export const EU = 5

/**
 * PROPOSTA: os cargos que têm a permissão "Gerenciar agentes" (`ai::agents`,
 * que já existe no develop). Nomes e contagens inventados.
 */
export const cargosQueGerenciamAgentes: { nome: string, pessoas: number }[] = [
  { nome: 'Coordenação jurídica', pessoas: 3 },
  { nome: 'Operações', pessoas: 5 },
]

export const cargos = ['Administrador', 'Coordenação jurídica', 'Analistas de BPO', 'Atendimento', 'Financeiro']
export const gruposDeMembros = ['Time de ofícios', 'Plantão de bloqueios', 'Diretoria']

/* ───────────────────────── Conhecimento ───────────────────────── */

/**
 * PROPOSTA (demanda 3, rodada 2): documento de conhecimento, no jeito do
 * Claude (instruções + arquivos). Mora no workspace (todos os agentes
 * consultam) ou no agente (só ele consulta).
 *
 * O que couber na capacidade do agente é lido inteiro em toda conversa; acima
 * disso, o agente lê inteiro só os fixados e busca nos outros os trechos de
 * cada pergunta (a busca é a `en-knowledge` que o servidor já tem).
 */
export interface ArquivoDeReferencia {
  id: string
  nome: string
  tipo: 'pdf' | 'docx' | 'xlsx' | 'texto'
  escopo: 'workspace' | 'agente'
  /** lido inteiro sempre, mesmo acima da capacidade */
  fixado: boolean
  /** em KB */
  tamanho: number
  paginas: number
  /** quanto do contexto o documento ocupa, em milhares de tokens */
  tokens: number
  enviadoEm: string
  enviadoPor: number
  versao: number
  /** só no tipo texto */
  texto?: string
}

export const arquivos: ArquivoDeReferencia[] = [
  // Do workspace
  { id: 'w1', nome: 'Glossário do workspace', tipo: 'texto', escopo: 'workspace', fixado: true, tamanho: 9, paginas: 3, tokens: 2, enviadoEm: '2026-11-03', enviadoPor: 1, versao: 4, texto: 'Item: cada registro de uma categoria.\nResponsável: quem responde pelo item na etapa atual.\nSLA: prazo da etapa, em dias úteis.' },
  { id: 'w2', nome: 'Política de atendimento ao cliente.pdf', tipo: 'pdf', escopo: 'workspace', fixado: false, tamanho: 248, paginas: 26, tokens: 21, enviadoEm: '2026-10-21', enviadoPor: 3, versao: 3 },
  { id: 'w3', nome: 'Normas internas de compras e contratos.docx', tipo: 'docx', escopo: 'workspace', fixado: false, tamanho: 402, paginas: 44, tokens: 48, enviadoEm: '2026-10-02', enviadoPor: 2, versao: 6 },
  { id: 'w4', nome: 'Tabela de alçadas de aprovação.xlsx', tipo: 'xlsx', escopo: 'workspace', fixado: true, tamanho: 38, paginas: 2, tokens: 4, enviadoEm: '2026-09-30', enviadoPor: 2, versao: 2 },
  // Dos agentes
  { id: 'a1', nome: 'Respostas prontas a ofícios v7.pdf', tipo: 'pdf', escopo: 'agente', fixado: true, tamanho: 412, paginas: 38, tokens: 52, enviadoEm: '2026-11-10', enviadoPor: 1, versao: 7 },
  { id: 'a2', nome: 'Manual de cumprimento de ordens judiciais.docx', tipo: 'docx', escopo: 'agente', fixado: false, tamanho: 186, paginas: 21, tokens: 31, enviadoEm: '2026-10-28', enviadoPor: 4, versao: 2 },
  { id: 'a3', nome: 'Tabela de prazos por tribunal.pdf', tipo: 'pdf', escopo: 'agente', fixado: false, tamanho: 64, paginas: 4, tokens: 6, enviadoEm: '2026-09-15', enviadoPor: 1, versao: 1 },
]

/** O arquivo grande que o protótipo usa para mostrar a busca por trechos. */
export const arquivoGrande: ArquivoDeReferencia = {
  id: 'a9', nome: 'Jurisprudência consolidada 2020 a 2026.pdf', tipo: 'pdf', escopo: 'agente', fixado: false, tamanho: 9840, paginas: 1260, tokens: 640, enviadoEm: '2026-11-16', enviadoPor: EU, versao: 1,
}

/* ─────────────────────────────── Agentes ─────────────────────────────── */

/** PROPOSTA: o modo de cada ferramenta ligada (demanda 1). */
export type ModoDaFerramenta = 'confirmar' | 'executar'

/**
 * O tema do BENI do agente, como o cadastro do develop guarda (`beniTheme`:
 * cor do corpo, final do gradiente, cor dos olhos e acessório de cabeça).
 * Aqui a cor do corpo continua em `cor`.
 */
export type AcessorioDoBeni = 'beanie' | 'crown' | 'helmet' | 'partyhat' | 'santahat' | 'stanhat'
export interface TemaDoBeni { corFim?: string, olhos?: string, acessorio?: AcessorioDoBeni | null }

export type Acesso = 'todos' | 'cargos' | 'grupos' | 'pessoas'

export interface Agente extends Pick<Agent, 'slug' | 'name' | 'description' | 'role' | 'approach' | 'instructions' | 'writing_style' | 'model' | 'source' | 'icon'> {
  type: 'chat' | 'reviewer' | 'multi_task'
  status: 'active' | 'inactive'
  rules: string[]
  /** `tools` do schema, aqui com o modo de cada uma. Vazio no schema = todas; a proposta acaba com isso. */
  ferramentas: Record<string, ModoDaFerramenta>
  /** PROPOSTA (demanda 2) */
  modelosPermitidos: string[]
  /** PROPOSTA (demanda 3): documentos só deste agente */
  arquivos: string[]
  /** PROPOSTA (rodada 7): as skills ligadas (ids de skill ou de manual de revisão) */
  skills: string[]
  /** PROPOSTA: consulta o conhecimento do workspace. Substitui `knowledge_base_ids`, que não tem tela. */
  usarDoWorkspace: boolean
  /** PROPOSTA: quem usa e quem edita */
  acesso: Acesso
  acessoAlvos: string[]
  editores: number[]
  dono: number
  /** PROPOSTA: sugestões que aparecem na conversa nova */
  sugestoes: string[]
  /** PROPOSTA: uso nos últimos 30 dias */
  uso: { conversas: number, pessoas: number, creditos: number, positivas: number, negativas: number, confirmacoes: number, canceladas: number }
  atualizadoEm: string
  cor: string
  /** O resto do tema do BENI (o produto já tem os campos). */
  beni?: TemaDoBeni
}

/** As ferramentas do agente, com o modo padrão de cada uma. */
function comModoPadrao(slugs: string[]): Record<string, ModoDaFerramenta> {
  return Object.fromEntries(slugs.map((s) => {
    const fer = ferramentas.find(x => x.slug === s)!
    return [s, pedeConfirmacaoPorPadrao(fer) ? 'confirmar' : 'executar']
  }))
}

export const agentes: Agente[] = [
  {
    slug: 'respostas-a-oficios',
    name: 'Respostas a ofícios',
    description: 'Lê o ofício judicial, diz o que pesquisar e monta a minuta com as respostas aprovadas do conhecimento.',
    role: 'Analista jurídico',
    approach: 'Primeiro lista o que pesquisar e as respostas possíveis. Só monta a minuta depois que o analista escolhe.',
    instructions: 'Você ajuda o time de BPO a responder ofícios judiciais.\n\n# Etapas\n1. Leia o ofício anexado inteiro.\n2. Liste, por alvo, o que pesquisar e as respostas possíveis, com o código da resposta.\n3. Peça só os dados que faltam.\n4. Monte a minuta com a resposta escolhida do documento de respostas prontas, sem reescrever o texto.\n\n# Cuidados\n- Vara, partes e processo saem só do ofício.\n- Nunca invente valor, conta ou data.',
    rules: [
      'Nunca complete vara, comarca, partes ou processo de memória: releia o ofício.',
      'Use só as respostas do documento de respostas prontas; sem resposta para o caso, diga isso e peça o texto.',
      'Não envie e-mail sem o analista pedir.',
    ],
    writing_style: 'formal',
    model: 'anthropic/claude-sonnet-5.5',
    modelosPermitidos: ['anthropic/claude-sonnet-5.5', 'anthropic/claude-opus-5.5'],
    type: 'chat',
    status: 'active',
    source: 'workspace',
    icon: 'i-lucide-scale',
    ferramentas: { ...comModoPadrao(['readFile', 'getCurrentDateTime', 'getWorkspaceSchema', 'sendEmail', 'smartCreateItem', 'smartBatchCreateItems', 'legalLookupCase']), legalLookupCase: 'confirmar' },
    arquivos: ['a1', 'a2'],
    skills: [],
    usarDoWorkspace: true,
    acesso: 'grupos',
    acessoAlvos: ['Time de ofícios', 'Plantão de bloqueios'],
    editores: [1, 4],
    dono: 1,
    sugestoes: ['Novo ofício para responder', 'Qual modelo uso para conta encerrada?'],
    uso: { conversas: 412, pessoas: 9, creditos: 18640, positivas: 131, negativas: 7, confirmacoes: 38, canceladas: 11 },
    atualizadoEm: '2026-11-16',
    cor: '#7c3aed',
    beni: { corFim: '#4f46e5', olhos: '#e6fbff', acessorio: null },
  },
  {
    slug: 'triagem-de-chamados',
    name: 'Triagem de chamados',
    description: 'Classifica o chamado novo, sugere a prioridade e o responsável e cria a tarefa.',
    role: 'Assistente de atendimento',
    approach: 'Classifica, explica em 1 frase e só cria a tarefa com a confirmação de quem atende.',
    instructions: 'Leia o chamado, classifique pela tabela de assuntos e sugira prioridade e responsável.',
    rules: ['Prioridade urgente só para cliente sem acesso ao sistema.'],
    writing_style: 'concise',
    model: 'google/gemini-3.8-flash',
    modelosPermitidos: ['google/gemini-3.8-flash', 'deepseek/deepseek-v4.1-flash', 'anthropic/claude-haiku-5.5'],
    type: 'chat',
    status: 'active',
    source: 'workspace',
    icon: 'i-lucide-inbox',
    ferramentas: comModoPadrao(['smartQueryItems', 'getItemByReference', 'getWorkspaceMembers', 'createTask', 'updateItem']),
    arquivos: [],
    skills: [],
    usarDoWorkspace: true,
    acesso: 'cargos',
    acessoAlvos: ['Atendimento'],
    editores: [2],
    dono: 2,
    sugestoes: ['Triar os chamados de hoje', 'Quem está com menos chamados?'],
    uso: { conversas: 1290, pessoas: 14, creditos: 6120, positivas: 210, negativas: 31, confirmacoes: 402, canceladas: 26 },
    atualizadoEm: '2026-11-08',
    cor: '#0ea5e9',
    beni: { corFim: '#0369a1', olhos: '#e6fbff', acessorio: 'helmet' },
  },
  {
    slug: 'revisor-de-contratos',
    name: 'Revisor de contratos de prestação de serviços',
    description: 'Confere cláusulas obrigatórias, prazos e multas no contrato anexado e aponta o que falta.',
    role: 'Revisor',
    approach: 'Aponta cada problema com a cláusula e a sugestão de texto.',
    instructions: 'Revise o contrato com o playbook de prestação de serviços.',
    rules: [],
    writing_style: 'professional',
    model: 'anthropic/claude-opus-5.5',
    modelosPermitidos: ['anthropic/claude-opus-5.5'],
    type: 'reviewer',
    status: 'active',
    source: 'workspace',
    icon: 'i-lucide-file-search',
    ferramentas: comModoPadrao(['readFile']),
    arquivos: ['a3'],
    skills: [],
    usarDoWorkspace: true,
    acesso: 'todos',
    acessoAlvos: [],
    editores: [1],
    dono: 1,
    sugestoes: [],
    uso: { conversas: 77, pessoas: 5, creditos: 9310, positivas: 40, negativas: 2, confirmacoes: 0, canceladas: 0 },
    atualizadoEm: '2026-10-02',
    cor: '#f59e0b',
    beni: { corFim: '#ea580c', olhos: '#fef3c7', acessorio: null },
  },
  {
    slug: 'consulta-de-processos',
    name: 'Consulta de processos',
    description: 'Busca o andamento do processo no provedor jurídico e resume as últimas movimentações.',
    role: 'Pesquisador',
    approach: 'Confirma o número do processo antes de consultar, porque a consulta é cobrada.',
    instructions: 'Use as ferramentas jurídicas só quando a pessoa pedir a consulta.',
    rules: [],
    writing_style: 'concise',
    model: 'openai/gpt-6.1-terra',
    modelosPermitidos: ['openai/gpt-6.1-terra', 'anthropic/claude-sonnet-5.5'],
    type: 'chat',
    status: 'inactive',
    source: 'workspace',
    icon: 'i-lucide-landmark',
    ferramentas: comModoPadrao(['legalLookupCase', 'legalGetCaseMovements', 'legalGetCaseSummary', 'getCurrentDateTime']),
    arquivos: [],
    skills: [],
    usarDoWorkspace: true,
    acesso: 'pessoas',
    acessoAlvos: ['Renata Lopes', 'Carlos Eduardo Albuquerque de Vasconcellos'],
    editores: [4],
    dono: 6,
    sugestoes: [],
    uso: { conversas: 0, pessoas: 0, creditos: 0, positivas: 0, negativas: 0, confirmacoes: 0, canceladas: 0 },
    atualizadoEm: '2026-09-18',
    cor: '#10b981',
    beni: { corFim: '#047857', olhos: '#e6fbff', acessorio: 'beanie' },
  },
  {
    slug: 'cobranca-amigavel',
    name: 'Cobrança amigável',
    description: 'Escreve a mensagem de cobrança com o histórico do cliente.',
    role: 'Assistente financeiro',
    approach: 'Tom cordial; nunca ameaça.',
    instructions: '',
    rules: [],
    writing_style: 'friendly',
    model: 'alibaba/qwen3.8-max',
    modelosPermitidos: ['alibaba/qwen3.8-max'],
    type: 'chat',
    status: 'inactive',
    source: 'workspace',
    icon: 'i-lucide-hand-coins',
    ferramentas: {},
    arquivos: [],
    skills: [],
    usarDoWorkspace: false,
    acesso: 'todos',
    acessoAlvos: [],
    editores: [EU],
    dono: EU,
    sugestoes: [],
    uso: { conversas: 0, pessoas: 0, creditos: 0, positivas: 0, negativas: 0, confirmacoes: 0, canceladas: 0 },
    atualizadoEm: '2026-11-15',
    cor: '#ec4899',
    beni: { corFim: '#be185d', olhos: '#fdf2f8', acessorio: 'partyhat' },
  },
]

/*
 * Mais 16 agentes, só para dar volume à lista, à tabela e aos gráficos de
 * Execuções (pedido da redatora em 2026-12-01: "e se o user tiver 100
 * cadastrados?"). Valores inventados.
 */
const MAIS_AGENTES: [slug: string, nome: string, descricao: string, cor: string, papel: string][] = [
  ['resumo-de-audiencias', 'Resumo de audiências', 'Resume a ata da audiência e lista os próximos passos do processo.', '#0ea5e9', 'Assistente jurídico'],
  ['calculo-de-prazos', 'Cálculo de prazos', 'Calcula o prazo processual com feriados e suspensões do tribunal.', '#22c55e', 'Pesquisador'],
  ['minutas-de-procuracao', 'Minutas de procuração', 'Monta a procuração com os dados do cliente e os poderes pedidos.', '#a855f7', 'Redator'],
  ['conferencia-de-notas', 'Conferência de notas fiscais', 'Confere a nota fiscal com o pedido de compra e aponta divergências.', '#f97316', 'Analista financeiro'],
  ['boas-vindas-a-clientes', 'Boas-vindas a clientes', 'Escreve o e-mail de boas-vindas com os contatos e o primeiro passo.', '#ec4899', 'Atendimento'],
  ['due-diligence', 'Due diligence societária', 'Lista os documentos societários que faltam e o risco de cada um.', '#14b8a6', 'Revisor'],
  ['triagem-de-intimacoes', 'Triagem de intimações', 'Lê a intimação, identifica o prazo e cria a tarefa para o responsável.', '#eab308', 'Assistente jurídico'],
  ['relatorio-mensal', 'Relatório mensal ao cliente', 'Monta o relatório do mês com os processos e as entregas do cliente.', '#6366f1', 'Redator'],
  ['pesquisa-de-jurisprudencia', 'Pesquisa de jurisprudência', 'Busca decisões parecidas e resume o entendimento de cada tribunal.', '#06b6d4', 'Pesquisador'],
  ['controle-de-contratos', 'Controle de vencimentos', 'Avisa os contratos que vencem em 60 dias e sugere a renovação.', '#84cc16', 'Analista'],
  ['respostas-a-reclamacoes', 'Respostas a reclamações', 'Escreve a resposta à reclamação do consumidor com o histórico do caso.', '#f43f5e', 'Atendimento'],
  ['checagem-de-assinaturas', 'Checagem de assinaturas', 'Confere quem já assinou o contrato e cobra quem falta.', '#8b5cf6', 'Assistente'],
  ['onboarding-de-colaboradores', 'Onboarding de colaboradores', 'Responde dúvidas de quem chegou sobre ferramentas e processos internos.', '#10b981', 'Atendimento'],
  ['classificacao-de-despesas', 'Classificação de despesas', 'Classifica a despesa no centro de custo certo e pede o comprovante.', '#d946ef', 'Analista financeiro'],
  ['revisao-de-peticoes', 'Revisão de petições', 'Revisa a petição inicial contra o checklist da área.', '#f59e0b', 'Revisor'],
  ['agenda-de-prazos', 'Agenda de prazos da semana', 'Lista os prazos da semana de cada advogado e quem está sobrecarregado.', '#3b82f6', 'Assistente'],
]
const MODELOS_EXTRAS = ['anthropic/claude-sonnet-5.5', 'google/gemini-3.8-flash', 'openai/gpt-6.1-terra', 'anthropic/claude-opus-5.5', 'alibaba/qwen3.8-max']
agentes.push(...MAIS_AGENTES.map(([slug, name, description, cor, role], i): Agente => ({
  slug,
  name,
  description,
  role,
  approach: '',
  instructions: '',
  rules: [],
  writing_style: 'concise',
  model: MODELOS_EXTRAS[i % MODELOS_EXTRAS.length]!,
  modelosPermitidos: [MODELOS_EXTRAS[i % MODELOS_EXTRAS.length]!],
  type: i % 5 === 4 ? 'reviewer' : 'chat',
  status: i % 4 === 3 ? 'inactive' : 'active',
  source: 'workspace',
  icon: 'i-lucide-bot',
  ferramentas: {},
  arquivos: [],
  skills: [],
  usarDoWorkspace: true,
  acesso: 'todos',
  acessoAlvos: [],
  editores: [1 + (i % 5)],
  dono: 1 + (i % 5),
  sugestoes: [],
  uso: { conversas: 120 - i * 7, pessoas: 2 + (i % 6), creditos: 2400 - i * 130, positivas: 30 - i, negativas: i % 3, confirmacoes: 0, canceladas: 0 },
  atualizadoEm: `2026-${i % 2 ? '10' : '11'}-${String(2 + i).padStart(2, '0')}`,
  cor,
  beni: { corFim: cor, olhos: '#e6fbff', acessorio: ([null, 'helmet', 'beanie', 'partyhat'] as const)[i % 4] },
})))

/** Os 3 agentes do sistema, como o develop mostra. Não se editam. */
export const agentesDoSistema = [
  { slug: 'beni', name: 'BENI', description: 'Agente generalista para usos diversos, incluindo revisão de documentos e textos.', cor: '#60a5fa' },
  { slug: 'beni-builder', name: 'BENI BUILDER', description: 'Agente especialista em estrutura e configuração de workspaces do ENSPACE.', cor: '#60a5fa' },
  { slug: 'reviewer', name: 'REVIEWER', description: 'Agente especialista em revisão de documentos e textos.', cor: '#8b5cf6' },
]

/** PROPOSTA: pontos de partida para o agente novo. */
/**
 * PROPOSTA (rodada 2): os 10 modelos prontos, com o preenchimento de cada
 * campo do cadastro. Fonte única: `modelos-prontos.json`, que também gera o
 * MODELOS-PRONTOS.md para os devs.
 */
export interface ModeloDeAgente {
  id: string
  area: 'juridico' | 'clm' | 'atendimento' | 'financeiro' | 'erp' | 'marketing' | 'enspace'
  icone: string
  cor: string
  nome: string
  descricao: string
  essencial: Pick<Agente, 'type' | 'status' | 'model' | 'modelosPermitidos' | 'instructions' | 'sugestoes'>
  personalizacao: Pick<Agente, 'role' | 'approach' | 'writing_style' | 'rules'>
  ferramentas: Record<string, ModoDaFerramenta>
  conhecimento: { usarDoWorkspace: boolean, documentosSugeridos: { nome: string, fixado: boolean }[] }
  /** nome do manual de revisão do sistema que o Revisor oferece primeiro */
  manual: string | null
  acesso: { acesso: Acesso, acessoAlvos: string[] }
}
export const modelosDeAgente = modelosProntos as unknown as ModeloDeAgente[]


/* ───────────────────────── Manuais de revisão (playbooks) ───────────────────────── */

/**
 * PROPOSTA (rodada 2): o manual de revisão com os campos que o servidor já
 * tem (`ai_review_playbook`) e o formulário usa pela metade. Categoria aparece
 * (hoje sempre `custom`), severidade e ordem das regras, item obrigatório, e
 * limites iguais aos da API (nome 150, regra 200 e 1.000, item 500).
 */
export type Severidade = 'critical' | 'high' | 'medium' | 'low' | 'info'
export type CategoriaDoManual = 'legal_contract' | 'nda' | 'compliance' | 'financial' | 'quality' | 'policy' | 'technical' | 'custom'

export interface RegraDoManual { id: string, titulo: string, descricao: string, severidade: Severidade, categoria: string }
export interface ItemDoManual { id: string, item: string, obrigatorio: boolean, categoria: string }

export interface Manual {
  id: string
  nome: string
  descricao: string
  categoria: CategoriaDoManual
  icone: string
  instrucoes: string
  formato: 'detailed' | 'summary' | 'checklist' | 'scored'
  tom: 'formal' | 'technical' | 'advisory' | 'conversational'
  regras: RegraDoManual[]
  checklist: ItemDoManual[]
  sistema: boolean
  /** PROPOSTA (rodada 7): manual do ENSPACE instalado sozinho, sem o plugin. */
  instalado?: boolean
  status: 'active' | 'inactive'
  autor: number
  atualizadoEm: string
  /** revisões feitas com o manual nos últimos 30 dias */
  revisoes30d: number
}

const regraDe = (id: string, titulo: string, descricao: string, severidade: Severidade, categoria = ''): RegraDoManual => ({ id, titulo, descricao, severidade, categoria })
const itemDe = (id: string, item: string, obrigatorio = true, categoria = ''): ItemDoManual => ({ id, item, obrigatorio, categoria })

export const manuais: Manual[] = [
  {
    id: 'm1', nome: 'Contrato de prestação de serviços', descricao: 'Confere cláusulas de prazo, preço, rescisão e dados pessoais antes da assinatura.',
    categoria: 'legal_contract', icone: 'i-lucide-file-check', formato: 'scored', tom: 'formal', sistema: false, status: 'active', autor: 1, atualizadoEm: '2026-11-08', revisoes30d: 42,
    instrucoes: 'Revise o contrato do ponto de vista da contratante. Aponte cada cláusula que falta ou contraria a regra, cite o trecho e sugira a redação. No fim, dê a nota de 0 a 100.',
    regras: [
      regraDe('r1', 'Proteção de dados pessoais', 'O contrato prevê o tratamento de dados pessoais conforme a LGPD, com papel de controlador e operador definido.', 'critical', 'Dados pessoais'),
      regraDe('r2', 'Rescisão com aviso prévio', 'Qualquer das partes pode rescindir com aviso prévio de no mínimo 30 dias.', 'high', 'Rescisão'),
      regraDe('r3', 'Multa limitada', 'A multa por descumprimento não passa de 20% do valor total do contrato.', 'medium', 'Penalidades'),
      regraDe('r4', 'Reajuste definido', 'O contrato diz o índice e a periodicidade do reajuste.', 'medium', 'Preço'),
      regraDe('r5', 'Foro da contratante', 'O foro é o da comarca da sede da contratante.', 'low', 'Geral'),
      regraDe('r6', 'Responsabilidade limitada', 'A responsabilidade da contratada tem teto definido.', 'info', 'Geral'),
    ],
    checklist: [
      itemDe('c1', 'Partes qualificadas com CNPJ e endereço'),
      itemDe('c2', 'Valor e forma de pagamento'),
      itemDe('c3', 'Vigência e renovação'),
      itemDe('c4', 'Anexos citados estão juntos', false),
    ],
  },
  {
    id: 'm2', nome: 'Acordo de confidencialidade', descricao: 'Confere o alcance da informação sigilosa, o prazo e as exceções.',
    categoria: 'nda', icone: 'i-lucide-lock', formato: 'checklist', tom: 'technical', sistema: false, status: 'active', autor: 3, atualizadoEm: '2026-10-19', revisoes30d: 17,
    instrucoes: 'Confira se o acordo protege a informação da empresa e se as exceções são as usuais. Responda em checklist.',
    regras: [
      regraDe('r1', 'Definição de informação confidencial', 'O acordo define o que é informação confidencial, com exemplos.', 'high'),
      regraDe('r2', 'Prazo do sigilo', 'O sigilo vale por no mínimo 5 anos depois do fim da relação.', 'high'),
      regraDe('r3', 'Exceções usuais', 'As exceções são só informação pública, já conhecida ou exigida por ordem judicial.', 'medium'),
      regraDe('r4', 'Devolução do material', 'Ao fim, o material é devolvido ou destruído, com declaração.', 'low'),
    ],
    checklist: [itemDe('c1', 'Assinatura das 2 partes'), itemDe('c2', 'Data de início'), itemDe('c3', 'Testemunhas', false)],
  },
  {
    id: 'm3', nome: 'Política interna de compras', descricao: 'Confere se a requisição segue as alçadas e as cotações exigidas.',
    categoria: 'policy', icone: 'i-lucide-shopping-cart', formato: 'summary', tom: 'advisory', sistema: false, status: 'inactive', autor: 2, atualizadoEm: '2026-09-02', revisoes30d: 0,
    instrucoes: 'Compare a requisição com a política de compras e diga o que falta para aprovar.',
    regras: [
      regraDe('r1', '3 cotações acima de R$ 10 mil', 'Compra acima de R$ 10 mil tem 3 cotações anexadas.', 'high'),
      regraDe('r2', 'Alçada de aprovação', 'O aprovador tem a alçada do valor, pela tabela de alçadas.', 'critical'),
      regraDe('r3', 'Centro de custo', 'A requisição diz o centro de custo.', 'low'),
    ],
    checklist: [itemDe('c1', 'Justificativa da compra'), itemDe('c2', 'Fornecedor cadastrado')],
  },
  // Do sistema (nomes do bootstrap do servidor; regras e itens de exemplo)
  {
    id: 's1', nome: 'Revisão de contrato geral', descricao: 'Revisão ampla de qualquer contrato: partes, objeto, preço, prazo, rescisão e foro.',
    categoria: 'legal_contract', icone: 'i-lucide-scale', formato: 'detailed', tom: 'formal', sistema: true, status: 'active', autor: 1, atualizadoEm: '2026-08-01', revisoes30d: 63,
    instrucoes: 'Revise o contrato inteiro e aponte riscos por severidade.',
    regras: [regraDe('r1', 'Objeto claro', 'O objeto do contrato está descrito sem ambiguidade.', 'high'), regraDe('r2', 'Preço e pagamento', 'Valor, vencimento e forma de pagamento definidos.', 'high'), regraDe('r3', 'Foro', 'O foro está definido.', 'low')],
    checklist: [itemDe('c1', 'Partes qualificadas'), itemDe('c2', 'Assinaturas')],
  },
  {
    id: 's2', nome: 'Acordo de confidencialidade (NDA)', descricao: 'Revisão padrão de NDA unilateral ou bilateral.',
    categoria: 'nda', icone: 'i-lucide-shield', formato: 'checklist', tom: 'technical', sistema: true, status: 'active', autor: 1, atualizadoEm: '2026-08-01', revisoes30d: 21,
    instrucoes: 'Confira as cláusulas usuais de um NDA.',
    regras: [regraDe('r1', 'Prazo do sigilo', 'O prazo do sigilo está definido.', 'high'), regraDe('r2', 'Exceções', 'As exceções estão listadas.', 'medium')],
    checklist: [itemDe('c1', 'Assinatura das partes')],
  },
  {
    id: 's3', nome: 'Contrato de fornecedor', descricao: 'Revisão de contrato com fornecedor: entrega, qualidade, garantia e penalidades.',
    categoria: 'legal_contract', icone: 'i-lucide-truck', formato: 'scored', tom: 'formal', sistema: true, status: 'active', autor: 1, atualizadoEm: '2026-08-01', revisoes30d: 9,
    instrucoes: 'Revise o contrato do ponto de vista de quem compra.',
    regras: [regraDe('r1', 'Prazo de entrega', 'O prazo de entrega e a multa por atraso estão definidos.', 'high'), regraDe('r2', 'Garantia', 'O prazo de garantia está definido.', 'medium')],
    checklist: [itemDe('c1', 'Especificação do produto')],
  },
]

/* ────────────────────────────── Execuções ────────────────────────────── */

/**
 * PROPOSTA (rodada 6): a execução como unidade. Reúne o que o agente fez a
 * partir de um pedido: no chat, num nó "Agente de IA" do Spaceflow (que já
 * existe no develop e guarda os passos do agente). O teste do cadastro fica
 * só na tela e não entra aqui (correção da redatora em 2026-12-01).
 * O detalhe mostra o resumo das ações, sem entrada e saída técnicas (decisão
 * da redatora em 2026-12-01; o "Ver rastro" saiu na rodada 2).
 */
export type OrigemDaExecucao = 'chat' | 'spaceflow'
export type EstadoDaExecucao = 'concluida' | 'aguardando' | 'cancelada' | 'erro'
export type ResultadoDaAcao = 'feita' | 'confirmada' | 'cancelada' | 'pendente' | 'erro'

export interface AcaoDaExecucao {
  ferramenta: string
  resumo: string
  resultado: ResultadoDaAcao
  /** Quem confirmou, cancelou ou ainda vai confirmar. */
  quem?: number
  segundos: number
  creditos: number
  erro?: string
}

export interface Execucao {
  id: number
  /** AAAA-MM-DD HH:mm */
  inicio: string
  agente: string
  versao: number
  origem: OrigemDaExecucao
  pessoa?: number
  fluxo?: string
  item?: string
  modelo: string
  estado: EstadoDaExecucao
  segundos: number
  pedido: string
  acoes: AcaoDaExecucao[]
}

const SONNET = 'anthropic/claude-sonnet-5.5'
const OPUS = 'anthropic/claude-opus-5.5'
const FLASH = 'google/gemini-3.8-flash'

export const execucoes: Execucao[] = [
  /* Rodada 7: uma resposta parada à espera do analista, para a fila da Central. */
  {
    id: 4823, inicio: '2026-11-16 15:05', agente: 'respostas-a-oficios', versao: 7, origem: 'chat', pessoa: 2, item: 'OFI-3320', modelo: SONNET, estado: 'aguardando', segundos: 39,
    pedido: 'Ofício anexado. Monta a resposta e envia.',
    acoes: [
      { ferramenta: 'readFile', resumo: 'Oficio_3320_2026.pdf', resultado: 'feita', segundos: 3.2, creditos: 4 },
      { ferramenta: 'sendEmail', resumo: 'envio da resposta do ofício 3320/2026 ao tribunal', resultado: 'pendente', quem: 2, segundos: 0, creditos: 0 },
    ],
  },
  {
    id: 4821, inicio: '2026-11-16 14:31', agente: 'respostas-a-oficios', versao: 7, origem: 'chat', pessoa: 3, item: 'OFI-3318', modelo: SONNET, estado: 'concluida', segundos: 48,
    pedido: 'Ofício anexado. Monta a resposta e manda para a vara.',
    acoes: [
      { ferramenta: 'readFile', resumo: 'Oficio_3318_2026.pdf, 4 páginas', resultado: 'feita', segundos: 3.2, creditos: 4 },
      { ferramenta: 'getWorkspaceSchema', resumo: 'Categoria Ofícios recebidos', resultado: 'feita', segundos: 0.8, creditos: 1 },
      { ferramenta: 'smartCreateItem', resumo: 'Ofício 3318/2026 em Ofícios recebidos', resultado: 'confirmada', quem: 3, segundos: 2.1, creditos: 5 },
      { ferramenta: 'sendEmail', resumo: 'Resposta para campinas3cv@tjsp.jus.br', resultado: 'confirmada', quem: 3, segundos: 1.6, creditos: 21 },
    ],
  },
  {
    id: 4817, inicio: '2026-11-16 14:02', agente: 'respostas-a-oficios', versao: 7, origem: 'chat', pessoa: 2, item: 'OFI-3316', modelo: SONNET, estado: 'cancelada', segundos: 35,
    pedido: 'Responde o ofício do TRT da 2ª Região, conta encerrada.',
    acoes: [
      { ferramenta: 'readFile', resumo: 'Oficio_TRT2_8841.pdf, 2 páginas', resultado: 'feita', segundos: 2.4, creditos: 3 },
      { ferramenta: 'sendEmail', resumo: 'Resposta para saopaulo1vt@trt2.jus.br', resultado: 'cancelada', quem: 2, segundos: 0, creditos: 15 },
    ],
  },
  {
    id: 4815, inicio: '2026-11-16 13:40', agente: 'triagem-de-chamados', versao: 3, origem: 'spaceflow', fluxo: 'Chamados: triagem na entrada', item: 'CHA-2291', modelo: FLASH, estado: 'concluida', segundos: 6.4,
    pedido: 'Classifique o chamado {{item.reference}} e sugira prioridade e responsável.',
    acoes: [
      { ferramenta: 'getItemByReference', resumo: 'CHA-2291: acesso bloqueado', resultado: 'feita', segundos: 0.6, creditos: 1 },
      { ferramenta: 'getWorkspaceMembers', resumo: 'Time de atendimento, 6 pessoas', resultado: 'feita', segundos: 0.5, creditos: 1 },
      { ferramenta: 'updateItem', resumo: 'Prioridade alta, responsável Thiago Moreira', resultado: 'feita', segundos: 0.9, creditos: 2 },
      { ferramenta: 'createTask', resumo: 'Desbloquear acesso do cliente', resultado: 'feita', segundos: 1.1, creditos: 2 },
    ],
  },
  {
    id: 4809, inicio: '2026-11-16 11:48', agente: 'triagem-de-chamados', versao: 3, origem: 'chat', pessoa: 2, modelo: FLASH, estado: 'aguardando', segundos: 12,
    pedido: 'Triar os chamados de hoje',
    acoes: [
      { ferramenta: 'smartQueryItems', resumo: '7 chamados abertos hoje', resultado: 'feita', segundos: 1.4, creditos: 2 },
      { ferramenta: 'createTask', resumo: '7 tarefas, 1 por chamado', resultado: 'pendente', quem: 2, segundos: 0, creditos: 0 },
    ],
  },
  {
    id: 4802, inicio: '2026-11-16 10:20', agente: 'respostas-a-oficios', versao: 7, origem: 'chat', pessoa: 3, item: 'OFI-3312', modelo: OPUS, estado: 'concluida', segundos: 71,
    pedido: 'Confere o processo citado antes de montar a minuta.',
    acoes: [
      { ferramenta: 'readFile', resumo: 'Oficio_3312_2026.pdf, 6 páginas', resultado: 'feita', segundos: 4.1, creditos: 6 },
      { ferramenta: 'legalLookupCase', resumo: '0012345-67.2025.8.26.0114', resultado: 'confirmada', quem: 3, segundos: 8.7, creditos: 46 },
    ],
  },
  {
    id: 4797, inicio: '2026-11-16 09:15', agente: 'respostas-a-oficios', versao: 6, origem: 'chat', pessoa: 5, modelo: SONNET, estado: 'concluida', segundos: 54,
    pedido: 'Cadastra os 12 ofícios desta planilha.',
    acoes: [
      { ferramenta: 'readFile', resumo: 'Oficios_novembro.xlsx, 12 linhas', resultado: 'feita', segundos: 2.9, creditos: 4 },
      { ferramenta: 'smartBatchCreateItems', resumo: '12 itens em Ofícios recebidos', resultado: 'confirmada', quem: 5, segundos: 6.3, creditos: 40 },
    ],
  },
  {
    id: 4788, inicio: '2026-11-15 17:02', agente: 'respostas-a-oficios', versao: 6, origem: 'chat', pessoa: 3, item: 'OFI-3305', modelo: SONNET, estado: 'erro', segundos: 22,
    pedido: 'Envia a resposta do ofício de Belo Horizonte.',
    acoes: [
      { ferramenta: 'sendEmail', resumo: 'Resposta para bh2vef@tjmg.jus.br', resultado: 'erro', quem: 3, segundos: 9.8, creditos: 12, erro: 'O servidor de e-mail recusou o anexo de 31 MB. O limite é 25 MB.' },
    ],
  },
  {
    id: 4781, inicio: '2026-11-15 16:40', agente: 'triagem-de-chamados', versao: 3, origem: 'spaceflow', fluxo: 'Chamados: triagem na entrada', item: 'CHA-2287', modelo: FLASH, estado: 'concluida', segundos: 5.1,
    pedido: 'Classifique o chamado {{item.reference}} e sugira prioridade e responsável.',
    acoes: [
      { ferramenta: 'getItemByReference', resumo: 'CHA-2287: nota fiscal duplicada', resultado: 'feita', segundos: 0.5, creditos: 1 },
      { ferramenta: 'updateItem', resumo: 'Prioridade média, responsável Juliana Prado', resultado: 'feita', segundos: 0.8, creditos: 2 },
    ],
  },
  {
    id: 4774, inicio: '2026-11-15 15:10', agente: 'consulta-de-processos', versao: 1, origem: 'chat', pessoa: 1, modelo: 'openai/gpt-6.1-terra', estado: 'concluida', segundos: 19,
    pedido: 'Quais as últimas movimentações do processo 0008821-14.2024.5.02.0012?',
    acoes: [
      { ferramenta: 'legalLookupCase', resumo: '0008821-14.2024.5.02.0012', resultado: 'feita', segundos: 6.2, creditos: 38 },
      { ferramenta: 'legalGetCaseMovements', resumo: '5 movimentações desde outubro', resultado: 'feita', segundos: 3.4, creditos: 9 },
    ],
  },
  {
    id: 4766, inicio: '2026-11-15 11:37', agente: 'respostas-a-oficios', versao: 6, origem: 'chat', pessoa: 1, modelo: OPUS, estado: 'concluida', segundos: 41,
    pedido: 'Ofício com 2 alvos, um sem cadastro. Monta a resposta e manda para a vara.',
    acoes: [
      { ferramenta: 'readFile', resumo: 'Oficio_0031245.pdf, 3 páginas', resultado: 'feita', segundos: 2.2, creditos: 0 },
      { ferramenta: 'sendEmail', resumo: 'minuta para a 2ª Vara Cível', resultado: 'cancelada', segundos: 0, creditos: 0 },
    ],
  },
  {
    id: 4752, inicio: '2026-11-14 18:22', agente: 'revisor-de-contratos', versao: 1, origem: 'chat', pessoa: 4, modelo: OPUS, estado: 'concluida', segundos: 96,
    pedido: 'Revisa este contrato de fornecedor pelo manual de compras.',
    acoes: [
      { ferramenta: 'readFile', resumo: 'Contrato_Fornecedor_Alfa.pdf, 18 páginas', resultado: 'feita', segundos: 7.5, creditos: 22 },
    ],
  },
  {
    id: 4740, inicio: '2026-11-14 10:03', agente: 'triagem-de-chamados', versao: 2, origem: 'spaceflow', fluxo: 'Chamados: triagem na entrada', item: 'CHA-2268', modelo: FLASH, estado: 'erro', segundos: 30,
    pedido: 'Classifique o chamado {{item.reference}} e sugira prioridade e responsável.',
    acoes: [
      { ferramenta: 'getItemByReference', resumo: 'CHA-2268', resultado: 'erro', segundos: 30, creditos: 0, erro: 'O item não respondeu em 30 segundos. O fluxo seguiu pelo caminho de erro.' },
    ],
  },
]

/*
 * Histórico de 30 dias para os gráficos e a paginação de Execuções (pedido da
 * redatora em 2026-12-01: gráficos simples acima da tabela). Valores
 * inventados e fixos (a mesma semente a cada carga); as execuções detalhadas
 * acima continuam as mais recentes.
 */
const MODELOS_DO_HISTORICO = { oficios: SONNET, triagem: FLASH, contratos: OPUS, processos: 'openai/gpt-6.1-terra' }
function semente(n: number) {
  let x = n
  return () => { x = (x * 9301 + 49297) % 233280; return x / 233280 }
}
function gerarHistorico(): Execucao[] {
  const r = semente(7)
  const lista: Execucao[] = []
  let id = 4760
  for (let d = 29; d >= 3; d--) {
    const dia = new Date(Date.UTC(2026, 10, 16 - d))
    const util = dia.getUTCDay() !== 0 && dia.getUTCDay() !== 6
    const n = util ? 4 + Math.floor(r() * 7) : Math.floor(r() * 2)
    for (let k = 0; k < n; k++) {
      const s = r()
      const tipo = s < 0.45 ? 'triagem' : s < 0.8 ? 'oficios' : s < 0.92 ? 'processos' : 'contratos'
      const e = r()
      const estado: EstadoDaExecucao = e < 0.84 ? 'concluida' : e < 0.91 ? 'cancelada' : e < 0.96 ? 'erro' : 'aguardando'
      const hora = `${String(8 + Math.floor(r() * 10)).padStart(2, '0')}:${String(Math.floor(r() * 60)).padStart(2, '0')}`
      const data = `${dia.toISOString().slice(0, 10)} ${hora}`
      id -= 1
      const num = 3000 + Math.floor(r() * 300)
      if (tipo === 'triagem') {
        lista.push({ id, inicio: data, agente: 'triagem-de-chamados', versao: d > 12 ? 2 : 3, origem: 'spaceflow', fluxo: 'Chamados: triagem na entrada', item: `CHA-${2000 + num - 3000}`, modelo: MODELOS_DO_HISTORICO.triagem, estado, segundos: Math.round(40 + r() * 80) / 10, pedido: 'Classifique o chamado {{item.reference}} e sugira prioridade e responsável.', acoes: [{ ferramenta: 'getItemByReference', resumo: `CHA-${2000 + num - 3000}`, resultado: 'feita', segundos: 0.6, creditos: 1 }, { ferramenta: 'updateItem', resumo: 'Prioridade e responsável', resultado: estado === 'erro' ? 'erro' : 'feita', segundos: 0.9, creditos: 2 }] })
      } else if (tipo === 'oficios') {
        lista.push({ id, inicio: data, agente: 'respostas-a-oficios', versao: d > 10 ? 6 : 7, origem: 'chat', pessoa: 2 + Math.floor(r() * 2), item: `OFI-${num}`, modelo: MODELOS_DO_HISTORICO.oficios, estado, segundos: Math.round(25 + r() * 40), pedido: 'Ofício anexado. Monta a resposta.', acoes: [{ ferramenta: 'readFile', resumo: `Oficio_${num}_2026.pdf`, resultado: 'feita', segundos: 3, creditos: 4 }] })
      } else if (tipo === 'processos') {
        lista.push({ id, inicio: data, agente: 'consulta-de-processos', versao: 1, origem: 'chat', pessoa: 1, modelo: MODELOS_DO_HISTORICO.processos, estado, segundos: Math.round(10 + r() * 20), pedido: 'Qual o andamento do processo do cliente?', acoes: [{ ferramenta: 'smartQueryItems', resumo: 'Processos do cliente', resultado: estado === 'erro' ? 'erro' : 'feita', segundos: 1.2, creditos: 2 }] })
      } else {
        lista.push({ id, inicio: data, agente: 'revisor-de-contratos', versao: 1, origem: 'chat', pessoa: 4, modelo: MODELOS_DO_HISTORICO.contratos, estado, segundos: Math.round(60 + r() * 60), pedido: 'Revisa este contrato de prestação de serviços.', acoes: [{ ferramenta: 'readFile', resumo: 'Contrato_prestacao.pdf', resultado: 'feita', segundos: 4, creditos: 6 }] })
      }
    }
  }
  return lista.sort((a, b) => b.inicio.localeCompare(a.inicio))
}
execucoes.push(...gerarHistorico())

/* Execuções dos 16 agentes a mais: poucas, cada vez menos, para o gráfico "Por agente" ter cauda longa. */
function gerarDosOutros(): Execucao[] {
  const r = semente(11)
  const lista: Execucao[] = []
  let id = 9000
  MAIS_AGENTES.forEach(([slug, nome], i) => {
    const n = Math.max(1, 14 - i)
    for (let k = 0; k < n; k++) {
      const dia = new Date(Date.UTC(2026, 10, 16 - Math.floor(r() * 27)))
      const hora = `${String(8 + Math.floor(r() * 10)).padStart(2, '0')}:${String(Math.floor(r() * 60)).padStart(2, '0')}`
      const e = r()
      const estado: EstadoDaExecucao = e < 0.85 ? 'concluida' : e < 0.92 ? 'cancelada' : e < 0.97 ? 'erro' : 'aguardando'
      lista.push({ id: id++, inicio: `${dia.toISOString().slice(0, 10)} ${hora}`, agente: slug, versao: 1, origem: 'chat', pessoa: 1 + (k % 5), modelo: MODELOS_EXTRAS[i % MODELOS_EXTRAS.length]!, estado, segundos: Math.round(8 + r() * 30), pedido: `${nome}: pedido de exemplo.`, acoes: [{ ferramenta: 'smartQueryItems', resumo: 'Itens do pedido', resultado: estado === 'erro' ? 'erro' : 'feita', segundos: 1, creditos: 2 }] })
    }
  })
  return lista
}
execucoes.push(...gerarDosOutros())
execucoes.sort((a, b) => b.inicio.localeCompare(a.inicio))
