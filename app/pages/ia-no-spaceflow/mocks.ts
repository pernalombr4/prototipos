/**
 * O dado do protótipo "IA no Spaceflow". Fictício, tipado pelo SDK, sem API.
 *
 * Do produto (develop e código, 2026-12-05):
 * - o fluxo (`Workflow`) guarda o grafo inteiro em `nodes` e `edges`, com `status` active, inactive ou deleted;
 * - o nó tem `id`, `type` (19 tipos), `data.label` e `position`; a aresta tem `source`, `target` e `sourceHandle`;
 * - o fluxo novo nasce com Start (gatilho manual) ligado a End.
 *
 * Inventado (marcado onde aparece): `data.resumo`, `data.config` e `data.pendencia` para o card e o modal do nó, e todo o
 * workspace (categorias, campos, cargos, caixas de e-mail, itens e pessoas). O repositório é público.
 */
import type { Workflow } from '@be-enlighten/enspace-sdk-schemas'
import type { PassoDoCaminho } from './conversa'

export const workspace = { nome: 'Norte Suprimentos', slug: 'norte-suprimentos' }

/* ------------------------------------------------------------------ *
 * O que o Beni lê do workspace (o "catálogo fechado")                 *
 * ------------------------------------------------------------------ */

export interface CampoDoSchema { nome: string, tipo: string, opcoes?: string[] }
export interface CategoriaDoSchema { nome: string, itens: number, campos: CampoDoSchema[] }

export const categorias: CategoriaDoSchema[] = [
  {
    nome: 'Solicitações de compra',
    itens: 418,
    campos: [
      { nome: 'Título', tipo: 'Texto' },
      { nome: 'Valor total', tipo: 'Moeda' },
      { nome: 'Status', tipo: 'Seleção', opcoes: ['Nova', 'Em análise', 'Aprovada', 'Recusada'] },
      { nome: 'Solicitante', tipo: 'Membro' },
      { nome: 'Centro de custo', tipo: 'Lista' },
      { nome: 'Fornecedor', tipo: 'Relação' },
    ],
  },
  {
    nome: 'Contratos',
    itens: 126,
    campos: [
      { nome: 'Número', tipo: 'Texto' },
      { nome: 'Fim da vigência', tipo: 'Data' },
      { nome: 'Responsável', tipo: 'Membro' },
      { nome: 'Situação', tipo: 'Seleção', opcoes: ['Vigente', 'Em renovação', 'Encerrado'] },
    ],
  },
  {
    nome: 'Fornecedores',
    itens: 87,
    campos: [
      { nome: 'Razão social', tipo: 'Texto' },
      { nome: 'CNPJ', tipo: 'Texto' },
      { nome: 'Homologado', tipo: 'Sim ou não' },
    ],
  },
]

export const cargos = [
  { nome: 'Financeiro', pessoas: 3 },
  { nome: 'Diretoria', pessoas: 2 },
  { nome: 'Compras', pessoas: 6 },
]

/** Caixas de envio do workspace: endereço genérico de empresa fictícia, nunca de pessoa. */
export const caixasDeEnvio = ['compras@norte-suprimentos.exemplo', 'financeiro@norte-suprimentos.exemplo']

export const fluxosDoWorkspace = [
  { id: 2031, nome: 'Aprovação de compras', descricao: 'Financeiro aprova compras acima de R$ 10.000', status: 'active' as 'active' | 'inactive', versao: 'v1.0.0', gatilho: 'events', criado: '05/12/2026' },
  { id: 1987, nome: 'Aviso de fim de contrato', descricao: 'Avisa o responsável 30 dias antes', status: 'active' as 'active' | 'inactive', versao: 'v1.3.0', gatilho: 'cron', criado: '18/11/2026' },
  { id: 1952, nome: 'Cadastro de fornecedor novo', descricao: 'Pede a homologação ao Compras', status: 'active' as 'active' | 'inactive', versao: 'v2.0.1', gatilho: 'events', criado: '04/11/2026' },
  { id: 1810, nome: 'Retorno ao cliente (teste)', descricao: 'Rascunho antigo, nunca ativado', status: 'inactive' as 'active' | 'inactive', versao: 'v0.1.0', gatilho: 'manual', criado: '12/10/2026' },
]

