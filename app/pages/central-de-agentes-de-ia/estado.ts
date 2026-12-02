/**
 * O estado do protótipo, em memória. Recarregar a página volta tudo ao começo.
 *
 * Um `useState` por assunto, para os componentes da pasta dividirem o mesmo
 * dado sem passar tudo por props: a lista de agentes, os manuais de
 * revisão, os arquivos, as políticas e o que está aberto na tela.
 */
import { agentes as agentesIniciais, arquivos as arquivosIniciais, execucoes, manuais as manuaisIniciais, type Agente, type Execucao, type ArquivoDeReferencia, type Manual, type Severidade } from './mocks'
import { ferramentas as catalogoDeFerramentas, modeloPorId, modelos, pedeConfirmacaoPorPadrao } from './catalogo'
import { conectoresIniciais, pluginsIniciais, skillDoManual, skillsDosAgentes, skillsIniciais, type Conector, type Plugin, type Skill } from './plugins'

const copia = <T>(x: T): T => JSON.parse(JSON.stringify(x))

export type AbaDoTopo = 'agentes' | 'conhecimento' | 'plugins' | 'execucoes' | 'politicas'
/*
 * As abas do cadastro (rodada 7): Recursos junta Ferramentas, Conhecimento e
 * Skills; Atividade junta Desempenho e Histórico. Os nomes das seções
 * continuam valendo como destino: abrir em 'skills' abre Recursos com a seção
 * Skills aberta.
 */
export type AbaDoEditor = 'essencial' | 'personalizacao' | 'recursos' | 'acesso' | 'testar' | 'atividade' | 'historico'
export type SecaoDoEditor = 'ferramentas' | 'conhecimento' | 'skills'
export type DestinoNoEditor = AbaDoEditor | SecaoDoEditor
export type EstadoDoCartao = 'pendente' | 'executando' | 'confirmado' | 'cancelado' | 'erro'
export type CenarioDoChat = 'confirmacao' | 'lote' | 'minuta' | 'novo'

export interface Politicas {
  modelos: string[]
  /** PROPOSTA (rodada 6): o modelo com que todo agente novo começa. */
  modeloPadrao: string
  bloqueadas: string[]
  confirmacaoObrigatoria: boolean
  dominios: string[]
  limite: number | null
}

export function useAgentes() {
  return useState<Agente[]>('cda-agentes', () => copia(agentesIniciais).map(a => ({ ...a, skills: skillsDosAgentes[a.slug] ?? [] })))
}

/* ───────────── Rodada 7: skills, plugins e conectores (PROPOSTA) ───────────── */

/** As skills de instruções. Os manuais de revisão continuam em `useManuais`. */
export function useSkills() {
  return useState<Skill[]>('cda-skills', () => copia(skillsIniciais))
}
export function usePlugins() {
  return useState<Plugin[]>('cda-plugins', () => copia(pluginsIniciais))
}
export function useConectores() {
  return useState<Conector[]>('cda-conectores', () => copia(conectoresIniciais))
}

/**
 * Todas as skills que o workspace enxerga: as de instruções e os manuais de
 * revisão instalados. Instalada = do plugin instalado, instalada sozinha do
 * catálogo ou criada solta no workspace.
 */
export const skillEstaInstalada = (s: Skill, plugins: Plugin[]) =>
  !!s.instalada || (s.plugin ? !!plugins.find(p => p.id === s.plugin)?.instalado : s.origem === 'workspace')

export function useTodasAsSkills() {
  const skills = useSkills()
  const manuais = useManuais()
  const plugins = usePlugins()
  return computed(() => [...skills.value, ...manuais.value.map(skillDoManual)].filter(s => skillEstaInstalada(s, plugins.value)))
}

/** O catálogo do ENSPACE: as skills e os manuais disponíveis e ainda não instalados. */
export function useCatalogoDeSkills() {
  const skills = useSkills()
  const manuais = useManuais()
  const plugins = usePlugins()
  return computed(() => [...skills.value, ...manuais.value.map(skillDoManual)].filter(s => s.origem === 'enspace' && !skillEstaInstalada(s, plugins.value)))
}

/**
 * Estado Vazio do andaime = nada instalado (pedido da redatora em 2026-12-02,
 * no comportamento dos plugins do Claude): o workspace começa do zero, sem
 * skill, manual, plugin nem conector instalado. O que o ENSPACE oferece fica
 * em Descobrir, disponível para instalar. Ao entrar no Vazio, o estado cheio
 * fica guardado; ao sair, ele volta. Instalar no Vazio funciona de verdade.
 */
