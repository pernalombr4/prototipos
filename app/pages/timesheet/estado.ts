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
 */
import type { EventoDaSemana, Lancamento, RegrasDeAprovacao, StatusDaSemana, TarefaRapida, TimerAtivo, Visualizacao } from './mocks'
import { apontamentosIniciais, aprovacaoInicial, grupos, historicoInicial, HOJE, jornadaPadrao, jornadasPorPessoa, lancamentosIniciais, motivosIniciais, pessoaPorId, semanasIniciais, tarefas as tarefasIniciais, timersIniciais, visualizacoesIniciais } from './mocks'
import { diasDaSemana, duracao, inicioDaSemana, mesmoDia, minutosEntre, paraInputData, somarDias } from './tempo'
import { textos } from './textos'

/* ---------- andaime ---------- */

/** Owner; membro com as permissões novas no cargo; membro sem elas; leitor (viewer). */
export type Papel = 'owner' | 'comPermissao' | 'membro' | 'leitor'
export type Fase = 'mvp' | 'fase2' | 'fase3'
export type Tela = 'tarefas' | 'timesheet'
export type Cenario = 'normal' | 'esquecido'

/** Quem usa o protótipo é sempre a Bruna (pessoa 1). O papel muda o que ela pode. */
export const EU = 1

/* ---------- estado compartilhado (fica na memória do módulo) ---------- */

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x), (_, v) => (typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v) ? new Date(v) : v))

const lancamentos = ref<Lancamento[]>(clone(lancamentosIniciais))
const timers = ref<TimerAtivo[]>(clone(timersIniciais))
const tarefas = ref<TarefaRapida[]>(clone(tarefasIniciais))
const visualizacoes = ref<Visualizacao[]>(clone(visualizacoesIniciais))
const semanas = ref<Record<string, StatusDaSemana>>({ ...semanasIniciais })
const motivos = ref<Record<string, string>>({ ...motivosIniciais })
const historico = ref<Record<string, EventoDaSemana[]>>(clone(historicoInicial))
const apontamentos = ref<Record<string, Record<number, string>>>(clone(apontamentosIniciais))
const jornada = ref([...jornadaPadrao] as typeof jornadaPadrao)
const jornadas = ref({ ...jornadasPorPessoa })
const aprovacao = ref<RegrasDeAprovacao>(clone(aprovacaoInicial))

export type OrigemDoAprovador = 'pessoa' | 'grupo' | 'padrao' | 'nenhum'
/** Quem aprova a semana da pessoa e por qual regra: exceção, grupo, padrão. */
export function aprovadorDe(quem: number, regras: RegrasDeAprovacao = aprovacao.value): { aprovador: number, origem: OrigemDoAprovador, grupo?: string } {
  const p = regras.porPessoa[quem]
  if (p !== undefined) return { aprovador: p, origem: p ? 'pessoa' : 'nenhum' }
  const r = regras.porGrupo.find(g => grupos.find(x => x.id === g.grupo)?.membros.includes(quem))
  if (r) return { aprovador: r.aprovador, origem: r.aprovador ? 'grupo' : 'nenhum', grupo: r.grupo }
  return { aprovador: regras.padrao, origem: regras.padrao ? 'padrao' : 'nenhum' }
}

const papel = ref<Papel>('owner')
const fase = ref<Fase>('fase3')
const tela = ref<Tela>('tarefas')
const cenario = ref<Cenario>('normal')

/** O relógio do protótipo: começa em HOJE e anda com o tempo real desde que a tela abriu. */
const agora = ref(HOJE.getTime())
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
export const iconeDaSemana = { aberta: 'i-lucide-circle-dashed', enviada: 'i-lucide-clock', alteracoes: 'i-lucide-message-square-warning', aprovada: 'i-lucide-circle-check' } as const
export const corDaSemana = { aberta: 'neutral', enviada: 'info', alteracoes: 'warning', aprovada: 'success' } as const

