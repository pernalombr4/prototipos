/**
 * O estado do protótipo: lançamentos, timers, tarefas, visualizações e o
 * andaime (papel, fase, cenário). Tudo em memória: o reload volta ao começo.
 *
 * As regras que o protótipo prova, e que o back precisa garantir:
 * - 1 timer por pessoa. Iniciar outro grava o anterior e avisa, com Desfazer;
 * - o timer rodando é um lançamento sem fim, guardado no servidor (aqui, na
 *   memória). Ele aparece igual no topo, no campo da tarefa e no cartão;
 * - parar grava no mínimo 1 minuto;
 * - concluir a tarefa para os timers dela;
 * - editar duração, horário ou tarefa marca o lançamento como editado;
 * - quem registra na tarefa: criador, Responsável e colaboradores, e o owner.
 *   Lançar e editar por outra pessoa: owner ou cargo com a permissão nova.
 *
 * Rodada 10 (ritmo de envio):
 * - o status é de cada lançamento: não enviado, enviado, alterações
 *   solicitadas ou aprovado. O envio é um lote de lançamentos de uma pessoa
 *   num intervalo (dia, semana, mês, 1 lançamento ou o intervalo que ela
 *   escolheu). Só trava o lançamento enviado ou aprovado;
 * - o ritmo sai de 3 camadas (exceção por pessoa, grupo, padrão). Pessoa em 2
 *   grupos com regras diferentes fica em conflito até o owner escolher o
 *   grupo que vale; até lá, vale o ritmo mais curto e qualquer um dos
 *   aprovadores aprova;
 * - lançamento novo em período enviado ou aprovado entra como não enviado e
 *   segue num envio complementar;
 * - o envio guarda o intervalo, o lote e os aprovadores da hora do envio: mudar
 *   a regra depois não mexe no que já foi enviado.
 */
import type { EventoDaSemana, Lancamento, RegrasDeAprovacao, RegrasDeEnvio, Ritmo, StatusDaSemana, TarefaRapida, TimerAtivo, Visualizacao } from './mocks'
import { apontamentosIniciais, aprovacaoInicial, enviosExtrasIniciais, grupoQueValeInicial, grupos, historicoInicial, HOJE, idDoAprovadoDaFase4, idDoCaioDaFase4, idDoLancamentoTardio, ITEM_FORNECEDOR_ALFA, jornadaPadrao, jornadasPorPessoa, lancamentosDaFase4, lancamentosIniciais, motivosIniciais, pessoaPorId, pessoas, regrasDeEnvioIniciais, semanasIniciais, tarefas as tarefasIniciais, tarefasDaFase4, timersIniciais, visualizacoesIniciais } from './mocks'
import { dataDe, diasEntre, duracao, inicioDaSemana, inicioDoDia, mesmoDia, minutosEntre, paraInputData, somarDias, somarMeses } from './tempo'
import { textos } from './textos'

/* ---------- andaime ---------- */

/** Owner; membro com as permissões novas no cargo; membro sem elas; leitor (viewer). */
export type Papel = 'owner' | 'comPermissao' | 'membro' | 'leitor'
export type Fase = 'mvp' | 'fase2' | 'fase3' | 'fase4'
/** Rodada 12: 'categoria' é a listagem de uma categoria (Categorias › Contratos), com o item aberto na gaveta. */
export type Tela = 'tarefas' | 'timesheet' | 'categoria'
export type Cenario = 'normal' | 'esquecido'

/** Quem usa o protótipo é sempre a Bruna (pessoa 1). O papel muda o que ela pode. */
export const EU = 1

/* ---------- estado compartilhado (fica na memória do módulo) ---------- */

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x), (_, v) => (typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v) ? new Date(v) : v))

const lancamentos = ref<Lancamento[]>(clone(lancamentosIniciais))
const timers = ref<TimerAtivo[]>(clone(timersIniciais))
const tarefas = ref<TarefaRapida[]>(clone(tarefasIniciais))
const visualizacoes = ref<Visualizacao[]>(clone(visualizacoesIniciais))
const jornada = ref([...jornadaPadrao] as typeof jornadaPadrao)
const jornadas = ref({ ...jornadasPorPessoa })
const aprovacao = ref<RegrasDeAprovacao>(clone(aprovacaoInicial))
const regrasDeEnvio = ref<RegrasDeEnvio>(clone(regrasDeEnvioIniciais))
const grupoQueVale = ref<Record<number, string>>({ ...grupoQueValeInicial })

/* ---------- camadas e conflitos (rodada 10) ---------- */

const membrosDe = (g: string) => grupos.find(x => x.id === g)?.membros ?? []
export const gruposDe = (quem: number) => grupos.filter(g => g.membros.includes(quem)).map(g => g.id)

/**
 * As regras de grupo da pessoa. Com 2 ou mais regras diferentes, há conflito:
 * vale o grupo que o owner escolheu para ela; sem escolha, `regra` volta vazia
 * e quem chamou aplica a regra de conflito.
 */
function regraDoGrupo<R extends { grupo: string }>(quem: number, regras: R[], igual: (a: R, b: R) => boolean, principal: Record<number, string>) {
  const doQuem = regras.filter(r => membrosDe(r.grupo).includes(quem))
  if (!doQuem.length) return { regra: undefined, conflito: [] as R[] }
  const diferentes = doQuem.filter((r, i) => doQuem.findIndex(o => igual(o, r)) === i)
  if (diferentes.length < 2) return { regra: doQuem[0], conflito: [] as R[] }
  return { regra: doQuem.find(r => r.grupo === principal[quem]), conflito: doQuem }
}

export type OrigemDoAprovador = 'pessoa' | 'grupo' | 'padrao' | 'nenhum' | 'conflito'
/**
 * Quem aprova o envio da pessoa e por qual regra: exceção, grupo, padrão.
 * Conflito sem escolha do owner: qualquer um dos aprovadores dos grupos aprova.
 */