export function useVazioSemInstalacao() {
  const tela = useTela()
  const plugins = usePlugins()
  const skills = useSkills()
  const manuais = useManuais()
  const conectores = useConectores()
  const guardado = useState<{ plugins: Plugin[], skills: Skill[], manuais: Manual[], conectores: Conector[] } | null>('cda-cheio-guardado', () => null)
  watch(() => tela.value.dados, (d) => {
    if (d === 'vazio' && !guardado.value) {
      guardado.value = copia({ plugins: plugins.value, skills: skills.value, manuais: manuais.value, conectores: conectores.value })
      plugins.value = plugins.value.filter(p => p.origem === 'enspace').map(p => ({ ...p, instalado: false }))
      skills.value = skills.value.filter(k => k.origem === 'enspace').map(k => ({ ...k, instalada: false }))
      manuais.value = manuais.value.filter(m => m.sistema).map(m => ({ ...m, instalado: false }))
      conectores.value = conectores.value.map(c => ({ ...c, instalado: false }))
    }
    else if (d !== 'vazio' && guardado.value) {
      plugins.value = guardado.value.plugins
      skills.value = guardado.value.skills
      manuais.value = guardado.value.manuais
      conectores.value = guardado.value.conectores
      guardado.value = null
    }
  }, { immediate: true })
}

export function useManuais() {
  return useState<Manual[]>('cda-manuais', () => copia(manuaisIniciais))
}

export function useArquivos() {
  return useState('cda-arquivos', () => copia(arquivosIniciais))
}

/**
 * O conhecimento que um agente consulta e como ele lê.
 *
 * Capacidade = metade do contexto do menor modelo permitido (a outra metade
 * fica para a conversa). Cabe: tudo lido inteiro. Passou: só os fixados são
 * lidos inteiros, e nos outros o agente busca os trechos de cada pergunta.
 */
export function conhecimentoDoAgente(a: Agente, docs: ArquivoDeReferencia[]) {
  const doWorkspace = a.usarDoWorkspace ? docs.filter(d => d.escopo === 'workspace') : []
  const doAgente = docs.filter(d => d.escopo === 'agente' && a.arquivos.includes(d.id))
  const todos = [...doWorkspace, ...doAgente]
  const soma = (l: ArquivoDeReferencia[]) => l.reduce((s, d) => s + d.tokens, 0)
  const total = soma(todos)
  const fixados = soma(todos.filter(d => d.fixado))
  const ids = a.modelosPermitidos.length ? a.modelosPermitidos : [a.model]
  const menor = ids.map(modeloPorId).filter(Boolean).sort((x, y) => x!.contexto - y!.contexto)[0]
  const limite = Math.floor((menor?.contexto ?? 128) / 2)
  return {
    doWorkspace,
    doAgente,
    todos,
    total,
    fixados,
    limite,
    menorModelo: menor?.name ?? '',
    pct: Math.round((total / limite) * 100),
    modo: (total <= limite ? 'inteiro' : 'trechos') as 'inteiro' | 'trechos',
    fixadosCabem: fixados <= limite,
  }
}

/** Ícone e cor de cada tipo de documento. */
export const iconeDoDocumento = (tipo: ArquivoDeReferencia['tipo']) => ({
  pdf: { icone: 'i-lucide-file-text', cor: 'text-error' },
  docx: { icone: 'i-lucide-file-type', cor: 'text-info' },
  xlsx: { icone: 'i-lucide-file-spreadsheet', cor: 'text-success' },
  texto: { icone: 'i-lucide-notebook-pen', cor: 'text-primary' },
}[tipo])

/** Severidade da regra do manual: ordem, cor e ícone (a cor nunca vem sozinha). */
export const ORDEM_DAS_SEVERIDADES: Severidade[] = ['critical', 'high', 'medium', 'low', 'info']
export const corDaSeveridade: Record<Severidade, 'error' | 'warning' | 'info' | 'neutral'> = { critical: 'error', high: 'warning', medium: 'info', low: 'neutral', info: 'neutral' }
export const iconeDaSeveridade: Record<Severidade, string> = { critical: 'i-lucide-octagon-alert', high: 'i-lucide-triangle-alert', medium: 'i-lucide-circle-alert', low: 'i-lucide-circle-dot', info: 'i-lucide-info' }