export function useTimesheet() {
  onMounted(ligarRelogio)
  const t = useTextos(textos)
  const toast = useToast()

  const faseAte = (f: Fase) => ({ mvp: 1, fase2: 2, fase3: 3 }[fase.value] >= { mvp: 1, fase2: 2, fase3: 3 }[f])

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
    if (faseAte('fase3') && semanaTravada(l.quem, l.inicio) && !ehOwner.value) return false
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
  /* ---------- status da semana (rodada 6: por pessoa e por semana) ---------- */
  const chaveDaSemana = (quem: number, d: Date) => `${quem}:${paraInputData(inicioDaSemana(d))}`
  const statusDa = (quem: number, d: Date): StatusDaSemana => semanas.value[chaveDaSemana(quem, d)] ?? 'aberta'
  const motivoDa = (quem: number, d: Date) => motivos.value[chaveDaSemana(quem, d)] ?? ''
  /**
   * Muda o status e grava o evento no histórico da semana (rodada 7).
   * Enviar depois de um pedido de alterações vira "reenviada"; voltar de enviada
   * para aberta é "retirada" (quem enviou); de aprovada para aberta, "reaberta".
   */
  function definirStatus(quem: number, d: Date, s: StatusDaSemana, motivo?: string, linhas?: Record<number, string>) {
    const k = chaveDaSemana(quem, d)
    const antes = statusDa(quem, d)
    semanas.value = { ...semanas.value, [k]: s }
    if (motivo !== undefined) motivos.value = { ...motivos.value, [k]: motivo }
    const tipo: EventoDaSemana['tipo'] = s === 'enviada' ? (antes === 'alteracoes' ? 'reenviada' : 'enviada')
      : s === 'aberta' ? (antes === 'aprovada' ? 'reaberta' : 'retirada')
        : s
    const autor = tipo === 'enviada' || tipo === 'reenviada' || tipo === 'retirada' ? quem : EU
    const ev: EventoDaSemana = { tipo, quem: autor, em: new Date(agora.value) }
    if (s === 'alteracoes') {
      if (motivo) ev.texto = motivo
      if (linhas && Object.keys(linhas).length) ev.apontamentos = { ...linhas }
      apontamentos.value = { ...apontamentos.value, [k]: { ...(linhas ?? {}) } }
    }
    if (s === 'aprovada' || s === 'aberta') {
      const { [k]: _, ...resto } = apontamentos.value
      apontamentos.value = resto
    }
    historico.value = { ...historico.value, [k]: [...(historico.value[k] ?? []), ev] }
  }
  const semanaTravada = (quem: number, d: Date) => ['enviada', 'aprovada'].includes(statusDa(quem, d))
  const historicoDa = (quem: number, d: Date) => historico.value[chaveDaSemana(quem, d)] ?? []
  const apontamentosDa = (quem: number, d: Date) => apontamentos.value[chaveDaSemana(quem, d)] ?? {}
  /** Quando a semana foi enviada pela última vez (null: nunca). */
  const enviadaEm = (quem: number, d: Date) => [...historicoDa(quem, d)].reverse().find(e => e.tipo === 'enviada' || e.tipo === 'reenviada')?.em ?? null
  function comentar(quem: number, d: Date, texto: string) {
    const k = chaveDaSemana(quem, d)
    historico.value = { ...historico.value, [k]: [...(historico.value[k] ?? []), { tipo: 'comentario', quem: EU, em: new Date(agora.value), texto }] }
  }
  /** Foto da semana para o Desfazer do aprovar: status, motivo, histórico e linhas apontadas. */
  function fotoDaSemana(quem: number, d: Date) {
    const k = chaveDaSemana(quem, d)
    return { k, status: semanas.value[k], motivo: motivos.value[k], historico: historico.value[k], apontamentos: apontamentos.value[k] }
  }
  function restaurar(f: ReturnType<typeof fotoDaSemana>) {
    const tirar = <T>(r: Record<string, T>, v: T | undefined) => {
      const { [f.k]: _, ...resto } = r
      return v === undefined ? resto : { ...resto, [f.k]: v }
    }
    semanas.value = tirar(semanas.value, f.status)
    motivos.value = tirar(motivos.value, f.motivo)
    historico.value = tirar(historico.value, f.historico)
    apontamentos.value = tirar(apontamentos.value, f.apontamentos)
  }

  /**
   * Rodada 7, acréscimo do ENSPACE: o que a revisão aponta sozinha, para o
   * aprovador não precisar caçar na grade. O ClickUp mostra só "Acima da
   * capacidade".
   */
  function pontosDaSemana(quem: number, segunda: Date): PontoParaConferir[] {
    const fim = somarDias(segunda, 7)
    const ls = lancamentos.value.filter(l => l.quem === quem && l.inicio >= segunda && l.inicio < fim)
    const hojeD = new Date(agora.value)
    const pontos: PontoParaConferir[] = []
    const vazios = diasDaSemana(segunda).filter(d => d <= hojeD && jornadaNoDia(quem, d) > 0 && !ls.some(l => mesmoDia(l.inicio, d)))
    if (vazios.length) pontos.push({ tipo: 'diaVazio', dias: vazios })
    const semTarefa = ls.filter(l => !l.tarefa).length
    if (semTarefa) pontos.push({ tipo: 'semTarefa', n: semTarefa })
    const editados = ls.filter(l => l.editado).length
    if (editados) pontos.push({ tipo: 'editado', n: editados })
    const sobre = ls.filter(l => ls.some(o => o !== l && o.inicio < l.fim && o.fim > l.inicio)).length
    if (sobre) pontos.push({ tipo: 'sobreposicao', n: sobre })
    const registrado = ls.reduce((a, l) => a + minutos(l), 0)
    const jornadaSemana = diasDaSemana(segunda).reduce((a, d) => a + jornadaNoDia(quem, d), 0)
    if (registrado > jornadaSemana) pontos.push({ tipo: 'acima', minutos: registrado - jornadaSemana })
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
    return l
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
    toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.timerParado(duracao(minutos(l)), nomeDaTarefa(l.tarefa)) })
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
    toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.registrado(duracao(minutos(l)), nomeDaTarefa(l.tarefa)) })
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

  function atualizar(id: number, patch: Partial<Lancamento>) {
    lancamentos.value = lancamentos.value.map(l => (l.id === id ? { ...l, ...patch, editado: true } : l))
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
    t, agora, minutoAgora, papel, fase, tela, cenario, faseAte,
    lancamentos, timers, tarefas, visualizacoes, semanas, jornada, jornadas, aprovacao,
    ehOwner, podePorOutros, podeVerEquipe, podeRegistrarAlgo, participa, podeRegistrarNa, podeEditar,
    tarefaPorId, timerDe, decorrido, minutos, totalDaTarefa, lancamentosDaTarefa, lancamentosDe, minutosNoDia,
    jornadaNoDia, sobreposicoes, semanaTravada, statusDa, motivoDa, definirStatus, chaveDaSemana, nomeDaTarefa, pessoaPorId,
    historicoDa, apontamentosDa, enviadaEm, comentar, fotoDaSemana, restaurar, pontosDaSemana, descreverPonto,
    iniciar, parar, pararEm, descartar, registrar, criarTarefa, atualizar, excluir, concluir, mudarStatus, trocarCenario,
  }
}

export type Timesheet = ReturnType<typeof useTimesheet>