export function aprovadorDe(quem: number, regras: RegrasDeAprovacao = aprovacao.value, principal: Record<number, string> = grupoQueVale.value): { aprovador: number, aprovadores: number[], origem: OrigemDoAprovador, grupo?: string, grupos?: string[] } {
  const p = regras.porPessoa[quem]
  if (p !== undefined) return { aprovador: p, aprovadores: p ? [p] : [], origem: p ? 'pessoa' : 'nenhum' }
  const { regra, conflito } = regraDoGrupo(quem, regras.porGrupo, (a, b) => a.aprovador === b.aprovador, principal)
  const emConflito = conflito.length ? conflito.map(c => c.grupo) : undefined
  if (regra) return { aprovador: regra.aprovador, aprovadores: regra.aprovador ? [regra.aprovador] : [], origem: regra.aprovador ? 'grupo' : 'nenhum', grupo: regra.grupo, grupos: emConflito }
  if (conflito.length) {
    const ids = [...new Set(conflito.map(c => c.aprovador).filter(Boolean))].filter(x => x !== quem)
    return { aprovador: ids[0] ?? 0, aprovadores: ids, origem: 'conflito', grupos: emConflito }
  }
  return { aprovador: regras.padrao, aprovadores: regras.padrao ? [regras.padrao] : [], origem: regras.padrao ? 'padrao' : 'nenhum' }
}

export type OrigemDoRitmo = 'pessoa' | 'grupo' | 'padrao' | 'nenhuma' | 'conflito'
export interface RitmoResolvido { ritmo: Ritmo | null, livre: boolean, origem: OrigemDoRitmo, grupo?: string, grupos?: string[] }
/** Do mais curto ao mais longo: no conflito sem escolha, vale o mais curto. */
export const ordemDoRitmo: Record<Ritmo, number> = { lancamento: 0, diario: 1, semanal: 2, mensal: 3 }
/**
 * O ritmo de envio da pessoa e por qual regra: exceção, grupo, padrão. Sem
 * regra nenhuma, ela escolhe o intervalo e não tem prazo. Conflito sem escolha
 * do owner: vale o ritmo mais curto, e o intervalo livre só se todos os grupos
 * liberam. "A cada lançamento" nunca é livre: ele já envia sozinho.
 */
export function ritmoDe(quem: number, regras: RegrasDeEnvio = regrasDeEnvio.value, principal: Record<number, string> = grupoQueVale.value): RitmoResolvido {
  const p = regras.porPessoa[quem]
  if (p) return { ritmo: p.ritmo, livre: p.livre && p.ritmo !== 'lancamento', origem: 'pessoa' }
  const { regra, conflito } = regraDoGrupo(quem, regras.porGrupo, (a, b) => a.ritmo === b.ritmo && a.livre === b.livre, principal)
  const emConflito = conflito.length ? conflito.map(c => c.grupo) : undefined
  if (regra) return { ritmo: regra.ritmo, livre: regra.livre && regra.ritmo !== 'lancamento', origem: 'grupo', grupo: regra.grupo, grupos: emConflito }
  if (conflito.length) {
    const curto = [...conflito].sort((a, b) => ordemDoRitmo[a.ritmo] - ordemDoRitmo[b.ritmo])[0]!
    return { ritmo: curto.ritmo, livre: curto.ritmo !== 'lancamento' && conflito.every(c => c.livre), origem: 'conflito', grupo: curto.grupo, grupos: emConflito }
  }
  if (regras.padrao.ritmo) return { ritmo: regras.padrao.ritmo, livre: regras.padrao.livre && regras.padrao.ritmo !== 'lancamento', origem: 'padrao' }
  return { ritmo: null, livre: true, origem: 'nenhuma' }
}

export interface Conflito { quem: number, grupos: string[], envio: boolean, aprovador: boolean, escolhido?: string }
/** Quem está em 2 ou mais grupos com regras diferentes, de envio ou de aprovador. A exceção por pessoa desfaz o conflito daquela regra. */
export function conflitosDe(envio: RegrasDeEnvio, aprov: RegrasDeAprovacao, principal: Record<number, string>): Conflito[] {
  const lista: Conflito[] = []
  for (const p of pessoas.filter(x => x.tipo !== 'viewer')) {
    const e = envio.porPessoa[p.id] ? [] : regraDoGrupo(p.id, envio.porGrupo, (a, b) => a.ritmo === b.ritmo && a.livre === b.livre, {}).conflito.map(c => c.grupo)
    const a = aprov.porPessoa[p.id] !== undefined ? [] : regraDoGrupo(p.id, aprov.porGrupo, (x, y) => x.aprovador === y.aprovador, {}).conflito.map(c => c.grupo)
    if (!e.length && !a.length) continue
    const gs = [...new Set([...e, ...a])]
    lista.push({ quem: p.id, grupos: gs, envio: !!e.length, aprovador: !!a.length, escolhido: gs.includes(principal[p.id] ?? '') ? principal[p.id] : undefined })
  }
  return lista
}

/** O período do ritmo que contém a data. "A cada lançamento" usa o dia. */
export function periodoDoRitmo(r: Ritmo, d: Date) {
  if (r === 'semanal') { const s = inicioDaSemana(d); return { inicio: s, fim: somarDias(s, 7) } }
  if (r === 'mensal') { const m = new Date(d.getFullYear(), d.getMonth(), 1); return { inicio: m, fim: somarMeses(m, 1) } }
  const x = inicioDoDia(d)
  return { inicio: x, fim: somarDias(x, 1) }
}

/* ---------- o envio: um lote de lançamentos de uma pessoa num intervalo ---------- */

export type TipoDeEnvio = 'dia' | 'semana' | 'mes' | 'lancamento' | 'intervalo'
export type StatusDoPeriodo = StatusDaSemana | 'parcial'
export interface Envio {
  quem: number
  inicio: Date
  /** fim fora */
  fim: Date
  tipo: TipoDeEnvio
  /** Os lançamentos que foram no envio. */
  lote: number[]
  status: StatusDaSemana
  motivo: string
  historico: EventoDaSemana[]
  apontamentos: Record<number, string>
  /** Quem pode aprovar, gravado na hora do envio. */
  aprovadores: number[]
  /** Envio de lançamentos novos num período que já tinha envio. */
  complementar: boolean
}