/** O modelo comporta os fixados do agente? */
export const fixadosCabemNo = (contexto: number, fixados: number) => fixados <= contexto / 2

export function usePoliticas() {
  return useState<Politicas>('cda-politicas', () => ({
    // Os 3 modelos leves que inventaram dados no teste real ficam desligados no exemplo.
    modelos: modelos.map(m => m.id).filter(id => !['google/gemini-3.5-flash-lite', 'openai/gpt-6-luna', 'zai/glm-5.3-flash'].includes(id)),
    modeloPadrao: 'anthropic/claude-sonnet-5.5',
    bloqueadas: ['inviteMember', 'createRole', 'updateRole'],
    confirmacaoObrigatoria: true,
    dominios: ['tjsp.jus.br', 'tjmg.jus.br', 'trt2.jus.br'],
    limite: 30000,
  }))
}

/** O que está aberto na tela. */
/*
 * Recorte do MVP (pedido da redatora em 2026-12-01): tudo o que melhora o
 * conhecimento e o contexto dos agentes, mais o que dá para fazer sem mexer no
 * back-end, conforme a leitura do código pela skill investigar-codigo
 * (enlighten-api@develop c16ca25df e en-space@develop b6ed13287, 2026-11-30).
 * Ficam de fora os recursos abaixo, que pedem back-end novo.
 */
export type ForaDoMvp = 'sugestoes' | 'modelosPermitidos' | 'acesso' | 'confirmacao' | 'desempenho' | 'historico' | 'execucoes' | 'politicas' | 'plugins' | 'conectores' | 'importacao'
export const FORA_DO_MVP: ForaDoMvp[] = ['acesso', 'confirmacao', 'sugestoes', 'modelosPermitidos', 'historico', 'desempenho', 'execucoes', 'politicas', 'plugins', 'conectores', 'importacao']

/** `mostra('politicas')`: o recurso aparece no escopo escolhido no andaime? */
export function useEscopo() {
  const tela = useTela()
  return (r: ForaDoMvp) => tela.value.escopo === 'completo' || !FORA_DO_MVP.includes(r)
}

/** Carregando, cheio, vazio, sem permissão ou erro: vale para a aba aberta. */
export type EstadoDosDados = 'carregando' | 'cheio' | 'vazio' | 'semPermissao' | 'erro'

export function useTela() {
  return useState('cda-tela', () => ({
    aba: 'agentes' as AbaDoTopo,
    /** O estado dos dados da aba aberta: o andaime troca para ver cada um. */
    dados: 'cheio' as EstadoDosDados,
    /** Andaime: a proposta inteira ou só o recorte do MVP. */
    escopo: 'completo' as 'completo' | 'mvp',
    criarAberto: false,
    editorAberto: false,
    /** slug do agente em edição; null = agente novo */
    editando: null as string | null,
    abaDoEditor: 'essencial' as DestinoNoEditor,
    /** A versão que o Histórico abre já expandida (vinda das Execuções). */
    versaoEmFoco: null as number | null,
    /** A execução com o resumo aberto. */
    execucaoAberta: null as number | null,
    /** Agente que as Execuções abrem já no filtro Agente do painel (vindo do Desempenho). */
    filtroExecucoes: null as string | null,
    chatAberto: false,
    chatAgente: 'respostas-a-oficios',
    cenario: 'confirmacao' as CenarioDoChat,
    cartao: 'pendente' as EstadoDoCartao,
  }))
}

/** "Ver a versão N" de uma execução: abre o Histórico do agente com aquela versão expandida. */
export function abrirVersaoDaExecucao(tela: ReturnType<typeof useTela>['value'], e: { agente: string, versao: number }) {
  tela.execucaoAberta = null
  tela.editando = e.agente
  tela.abaDoEditor = 'historico'
  tela.versaoEmFoco = e.versao
  tela.editorAberto = true
}

/**
 * As ferramentas liberadas nas Políticas, cada uma no modo padrão: o ponto de
 * partida de todo agente novo (pedido da redatora em 2026-12-01).
 */
export function ferramentasDoWorkspace(pol: Politicas): Agente['ferramentas'] {
  return Object.fromEntries(catalogoDeFerramentas
    .filter(x => !pol.bloqueadas.includes(x.slug))
    .map(x => [x.slug, pedeConfirmacaoPorPadrao(x) ? 'confirmar' : 'executar']))
}