/** O item que o "Testar com 1 item" usa: dado inventado. */
export const itensDeTeste = [
  { id: 'SC-0418', titulo: 'Notebooks para o time de vendas', valor: 18400, status: 'Nova', solicitante: 'Bruna Teixeira' },
  { id: 'SC-0415', titulo: 'Cadeiras para a recepção', valor: 6250, status: 'Nova', solicitante: 'Caio Moreira' },
  { id: 'SC-0409', titulo: 'Licenças anuais do sistema de folha de pagamento da matriz e das 4 filiais', valor: 74900, status: 'Em análise', solicitante: 'Larissa Okafor' },
]

/* ------------------------------------------------------------------ *
 * O fluxo: nós e ligações no formato do produto                       *
 * ------------------------------------------------------------------ */

export type No = Workflow['nodes'][number] & {
  data: Workflow['nodes'][number]['data'] & {
    /** Inventado: a frase curta do card. */
    resumo: string
    /** Inventado: a configuração mostrada no modal do nó. */
    config?: Record<string, string>
    /** Inventado: o que falta preencher; o card mostra no lugar do OK. */
    pendencia?: string
  }
}
export type Ligacao = Workflow['edges'][number]
export interface Grafo { nodes: No[], edges: Ligacao[] }

/** Saídas nomeadas por tipo de nó, de cima para baixo. */
export const saidasDoTipo: Partial<Record<No['type'], string[]>> = {
  conditionals: ['sim', 'nao'],
  approval: ['aprovado', 'recusado'],
}

const no = (id: string, type: No['type'], x: number, y: number, label: string, resumo: string, extra: Partial<No['data']> = {}): No =>
  ({ id, type, position: { x, y }, data: { label, resumo, ...extra } })
const liga = (source: string, target: string, sourceHandle: string | null = null): Ligacao =>
  ({ id: `${source}-${sourceHandle ?? 'out'}-${target}`, source, target, sourceHandle })

/** O fluxo novo, como o produto cria: Start ligado a End. */
export const grafoVazio = (): Grafo => ({
  nodes: [
    no('inicio', 'start', 40, 190, 'Start', 'Quando o fluxo for iniciado manualmente'),
    no('fim', 'end', 520, 190, 'End', 'Marca o encerramento do fluxo.'),
  ],
  edges: [liga('inicio', 'fim')],
})

const caixa = caixasDeEnvio[0]!

/** Versão 1: o que o Beni monta a partir do pedido (jornada 1). */
export const grafoAprovacao = (comPendencia = true): Grafo => ({
  nodes: [
    no('inicio', 'trigger', 40, 190, 'Solicitação criada', 'Quando um item de Solicitações de compra for criado', {
      config: { evento: 'Item criado', categoria: 'Solicitações de compra' },
    }),
    no('valor', 'conditionals', 360, 190, 'Valor acima de R$ 10.000?', 'Valor total maior que 10.000', {
      config: { campo: 'Valor total', operador: 'maior que', valor: '10.000' },
    }),
    no('financeiro', 'approval', 680, 20, 'Aprovação do Financeiro', 'Cargo Financeiro aprova em até 2 dias', {
      config: { aprovadores: 'Cargo Financeiro (3 pessoas)', prazo: '2 dias' },
    }),
    no('aprovada', 'crud', 1000, 20, 'Status: Aprovada', 'Atualiza o Status do item para Aprovada', {
      config: { acao: 'Atualizar', campo: 'Status', valor: 'Aprovada' },
    }),
    no('avisoAprovada', 'email', 1320, 20, 'Avisar o solicitante', 'E-mail ao Solicitante: compra aprovada', {
      config: { caixa, para: 'Solicitante', assunto: 'Sua solicitação foi aprovada', corpo: '' },
    }),
    no('avisoRecusa', 'email', 1000, 190, 'Avisar a recusa', 'E-mail ao Solicitante com o motivo da recusa', {
      config: { caixa: comPendencia ? '' : caixa, para: 'Solicitante', assunto: 'Sua solicitação foi recusada' },
      ...(comPendencia ? { pendencia: 'Escolha a caixa de envio' } : {}),
    }),
    no('direto', 'crud', 680, 360, 'Status: Aprovada sem aprovação', 'Até R$ 10.000, aprova direto', {
      config: { acao: 'Atualizar', campo: 'Status', valor: 'Aprovada' },
    }),
    no('fim', 'end', 1640, 190, 'End', 'Marca o encerramento do fluxo.'),
  ],
  edges: [
    liga('inicio', 'valor'),
    liga('valor', 'financeiro', 'sim'),
    liga('valor', 'direto', 'nao'),
    liga('financeiro', 'aprovada', 'aprovado'),
    liga('financeiro', 'avisoRecusa', 'recusado'),
    liga('aprovada', 'avisoAprovada'),
    liga('avisoAprovada', 'fim'),
    liga('avisoRecusa', 'fim'),
    liga('direto', 'fim'),
  ],
})