export const chaveDoEnvio = (quem: number, inicio: Date, fim: Date) => `${quem}:${paraInputData(inicio)}:${paraInputData(fim)}`
export function lerChave(k: string) {
  const [q, a, b] = k.split(':')
  return { quem: Number(q), inicio: dataDe(a!, '00:00'), fim: dataDe(b!, '00:00') }
}
export function tipoDoIntervalo(inicio: Date, fim: Date): TipoDeEnvio {
  const dias = Math.round((fim.getTime() - inicio.getTime()) / 864e5)
  if (dias === 1) return 'dia'
  if (dias === 7 && inicio.getDay() === 1) return 'semana'
  if (inicio.getDate() === 1 && fim.getTime() === somarMeses(inicio, 1).getTime()) return 'mes'
  return 'intervalo'
}

/** Os envios do mock: as semanas da rodada 6 e os envios diários da Helena. */
function enviosIniciais(): Record<string, Envio> {
  const r: Record<string, Envio> = {}
  const lote = (quem: number, inicio: Date, fim: Date) => lancamentosIniciais
    .filter(l => l.quem === quem && l.inicio >= inicio && l.inicio < fim && l.id !== idDoLancamentoTardio).map(l => l.id)
  for (const [k, status] of Object.entries(semanasIniciais)) {
    const [q, d] = k.split(':')
    const quem = Number(q)
    const inicio = dataDe(d!, '00:00')
    const fim = somarDias(inicio, 7)
    const hist = clone(historicoInicial[k] ?? [])
    const aprovou = [...hist].reverse().find(e => e.tipo === 'aprovada' || e.tipo === 'alteracoes')?.quem
    r[chaveDoEnvio(quem, inicio, fim)] = {
      quem, inicio, fim, tipo: 'semana', lote: lote(quem, inicio, fim), status,
      motivo: motivosIniciais[k] ?? '', historico: hist, apontamentos: clone(apontamentosIniciais[k] ?? {}),
      aprovadores: aprovou ? [aprovou] : aprovadorDe(quem, aprovacaoInicial, grupoQueValeInicial).aprovadores, complementar: false,
    }
  }
  for (const x of enviosExtrasIniciais) {
    const { quem, inicio, fim } = lerChave(x.chave)
    r[x.chave] = {
      quem, inicio, fim, tipo: tipoDoIntervalo(inicio, fim), lote: lote(quem, inicio, fim), status: x.status,
      motivo: '', historico: clone(x.historico), apontamentos: {}, aprovadores: aprovadorDe(quem, aprovacaoInicial, grupoQueValeInicial).aprovadores, complementar: false,
    }
  }
  return r
}
const envios = ref<Record<string, Envio>>(enviosIniciais())

const papel = ref<Papel>('owner')
const fase = ref<Fase>('fase3')
const ORDEM_DA_FASE: Record<Fase, number> = { mvp: 1, fase2: 2, fase3: 3, fase4: 4 }

/* ---------- fase 4 (rodada 12): o dado de contratos entra e sai com a fase ---------- */

/**
 * O dado da fase 4 só existe na fase 4, para as fases 1 a 3 continuarem como
 * estavam: as tarefas e os lançamentos de contratos, o envio aprovado de 1
 * lançamento da Bruna e o lançamento do Caio no envio semanal dele. A tarefa
 * 101 passa ao fornecedor Alfa Embalagens (o tempo dela, de 4 semanas, não
 * cabe nos 12h 40m de CT-2291 dos requisitos). Sair da fase tira tudo, com o
 * que a pessoa fez nessas tarefas.
 */
const CHAVE_DO_APROVADO = `1:2026-11-30:2026-12-01:L${idDoAprovadoDaFase4}`
const CHAVE_DO_CAIO = '2:2026-11-30:2026-12-07'
function aplicarFase4(ligar: boolean) {
  const ids = new Set(tarefasDaFase4.map(x => x.id))
  const jaTem = tarefas.value.some(x => ids.has(x.id))
  if (ligar && !jaTem) {
    tarefas.value = [...tarefas.value.map(x => (x.id === 101 ? { ...x, item: ITEM_FORNECEDOR_ALFA } : x)), ...clone(tarefasDaFase4)]
    lancamentos.value = [...lancamentos.value, ...clone(lancamentosDaFase4)]
    const caio = envios.value[CHAVE_DO_CAIO]
    envios.value = {
      ...envios.value,
      ...(caio ? { [CHAVE_DO_CAIO]: { ...caio, lote: [...caio.lote, idDoCaioDaFase4] } } : {}),
      [CHAVE_DO_APROVADO]: {
        quem: 1, inicio: new Date(2026, 10, 30), fim: new Date(2026, 11, 1), tipo: 'lancamento', lote: [idDoAprovadoDaFase4], status: 'aprovada', motivo: '',
        historico: [{ tipo: 'enviada', quem: 1, em: new Date(2026, 10, 30, 12, 50) }, { tipo: 'aprovada', quem: 4, em: new Date(2026, 11, 1, 9, 20) }],
        apontamentos: {}, aprovadores: [4], complementar: false,
      },
    }
  }
  if (!ligar && jaTem) {
    const lids = new Set(lancamentosDaFase4.map(l => l.id))
    const itemOriginal = (id: number) => tarefasIniciais.find(x => x.id === id)?.item ?? null
    tarefas.value = tarefas.value.filter(x => !ids.has(x.id)).map(x => ({ ...x, item: itemOriginal(x.id) }))
    lancamentos.value = lancamentos.value
      .filter(l => !lids.has(l.id) && !(l.tarefa && ids.has(l.tarefa)))
      .map(({ item: _, ...l }) => l)
    timers.value = timers.value.filter(x => !(x.tarefa && ids.has(x.tarefa)))
    const { [CHAVE_DO_APROVADO]: _a, ...resto } = envios.value
    const caio = resto[CHAVE_DO_CAIO]
    envios.value = caio ? { ...resto, [CHAVE_DO_CAIO]: { ...caio, lote: caio.lote.filter(id => !lids.has(id)) } } : resto
  }
}
watch(fase, (f, antes) => {
  if (f === 'fase4') aplicarFase4(true)
  else if (antes === 'fase4') aplicarFase4(false)
})
const tela = ref<Tela>('tarefas')
const cenario = ref<Cenario>('normal')