/** O agente usa exatamente as ferramentas liberadas no workspace? */
export function segueFerramentasDoWorkspace(a: Agente, pol: Politicas) {
  const doWs = Object.keys(ferramentasDoWorkspace(pol)).sort().join()
  return Object.keys(a.ferramentas).sort().join() === doWs
}

/** Agente novo: modelo padrão e ferramentas liberadas do workspace. */
export function agenteVazio(dono: number, pol?: Politicas): Agente {
  const modelo = pol?.modeloPadrao ?? 'anthropic/claude-sonnet-5.5'
  return {
    slug: '',
    name: '',
    description: '',
    role: '',
    approach: '',
    instructions: '',
    rules: [],
    writing_style: 'professional',
    model: modelo,
    modelosPermitidos: [modelo],
    type: 'chat',
    status: 'active',
    source: 'workspace',
    icon: null,
    ferramentas: pol ? ferramentasDoWorkspace(pol) : {},
    arquivos: [],
    skills: [],
    usarDoWorkspace: true,
    acesso: 'todos',
    acessoAlvos: [],
    editores: [dono],
    dono,
    sugestoes: [],
    atualizadoEm: '2026-11-16',
    cor: '#60a5fa',
    beni: { corFim: '#2563eb', olhos: '#e6fbff', acessorio: null },
  }
}