/** Versão 2: o pedido de mudança "a Diretoria também aprova acima de R$ 50.000" (jornada 2). */
export const grafoComDiretoria = (): Grafo => {
  const v1 = grafoAprovacao(false)
  const pos: Record<string, [number, number]> = {
    inicio: [40, 360], valor: [360, 360], financeiro: [680, 190], aprovada: [1640, 190], avisoAprovada: [1960, 190],
    avisoRecusa: [1640, 360], direto: [680, 530], fim: [2280, 360],
  }
  const nodes = v1.nodes.map(n => ({ ...n, position: { x: pos[n.id]![0], y: pos[n.id]![1] } }))
  nodes.push(
    no('valorAlto', 'conditionals', 1000, 190, 'Valor acima de R$ 50.000?', 'Valor total maior que 50.000', {
      config: { campo: 'Valor total', operador: 'maior que', valor: '50.000' },
    }),
    no('diretoria', 'approval', 1320, 20, 'Aprovação da Diretoria', 'Cargo Diretoria aprova em até 2 dias', {
      config: { aprovadores: 'Cargo Diretoria (2 pessoas)', prazo: '2 dias' },
    }),
  )
  return {
    nodes,
    edges: [
      liga('inicio', 'valor'),
      liga('valor', 'financeiro', 'sim'),
      liga('valor', 'direto', 'nao'),
      liga('financeiro', 'valorAlto', 'aprovado'),
      liga('financeiro', 'avisoRecusa', 'recusado'),
      liga('valorAlto', 'diretoria', 'sim'),
      liga('valorAlto', 'aprovada', 'nao'),
      liga('diretoria', 'aprovada', 'aprovado'),
      liga('diretoria', 'avisoRecusa', 'recusado'),
      liga('aprovada', 'avisoAprovada'),
      liga('avisoAprovada', 'fim'),
      liga('avisoRecusa', 'fim'),
      liga('direto', 'fim'),
    ],
  }
}

/** O fluxo ativo com o defeito da jornada 5: o nó grava "Aprovado", e a opção foi renomeada para "Aprovada". */
export const grafoComDefeito = (): Grafo => {
  const g = grafoAprovacao(false)
  const n = g.nodes.find(x => x.id === 'aprovada')!
  n.data = { ...n.data, label: 'Status: Aprovado', resumo: 'Atualiza o Status do item para Aprovado', config: { ...n.data.config, valor: 'Aprovado' } }
  return g
}

/* ------------------------------------------------------------------ *
 * A diferença entre 2 versões: o que a tela marca no canvas           *
 * ------------------------------------------------------------------ */

export type Marca = 'novo' | 'alterado'
export function diferenca(antes: Grafo, depois: Grafo) {
  const porId = new Map(antes.nodes.map(n => [n.id, n]))
  const nos: Record<string, Marca> = {}
  for (const n of depois.nodes) {
    const a = porId.get(n.id)
    if (!a) nos[n.id] = 'novo'
    else if (a.type !== n.type || a.data.label !== n.data.label || JSON.stringify(a.data.config) !== JSON.stringify(n.data.config)) nos[n.id] = 'alterado'
  }
  const antesIds = new Set(antes.edges.map(e => e.id))
  const ligacoes = depois.edges.filter(e => !antesIds.has(e.id)).map(e => e.id)
  const removidos = antes.nodes.filter(n => !depois.nodes.some(d => d.id === n.id)).map(n => n.data.label)
  return { nos, ligacoes, removidos }
}

/* ------------------------------------------------------------------ *
 * Execuções (jornada 5)                                               *
 * ------------------------------------------------------------------ */