/** O relógio do protótipo: começa em HOJE e anda com o tempo real desde que a tela abriu. */
const agora = ref(HOJE.getTime())
/** O painel "Registrar tempo" do timer do topo. Fica aqui para a grade vazia abri-lo, como o "Rastrear tempo" do ClickUp. */
const painelDoTimer = ref(false)
let tique: ReturnType<typeof setInterval> | undefined
let abertoEm = 0
function ligarRelogio() {
  if (tique || typeof window === 'undefined') return
  abertoEm = Date.now()
  tique = setInterval(() => { agora.value = HOJE.getTime() + (Date.now() - abertoEm) }, 1000)
}

let seq = 1000

export type PontoParaConferir =
  | { tipo: 'diaVazio', dias: Date[] }
  | { tipo: 'semTarefa' | 'editado' | 'sobreposicao', n: number }
  | { tipo: 'acima', minutos: number }
export const iconeDoPonto: Record<PontoParaConferir['tipo'], string> = {
  diaVazio: 'i-lucide-calendar-x', semTarefa: 'i-lucide-circle-help', editado: 'i-lucide-pencil-line', sobreposicao: 'i-lucide-layers', acima: 'i-lucide-trending-up',
}
export const iconeDaSemana = { aberta: 'i-lucide-circle-dashed', enviada: 'i-lucide-clock', alteracoes: 'i-lucide-message-square-warning', aprovada: 'i-lucide-circle-check', parcial: 'i-lucide-circle-dot-dashed' } as const
export const corDaSemana = { aberta: 'neutral', enviada: 'info', alteracoes: 'warning', aprovada: 'success', parcial: 'info' } as const

/** Um período com lançamento por enviar (ou um envio devolvido, para reenviar). */
export interface PeriodoPendente {
  chave: string
  inicio: Date
  fim: Date
  tipo: TipoDeEnvio
  lote: number[]
  minutos: number
  /** O período já tem envio: este vai como complementar. */
  complementar: boolean
  /** Envio devolvido com pedido de alterações: vai como reenvio. */
  devolvido: boolean
}

export const iconeDoStatus = { aberta: 'i-lucide-circle-dashed', enviada: 'i-lucide-clock', alteracoes: 'i-lucide-message-square-warning', aprovada: 'i-lucide-circle-check', parcial: 'i-lucide-circle-dot-dashed' } as const
export const corDoStatus = { aberta: 'neutral', enviada: 'info', alteracoes: 'warning', aprovada: 'success', parcial: 'info' } as const
export const textoDoStatus = { aberta: 'text-dimmed', enviada: 'text-info', alteracoes: 'text-warning', aprovada: 'text-success', parcial: 'text-info' } as const