export const formatarData = (iso: string, locale: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' })

export const espera = (ms: number) => new Promise(r => setTimeout(r, ms))

/* ───────────── Filtro de período das listas (cópia do develop) ───────────── */

export type Periodo = 'todo' | 'd7' | 'd14' | 'd30' | 'm3' | 'm6' | 'ano'
/* "Hoje" do protótipo: a data da rodada, para os mocks caírem nos períodos. */
const HOJE = new Date('2026-12-01T23:59:00')
const DIAS: Record<Periodo, number> = { todo: Infinity, d7: 7, d14: 14, d30: 30, m3: 92, m6: 183, ano: 366 }
export function noPeriodo(data: string, p: Periodo) {
  if (p === 'todo') return true
  const d = new Date(data.replace(' ', 'T'))
  return (HOJE.getTime() - d.getTime()) / 86_400_000 <= DIAS[p]
}

/*
 * Período dos painéis de Execuções e do Desempenho (rodada 7, 2026-12-02): o
 * mesmo seletor do Painel de tarefas do develop (`EnDashboardPeriodPicker` do
 * SDK, com os valores '7d', '30d', '90d', 'month', 'quarter', 'year' ou um
 * intervalo do calendário). A janela é contada a partir do "hoje" do protótipo.
 * O padrão é 90 dias, para o mock de execuções (19/10 a 16/11) caber inteiro.
 */
export type PeriodoDoPainel = '7d' | '30d' | '90d' | 'month' | 'quarter' | 'year' | { from: Date, to: Date }
export const PERIODO_DO_PAINEL: PeriodoDoPainel = '90d'
export function janelaDoPeriodo(p: PeriodoDoPainel) {
  const fim = new Date(HOJE)
  fim.setHours(23, 59, 59, 999)
  if (typeof p === 'object') {
    const [a, b] = p.from <= p.to ? [p.from, p.to] : [p.to, p.from]
    const de = new Date(a); de.setHours(0, 0, 0, 0)
    const ate = new Date(b); ate.setHours(23, 59, 59, 999)
    return { de, ate }
  }
  const de = new Date(HOJE)
  de.setHours(0, 0, 0, 0)
  if (p === '7d' || p === '30d' || p === '90d') de.setDate(de.getDate() - (Number.parseInt(p) - 1))
  else if (p === 'month') de.setDate(1)
  else if (p === 'quarter') { de.setMonth(Math.floor(de.getMonth() / 3) * 3); de.setDate(1) }
  else { de.setMonth(0); de.setDate(1) }
  return { de, ate: fim }
}
export function noPeriodoDoPainel(inicio: string, p: PeriodoDoPainel) {
  const { de, ate } = janelaDoPeriodo(p)
  const d = new Date(inicio.replace(' ', 'T'))
  return d >= de && d <= ate
}
/** "02 de set. a 01 de dez.", como o subtítulo do Painel de tarefas. */
export function textoDoPeriodo(p: PeriodoDoPainel, locale: string, entre: (de: string, ate: string) => string) {
  const { de, ate } = janelaDoPeriodo(p)
  const f = new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short' })
  return entre(f.format(de).replace('.', ''), f.format(ate).replace('.', ''))
}

/*
 * As dimensões do "Filtro" do painel de Execuções, com a contagem de cada
 * valor no período (como os valores do filtro do Painel de tarefas). `sem`
 * tira uma dimensão (o Agente, no Desempenho, onde o agente já é fixo).
 */
export function dimensoesDasExecucoes(lista: Execucao[], t: import('./textos').Textos, todos: Agente[], sem: string[] = []) {
  const ex = t.execucoes
  const contar = (chave: (e: Execucao) => string, rotulo: (v: string) => string) => {
    const conta = new Map<string, number>()
    lista.forEach(e => conta.set(chave(e), (conta.get(chave(e)) ?? 0) + 1))
    return [...conta.entries()].map(([valor, n]) => ({ valor, rotulo: rotulo(valor), n })).sort((a, b) => b.n - a.n)
  }
  return [
    { key: 'agente', rotulo: ex.filtros.dimensoes.agente, valores: contar(e => e.agente, v => todos.find(a => a.slug === v)?.name ?? v) },
    { key: 'origem', rotulo: ex.filtros.dimensoes.origem, valores: contar(e => e.origem, v => ex.origens[v] ?? v) },
    { key: 'modelo', rotulo: ex.filtros.dimensoes.modelo, valores: contar(e => e.modelo, v => modeloPorId(v)?.name ?? v) },
    { key: 'estado', rotulo: ex.filtros.dimensoes.estado, valores: contar(e => e.estado, v => ex.estados[v] ?? v) },
  ].filter(d => !sem.includes(d.key))
}
const VALOR_DA_DIMENSAO: Record<string, (e: Execucao) => string> = { agente: e => e.agente, origem: e => e.origem, modelo: e => e.modelo, estado: e => e.estado }
export function filtrarPeloPainel(lista: Execucao[], filtros: Record<string, string[]>) {
  const ativos = Object.entries(filtros).filter(([, v]) => v.length)
  return ativos.length ? lista.filter(e => ativos.every(([k, v]) => v.includes(VALOR_DA_DIMENSAO[k]!(e)))) : lista
}

/* ───────────── Central: números e fila (rodada 7) ───────────── */

/** O mock de execuções para em 16/11; os 7 dias contam a partir da execução mais recente. */
const ULTIMA_EXECUCAO = new Date(`${execucoes.reduce((m, e) => e.inicio > m ? e.inicio : m, '').replace(' ', 'T')}:00`)
const diasAte = (inicio: string) => (ULTIMA_EXECUCAO.getTime() - new Date(`${inicio.replace(' ', 'T')}:00`).getTime()) / 86_400_000

/** Execuções com erro nos últimos 7 dias, da mais recente para a mais antiga. */
export const errosRecentes = () => execucoes.filter(e => e.estado === 'erro' && diasAte(e.inicio) <= 7).sort((a, b) => b.inicio.localeCompare(a.inicio))

/* ───────────── Números por agente, tirados das Execuções (rodada 7) ───────────── */

/** Créditos de uma execução: a soma das ações. */
export const creditosDaExecucao = (e: Execucao) => e.acoes.reduce((s, a) => s + a.creditos, 0)
/** As execuções de um agente, da mais recente para a mais antiga. */
export const execucoesDoAgente = (slug: string) => execucoes.filter(e => e.agente === slug)
/** Total de execuções e de créditos de cada agente, para a tabela de agentes. */
const TOTAIS_POR_AGENTE = execucoes.reduce((m, e) => {
  const t = m.get(e.agente) ?? { execucoes: 0, creditos: 0 }
  m.set(e.agente, { execucoes: t.execucoes + 1, creditos: t.creditos + creditosDaExecucao(e) })
  return m
}, new Map<string, { execucoes: number, creditos: number }>())
export const totaisDoAgente = (slug: string) => TOTAIS_POR_AGENTE.get(slug) ?? { execucoes: 0, creditos: 0 }

/** Cards ou Tabela, na Central. */
export const useVisaoDaCentral = () => useState<'cards' | 'tabela'>('cda-visao-central', () => 'cards')