export interface Execucao {
  id: number
  item: string
  quando: string
  status: 'completed' | 'failed' | 'running'
  duracao: string
  /** Nó em que falhou e a mensagem do produto. */
  falha?: { no: string, mensagem: string }
}

export const execucoes: Execucao[] = [
  { id: 1284, item: 'SC-0418', quando: '05/12/2026 14:32', status: 'failed', duracao: '2 s', falha: { no: 'aprovada', mensagem: 'Invalid option "Aprovado" for field status. Allowed: Nova, Em análise, Aprovada, Recusada' } },
  { id: 1283, item: 'SC-0415', quando: '05/12/2026 11:08', status: 'completed', duracao: '1 s' },
  { id: 1279, item: 'SC-0411', quando: '04/12/2026 16:51', status: 'completed', duracao: '3 s' },
  { id: 1272, item: 'SC-0409', quando: '04/12/2026 09:15', status: 'running', duracao: '1 d 5 h' },
]

/* ------------------------------------------------------------------ *
 * Ajudas de tela                                                      *
 * ------------------------------------------------------------------ */

/** A chave do nome do nó em `textos.nos.nomes`: o nome segue o idioma da tela; o dado do workspace, não. */
export function chaveDoNo(n: No) {
  if (n.type === 'start') return 'inicioVazio'
  if (n.id === 'aprovada' && n.data.config?.valor === 'Aprovado') return 'aprovadaDefeito'
  return n.id
}

/** O ícone de cada tipo de nó, como na paleta do develop. */
export const iconeDoTipo: Partial<Record<No['type'], string>> = {
  start: 'i-lucide-arrow-right-to-line',
  trigger: 'i-lucide-zap',
  conditionals: 'i-lucide-split',
  approval: 'i-lucide-thumbs-up',
  crud: 'i-lucide-database',
  email: 'i-lucide-mail',
  end: 'i-lucide-circle-dot',
}

/**
 * O caminho que 1 item faria no fluxo, sem gravar nada: o "Testar com 1 item". Na aprovação, quem testa escolhe o
 * ramo; no e-mail sem caixa de envio, o caminho para.
 */
export function caminhoDoTeste(g: Grafo, itemId: string, ramo: 'aprovado' | 'recusado'): PassoDoCaminho[] {
  const item = itensDeTeste.find(i => i.id === itemId)
  if (!item) return []
  const temEntrada = new Set(g.edges.map(e => e.target))
  let atual = g.nodes.find(n => !temEntrada.has(n.id))
  const caminho: PassoDoCaminho[] = []
  const proximo = (id: string, saida: string | null = null) => {
    const e = g.edges.find(x => x.source === id && (saida === null || x.sourceHandle === saida))
    return e ? g.nodes.find(n => n.id === e.target) : undefined
  }
  while (atual && caminho.length < 20) {
    const n: No = atual
    if (n.type === 'start' || n.type === 'trigger') { caminho.push({ no: n.id, resultado: 'disparado', tom: 'ok' }); atual = proximo(n.id) }
    else if (n.type === 'conditionals') {
      const limite = Number((n.data.config?.valor ?? '0').replace(/\./g, ''))
      const sim = item.valor > limite
      caminho.push({ no: n.id, resultado: sim ? 'sim' : 'nao', tom: 'ok' })
      atual = proximo(n.id, sim ? 'sim' : 'nao')
    }
    else if (n.type === 'approval') {
      caminho.push({ no: n.id, resultado: ramo === 'aprovado' ? 'aprovadoSimulado' : 'recusadoSimulado', tom: 'ok' })
      atual = proximo(n.id, ramo)
    }
    else if (n.type === 'crud') { caminho.push({ no: n.id, resultado: 'naoGravado', tom: 'neutro' }); atual = proximo(n.id) }
    else if (n.type === 'email') {
      if (n.data.pendencia) { caminho.push({ no: n.id, resultado: 'parou', tom: 'aviso' }); break }
      caminho.push({ no: n.id, resultado: 'naoEnviado', tom: 'neutro' }); atual = proximo(n.id)
    }
    else { caminho.push({ no: n.id, resultado: 'fim', tom: 'ok' }); break }
  }
  return caminho
}