export function useTimesheet() {
  onMounted(ligarRelogio)
  const t = useTextos(textos)
  const toast = useToast()

  const faseAte = (f: Fase) => ORDEM_DA_FASE[fase.value] >= ORDEM_DA_FASE[f]

  /* ---------- permissões ---------- */
  const ehOwner = computed(() => papel.value === 'owner')
  const podePorOutros = computed(() => papel.value === 'owner' || papel.value === 'comPermissao')
  const podeVerEquipe = computed(() => faseAte('fase2') && podePorOutros.value)
  const podeRegistrarAlgo = computed(() => papel.value !== 'leitor')

  function participa(x: TarefaRapida, quem = EU) {
    return x.creator === quem || x.assigned_to === quem || (x.collaborators ?? []).includes(quem)
  }
  function podeRegistrarNa(x: TarefaRapida | null | undefined) {
    if (papel.value === 'leitor') return false
    if (!x) return true
    return ehOwner.value || participa(x)
  }
  function podeEditar(l: Lancamento) {
    if (papel.value === 'leitor') return false
    if (faseAte('fase3') && lancamentoTravado(l) && !ehOwner.value) return false
    return l.quem === EU || podePorOutros.value
  }

  /* ---------- leitura ---------- */
  const tarefaPorId = (id: number | null | undefined) => tarefas.value.find(x => x.id === id) ?? null
  const timerDe = (quem = EU) => timers.value.find(x => x.quem === quem) ?? null
  const decorrido = (x: TimerAtivo) => Math.max(0, agora.value - x.inicio.getTime())
  /** O relógio na resolução do minuto: o quadro e a tabela só refazem quando o minuto vira. */
  const minutoAgora = computed(() => Math.floor(agora.value / 60000) * 60000)
  const minutos = (l: Lancamento) => minutosEntre(l.inicio, l.fim)

  /** Total da tarefa em minutos: lançamentos gravados mais os timers que estão rodando nela. */
  function totalDaTarefa(id: number, ate = agora.value) {
    const gravado = lancamentos.value.filter(l => l.tarefa === id).reduce((a, l) => a + minutos(l), 0)
    const rodando = timers.value.filter(x => x.tarefa === id).reduce((a, x) => a + Math.max(0, ate - x.inicio.getTime()) / 60000, 0)
    return gravado + rodando
  }
  const lancamentosDaTarefa = (id: number) => lancamentos.value.filter(l => l.tarefa === id)
  const lancamentosDe = (quem: number) => lancamentos.value.filter(l => l.quem === quem)
  function minutosNoDia(quem: number, diaRef: Date) {
    return lancamentos.value.filter(l => l.quem === quem && mesmoDia(l.inicio, diaRef)).reduce((a, l) => a + minutos(l), 0)
  }
  /** Horas da jornada daquela pessoa naquele dia (fase 3). */
  function jornadaNoDia(quem: number, diaRef: Date) {
    const j = jornadas.value[quem] ?? jornada.value
    return (j[(diaRef.getDay() + 6) % 7] ?? 0) * 60
  }
  function sobreposicoes(quem: number, inicio: Date, fim: Date, ignorar?: number) {
    return lancamentos.value.filter(l => l.quem === quem && l.id !== ignorar && l.inicio < fim && l.fim > inicio)
  }
  /* ---------- envios e status por lançamento (rodada 10) ---------- */

  /** Em que envio está cada lançamento. Só contam os envios que valem: enviados, devolvidos e aprovados. */
  const indice = computed(() => {
    const m = new Map<number, string>()
    for (const [k, e] of Object.entries(envios.value)) if (e.status !== 'aberta') for (const id of e.lote) m.set(id, k)
    return m
  })
  const envioDoLancamento = (id: number) => indice.value.get(id) ?? null
  function statusDoLancamento(l: Lancamento): StatusDaSemana {
    const k = indice.value.get(l.id)
    return k ? envios.value[k]!.status : 'aberta'
  }
  /** Só trava o que foi enviado ou aprovado. */
  const lancamentoTravado = (l: Lancamento) => ['enviada', 'aprovada'].includes(statusDoLancamento(l))
  const naoEnviados = (quem: number, inicio?: Date, fim?: Date) => lancamentos.value
    .filter(l => l.quem === quem && !indice.value.has(l.id) && (!inicio || l.inicio >= inicio) && (!fim || l.inicio < fim))
    .sort((a, b) => a.inicio.getTime() - b.inicio.getTime())

  /** O status de um intervalo para a pessoa, pelo status dos lançamentos dele. */
  function statusDoIntervalo(quem: number, inicio: Date, fim: Date): StatusDoPeriodo {
    const ls = lancamentos.value.filter(l => l.quem === quem && l.inicio >= inicio && l.inicio < fim)
    if (!ls.length) return Object.values(envios.value).find(e => e.quem === quem && e.status !== 'aberta' && e.inicio < fim && e.fim > inicio)?.status ?? 'aberta'
    const st = ls.map(statusDoLancamento)
    if (st.includes('alteracoes')) return 'alteracoes'
    if (st.every(s => s === 'aprovada')) return 'aprovada'
    if (st.every(s => s !== 'aberta')) return 'enviada'
    return st.every(s => s === 'aberta') ? 'aberta' : 'parcial'
  }

  /** O envio pela chave. Sem envio gravado, um envio virtual com o que está por enviar no intervalo. */
  function envioPor(k: string): Envio {
    const e = envios.value[k]
    if (e && e.status !== 'aberta') return e
    // sem envio, ou envio retirado: o lote é o que está por enviar no intervalo
    const { quem, inicio, fim } = lerChave(k)
    const id = /:L(\d+)$/.exec(k)?.[1]
    return {
      quem, inicio, fim, tipo: id ? 'lancamento' : tipoDoIntervalo(inicio, fim),
      lote: id ? [Number(id)] : naoEnviados(quem, inicio, fim).map(l => l.id),
      status: 'aberta', motivo: e?.motivo ?? '', historico: e?.historico ?? [], apontamentos: {}, aprovadores: aprovadorDe(quem).aprovadores,
      complementar: !e && /:c\d+$/.test(k),
    }
  }
  function lancamentosDoEnvio(k: string) {
    const ids = new Set(envioPor(k).lote)
    return lancamentos.value.filter(l => ids.has(l.id)).sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
  }
  /** Os envios da pessoa que valem (enviados, devolvidos, aprovados), do mais novo ao mais antigo. */
  const enviosDe = (quem: number) => Object.entries(envios.value)
    .filter(([, e]) => e.quem === quem && e.status !== 'aberta')
    .sort((a, b) => b[1].inicio.getTime() - a[1].inicio.getTime() || b[0].localeCompare(a[0]))
  const temEnvioNoIntervalo = (quem: number, inicio: Date, fim: Date) => Object.values(envios.value)
    .some(e => e.quem === quem && e.status !== 'aberta' && e.inicio < fim && e.fim > inicio)

  /** Período que já tem envio ganha um envio complementar (sufixo :c<n>). */
  function chaveLivre(base: string) {
    const e = envios.value[base]
    if (!e || e.status === 'aberta') return base
    let n = 1
    while (envios.value[`${base}:c${n}`] && envios.value[`${base}:c${n}`]!.status !== 'aberta') n++
    return `${base}:c${n}`
  }

  /**
   * O que a pessoa tem por enviar, pelo ritmo dela: cada dia, semana ou mês
   * com lançamento não enviado que já começou, ou cada lançamento. Entram também
   * os envios devolvidos, para reenviar. Sem ritmo (intervalo livre sem regra),
   * agrupa por semana só para mostrar.
   */
  function periodosPendentes(quem: number): PeriodoPendente[] {
    const r = ritmoDe(quem)
    const agoraD = new Date(agora.value)
    const mapa = new Map<string, PeriodoPendente>()
    for (const [k, e] of Object.entries(envios.value)) {
      if (e.quem !== quem || e.status !== 'alteracoes') continue
      mapa.set(k, { chave: k, inicio: e.inicio, fim: e.fim, tipo: e.tipo, lote: [...e.lote], minutos: lancamentosDoEnvio(k).reduce((a, l) => a + minutos(l), 0), complementar: e.complementar, devolvido: true })
    }
    for (const l of naoEnviados(quem)) {
      if (r.ritmo === 'lancamento') {
        if (l.inicio > agoraD) continue
        const { inicio, fim } = periodoDoRitmo('diario', l.inicio)
        const k = `${chaveDoEnvio(quem, inicio, fim)}:L${l.id}`
        mapa.set(k, { chave: k, inicio, fim, tipo: 'lancamento', lote: [l.id], minutos: minutos(l), complementar: false, devolvido: false })
        continue
      }
      const { inicio, fim } = periodoDoRitmo(r.ritmo ?? 'semanal', l.inicio)
      if (inicio > agoraD) continue
      const base = chaveDoEnvio(quem, inicio, fim)
      const devolvido = envios.value[base]?.status === 'alteracoes'
      // período que já tem envio: a chave é a do envio complementar que vai nascer
      const k = devolvido ? base : chaveLivre(base)
      const p = mapa.get(k) ?? { chave: k, inicio, fim, tipo: tipoDoIntervalo(inicio, fim), lote: [], minutos: 0, complementar: !devolvido && temEnvioNoIntervalo(quem, inicio, fim), devolvido }
      p.lote.push(l.id)
      p.minutos += minutos(l)
      mapa.set(k, p)
    }
    return [...mapa.values()].sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
  }

  /** O prazo do período: dias úteis depois do último dia, na hora da regra. Sem ritmo, ou a cada lançamento, não há prazo. */
  function prazoDe(quem: number, fim: Date): Date | null {
    const r = ritmoDe(quem)
    if (!r.ritmo || r.ritmo === 'lancamento') return null
    let d = somarDias(fim, -1)
    let n = regrasDeEnvio.value.prazo.diasUteis
    while (n > 0) {
      d = somarDias(d, 1)
      if (![0, 6].includes(d.getDay())) n--
    }
    const [h, m] = regrasDeEnvio.value.prazo.hora.split(':').map(Number)
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), h ?? 18, m ?? 0)
  }

  /**
   * Envia um lote. Envio devolvido volta como reenviado, com o que entrou no
   * intervalo depois; período que já tem envio ganha um envio complementar.
   */
  function enviar(quem: number, inicio: Date, fim: Date, opcoes: { chave?: string, lote?: number[] } = {}) {
    const base = opcoes.chave ?? chaveDoEnvio(quem, inicio, fim)
    if (envios.value[base]?.status === 'alteracoes') {
      definirStatus(base, 'enviada')
      return base
    }
    const k = chaveLivre(base)
    const anterior = envios.value[k]
    const lote = opcoes.lote ?? naoEnviados(quem, inicio, fim).map(l => l.id)
    const porLancamento = /:L\d+$/.test(k)
    const complementar = k !== base || temEnvioNoIntervalo(quem, inicio, fim)
    envios.value = {
      ...envios.value,
      [k]: {
        quem, inicio, fim, tipo: porLancamento ? 'lancamento' : tipoDoIntervalo(inicio, fim), lote, status: 'enviada', motivo: '',
        historico: [...(anterior?.historico ?? []), { tipo: 'enviada', quem, em: new Date(agora.value) }],
        apontamentos: {}, aprovadores: aprovadorDe(quem).aprovadores, complementar,
      },
    }
    return k
  }

  /**
   * Muda o status do envio e grava o evento no histórico (rodada 7).
   * Enviar depois de um pedido de alterações vira "reenviado"; voltar de enviado
   * para não enviado é "retirado" (quem enviou); de aprovado, "reaberto". Envio
   * retirado ou reaberto solta os lançamentos: eles voltam a não enviados.
   */
  function definirStatus(k: string, s: StatusDaSemana, motivo?: string, linhas?: Record<number, string>) {
    const e = envioPor(k)
    const antes = e.status
    const tipo: EventoDaSemana['tipo'] = s === 'enviada' ? (antes === 'alteracoes' ? 'reenviada' : 'enviada')
      : s === 'aberta' ? (antes === 'aprovada' ? 'reaberta' : 'retirada')
        : s
    const autor = tipo === 'enviada' || tipo === 'reenviada' || tipo === 'retirada' ? e.quem : EU
    const ev: EventoDaSemana = { tipo, quem: autor, em: new Date(agora.value) }
    const novo: Envio = { ...e, status: s }
    if (motivo !== undefined) novo.motivo = motivo
    if (s === 'alteracoes') {
      if (motivo) ev.texto = motivo
      if (linhas && Object.keys(linhas).length) ev.apontamentos = { ...linhas }
      novo.apontamentos = { ...(linhas ?? {}) }
    }
    if (s === 'aprovada' || s === 'aberta') novo.apontamentos = {}
    if (s === 'enviada') {
      // o lote leva o que entrou no intervalo depois, sem tirar lançamento de outro envio
      const extra = e.tipo === 'lancamento' ? [] : naoEnviados(e.quem, e.inicio, e.fim).map(l => l.id)
      novo.lote = [...new Set([...e.lote, ...extra])].filter(id => (indice.value.get(id) ?? k) === k && lancamentos.value.some(l => l.id === id))
      novo.aprovadores = aprovadorDe(e.quem).aprovadores
    }
    novo.historico = [...e.historico, ev]
    envios.value = { ...envios.value, [k]: novo }
  }
  const statusDoEnvio = (k: string) => envioPor(k).status
  const motivoDa = (k: string) => envioPor(k).motivo
  const historicoDa = (k: string) => envioPor(k).historico
  const apontamentosDa = (k: string) => envioPor(k).apontamentos
  /** Quando o envio saiu pela última vez (null: nunca). */
  const enviadaEm = (k: string) => [...historicoDa(k)].reverse().find(e => e.tipo === 'enviada' || e.tipo === 'reenviada')?.em ?? null
  function comentar(k: string, texto: string) {
    const e = envioPor(k)
    envios.value = { ...envios.value, [k]: { ...e, historico: [...e.historico, { tipo: 'comentario', quem: EU, em: new Date(agora.value), texto }] } }
  }
  /** Foto do envio para o Desfazer do aprovar. */
  const fotoDoEnvio = (k: string) => ({ k, e: envios.value[k] })
  function restaurar(f: ReturnType<typeof fotoDoEnvio>) {
    const { [f.k]: _, ...resto } = envios.value
    envios.value = f.e ? { ...resto, [f.k]: f.e } : resto
  }

  /** "Envio diário", "Semana de 30 nov a 6 dez" e assim por diante: o rótulo curto do período do envio. */
  function rotuloDoEnvio(e: Pick<Envio, 'inicio' | 'fim' | 'tipo' | 'lote'>) {
    const loc = t.value.locale
    const curto = new Intl.DateTimeFormat(loc, { day: '2-digit', month: 'short' })
    if (e.tipo === 'lancamento') {
      const l = lancamentos.value.find(x => x.id === e.lote[0])
      const dia = new Intl.DateTimeFormat(loc, { weekday: 'short', day: '2-digit', month: '2-digit' }).format(e.inicio)
      const hora = l ? new Intl.DateTimeFormat(loc, { hour: '2-digit', minute: '2-digit' }).format(l.inicio) : ''
      return t.value.ritmo.rotuloLancamento(dia, hora)
    }
    if (e.tipo === 'dia') {
      const x = new Intl.DateTimeFormat(loc, { weekday: 'long', day: '2-digit', month: 'short' }).format(e.inicio)
      return x.charAt(0).toUpperCase() + x.slice(1)
    }
    if (e.tipo === 'mes') {
      const x = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric' }).format(e.inicio)
      return x.charAt(0).toUpperCase() + x.slice(1)
    }
    return `${curto.format(e.inicio)} - ${curto.format(somarDias(e.fim, -1))}`
  }

  /**
   * Rodada 7, acréscimo do ENSPACE: o que a revisão aponta sozinha, para o
   * aprovador não precisar caçar na grade. O ClickUp mostra só "Acima da
   * capacidade". Rodada 10: vale para o lote do envio; no envio de 1
   * lançamento, sem dia vazio nem jornada.
   */
  function pontosDoEnvio(k: string): PontoParaConferir[] {
    const e = envioPor(k)
    const ls = lancamentosDoEnvio(k)
    const hojeD = new Date(agora.value)
    const pontos: PontoParaConferir[] = []
    if (e.tipo !== 'lancamento') {
      const vazios = diasEntre(e.inicio, e.fim).filter(d => d <= hojeD && jornadaNoDia(e.quem, d) > 0 && !ls.some(l => mesmoDia(l.inicio, d)))
      if (vazios.length && !e.complementar) pontos.push({ tipo: 'diaVazio', dias: vazios })
    }
    const semTarefa = ls.filter(l => !l.tarefa).length
    if (semTarefa) pontos.push({ tipo: 'semTarefa', n: semTarefa })
    const editados = ls.filter(l => l.editado).length
    if (editados) pontos.push({ tipo: 'editado', n: editados })
    const todos = lancamentos.value.filter(l => l.quem === e.quem)
    const sobre = ls.filter(l => todos.some(o => o.id !== l.id && o.inicio < l.fim && o.fim > l.inicio)).length
    if (sobre) pontos.push({ tipo: 'sobreposicao', n: sobre })
    if (e.tipo !== 'lancamento' && !e.complementar) {
      const registrado = ls.reduce((a, l) => a + minutos(l), 0)
      const jornadaDoPeriodo = diasEntre(e.inicio, e.fim).reduce((a, d) => a + jornadaNoDia(e.quem, d), 0)
      if (registrado > jornadaDoPeriodo) pontos.push({ tipo: 'acima', minutos: registrado - jornadaDoPeriodo })
    }
    return pontos
  }
  function descreverPonto(p: PontoParaConferir) {
    const r = t.value.revisao.ponto
    if (p.tipo === 'diaVazio') {
      const f = new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit' })
      return r.diaVazio(p.dias.map(d => f.format(d)).join(', '))
    }
    if (p.tipo === 'acima') return r.acima(duracao(p.minutos))
    return r[p.tipo](p.n)
  }

  const nomeDaTarefa = (id: number | null) => (id ? tarefaPorId(id)?.name ?? '' : t.value.geral.semTarefa)

  /* ---------- escrita ---------- */

  function gravarTimer(x: TimerAtivo, fim = new Date(agora.value)): Lancamento {
    const min = Math.max(1, Math.round(minutosEntre(x.inicio, fim)))
    const l: Lancamento = {
      id: seq++, quem: x.quem, tarefa: x.tarefa, inicio: x.inicio,
      fim: new Date(x.inicio.getTime() + min * 60000), nota: x.nota, faturavel: x.faturavel, origem: 'timer', editado: false,
    }
    lancamentos.value = [...lancamentos.value, l]
    timers.value = timers.value.filter(y => y !== x)
    autoEnviar(l)
    return l
  }

  /** Rodada 10: no ritmo "a cada lançamento", o lançamento salvo já vai para aprovação. */
  function autoEnviar(l: Lancamento) {
    if (!faseAte('fase3') || ritmoDe(l.quem).ritmo !== 'lancamento') return false
    const { inicio, fim } = periodoDoRitmo('diario', l.inicio)
    enviar(l.quem, inicio, fim, { chave: `${chaveDoEnvio(l.quem, inicio, fim)}:L${l.id}`, lote: [l.id] })
    return true
  }

  /** Inicia o timer. Se a pessoa já tem um rodando, grava o anterior e avisa, com Desfazer. */
  function iniciar(tarefa: number | null, opcoes: { quem?: number, nota?: string, faturavel?: boolean } = {}) {
    const quem = opcoes.quem ?? EU
    const anterior = timerDe(quem)
    let gravado: Lancamento | null = null
    if (anterior) gravado = gravarTimer(anterior)
    const novo: TimerAtivo = { quem, tarefa, inicio: new Date(agora.value), nota: opcoes.nota ?? '', faturavel: opcoes.faturavel ?? false }
    timers.value = [...timers.value, novo]
    if (anterior && gravado) {
      const g = gravado
      toast.add({
        icon: 'i-lucide-timer-off',
        title: t.value.toasts.timerTrocado(nomeDaTarefa(anterior.tarefa), duracao(minutos(g))),
        description: t.value.toasts.timerTrocadoDescricao(nomeDaTarefa(tarefa)),
        actions: [{
          label: t.value.geral.desfazer, color: 'neutral', variant: 'outline',
          onClick: () => {
            lancamentos.value = lancamentos.value.filter(l => l.id !== g.id)
            timers.value = [...timers.value.filter(y => y !== novo), anterior]
          },
        }],
      })
    }
  }

  /** Para o timer da pessoa e grava o lançamento (mínimo de 1 minuto). */
  function parar(quem = EU) {
    const x = timerDe(quem)
    if (!x) return null
    const l = gravarTimer(x)
    toast.add({
      icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.timerParado(duracao(minutos(l)), nomeDaTarefa(l.tarefa)),
      description: indice.value.has(l.id) ? t.value.ritmo.enviadoSozinho : undefined,
    })
    return l
  }

  /** Ajusta o fim do timer esquecido e grava. */
  function pararEm(fim: Date, quem = EU) {
    const x = timerDe(quem)
    if (!x) return null
    return gravarTimer(x, fim)
  }

  function descartar(quem = EU) {
    timers.value = timers.value.filter(x => x.quem !== quem)
  }

  function registrar(dados: Omit<Lancamento, 'id' | 'origem' | 'editado'>) {
    const l: Lancamento = { ...dados, id: seq++, origem: 'manual', editado: false }
    lancamentos.value = [...lancamentos.value, l]
    const foi = autoEnviar(l)
    toast.add({
      icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.registrado(duracao(minutos(l)), nomeDaTarefa(l.tarefa)),
      description: foi ? t.value.ritmo.enviadoSozinho : undefined,
    })
    return l
  }

  /** "+ Nova tarefa" do seletor da grade: cria a tarefa rápida na memória (no produto, o formulário de criação da tarefa). */
  function criarTarefa(dados: Pick<TarefaRapida, 'name' | 'description' | 'assigned_to' | 'priority' | 'due_date'>) {
    const id = seq++
    const x: TarefaRapida = {
      ...dados, id, reference: `QT${String(id).padStart(4, '0')}A7F3C9E2B1D84F6A`, status: 'pending', creator: EU, collaborators: [],
      completed_at: null, completed_by: null, node_execution: null, item: null, type: 'generic', created_at: new Date(agora.value),
    }
    tarefas.value = [...tarefas.value, x]
    toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.tarefaCriada(x.name) })
    return x
  }

  /**
   * Rodada 10: lançamento levado para fora do intervalo do envio sai do lote e
   * volta a não enviado (o envio não pode guardar tempo de outro período).
   */
  function atualizar(id: number, patch: Partial<Lancamento>) {
    lancamentos.value = lancamentos.value.map(l => (l.id === id ? { ...l, ...patch, editado: true } : l))
    const k = indice.value.get(id)
    const e = k ? envios.value[k] : undefined
    if (k && e && patch.inicio && (patch.inicio < e.inicio || patch.inicio >= e.fim)) {
      envios.value = { ...envios.value, [k]: { ...e, lote: e.lote.filter(x => x !== id) } }
      toast.add({ icon: 'i-lucide-info', title: t.value.ritmo.saiuDoEnvio })
    }
  }

  function excluir(id: number) {
    const l = lancamentos.value.find(x => x.id === id)
    if (!l) return
    lancamentos.value = lancamentos.value.filter(x => x.id !== id)
    toast.add({
      icon: 'i-lucide-trash-2',
      title: t.value.toasts.excluido(duracao(minutos(l))),
      actions: [{ label: t.value.geral.desfazer, color: 'neutral', variant: 'outline', onClick: () => { lancamentos.value = [...lancamentos.value, l] } }],
    })
  }

  /** Concluir a tarefa para os timers que estão rodando nela (acréscimo do ENSPACE ao ClickUp). */
  function concluir(id: number) {
    const x = tarefaPorId(id)
    if (!x) return
    const rodando = timers.value.filter(y => y.tarefa === id)
    for (const y of rodando) gravarTimer(y)
    tarefas.value = tarefas.value.map(y => (y.id === id ? { ...y, status: 'completed', completed_at: new Date(agora.value), completed_by: EU } : y))
    toast.add({
      icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.concluida,
      description: rodando.length ? t.value.toasts.concluidaComTimer(rodando.length) : undefined,
    })
  }

  function mudarStatus(id: number, status: TarefaRapida['status']) {
    if (status === 'completed') return concluir(id)
    tarefas.value = tarefas.value.map(y => (y.id === id ? { ...y, status, completed_at: null, completed_by: null } : y))
  }

  /** Cenário "timer esquecido": o timer da Bruna rodando desde ontem às 17:20. */
  function trocarCenario(c: Cenario) {
    cenario.value = c
    descartar(EU)
    if (c === 'esquecido') timers.value = [...timers.value, { quem: EU, tarefa: 101, inicio: new Date(agora.value - (17 * 60 + 20) * 60000), nota: '', faturavel: true }]
  }

  return {
    painelDoTimer,
    t, agora, minutoAgora, papel, fase, tela, cenario, faseAte,
    lancamentos, timers, tarefas, visualizacoes, envios, jornada, jornadas, aprovacao, regrasDeEnvio, grupoQueVale,
    ehOwner, podePorOutros, podeVerEquipe, podeRegistrarAlgo, participa, podeRegistrarNa, podeEditar,
    tarefaPorId, timerDe, decorrido, minutos, totalDaTarefa, lancamentosDaTarefa, lancamentosDe, minutosNoDia,
    jornadaNoDia, sobreposicoes, nomeDaTarefa, pessoaPorId,
    envioDoLancamento, statusDoLancamento, lancamentoTravado, naoEnviados, statusDoIntervalo, envioPor, lancamentosDoEnvio, enviosDe,
    periodosPendentes, prazoDe, enviar, definirStatus, statusDoEnvio, motivoDa, historicoDa, apontamentosDa, enviadaEm, comentar,
    fotoDoEnvio, restaurar, rotuloDoEnvio, pontosDoEnvio, descreverPonto,
    iniciar, parar, pararEm, descartar, registrar, criarTarefa, atualizar, excluir, concluir, mudarStatus, trocarCenario,
  }
}

export type Timesheet = ReturnType<typeof useTimesheet>
