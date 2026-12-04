<script setup lang="ts">
/**
 * PROPOSTA (fase 2): a grade semanal do timesheet, cópia da "Minha planilha de
 * horas" do ClickUp (30/11/2026). Uma linha por tarefa, uma coluna por dia e o
 * total. Regras do ClickUp que ficam:
 * - digitar numa célula um valor MAIOR cria um lançamento da diferença
 *   (origem: digitado). Um valor MENOR não apaga nada sozinho: a linha se abre
 *   para a pessoa editar ou excluir o lançamento certo;
 * - o relógio com + no canto da célula (hover) abre o formulário completo
 *   naquele dia e naquela tarefa: é assim que se faz mais um lançamento sem
 *   mexer no total (o "Add entry" da célula do ClickUp);
 * - dia futuro também aceita lançamento, como no ClickUp;
 * - "+ Adicionar tarefa" põe uma linha vazia na semana. Não achou a tarefa?
 *   "+ Nova tarefa" no rodapé da lista abre o formulário de criação e já põe a
 *   tarefa criada na grade (o mesmo "+ Novo(a)" do campo de relacionamento do
 *   produto);
 * - o menu do lançamento: Alterar data, Mover para outra tarefa, Remover da
 *   tarefa, Excluir (com Desfazer).
 * Fase 3: a barra do cabeçalho compara o dia com a jornada; semana enviada ou
 * aprovada trava.
 *
 * Rodada 5: a grade serve a qualquer período (dia, semana, mês, ano, intervalo).
 * Até 14 dias, 1 coluna por dia, editável. Mais que isso, as colunas somam a
 * semana ou o mês, em leitura; o cabeçalho da coluna abre aquele período.
 *
 * Rodada 8: o desenho copia o do ClickUp (capturas de 30/11/2026):
 * - o total de cada dia mora no cabeçalho, com a barra embaixo; a coluna Total
 *   fica no fim, com o total e a barra da semana. Sai o rodapé "Total do dia";
 * - o dia de hoje tem um traço escuro no topo; fim de semana tem fundo cinza;
 * - célula vazia mostra "-"; o valor fica à direita; a célula em edição ganha
 *   a moldura escura;
 * - a linha da tarefa: nome, e embaixo o ícone do status, o status e o item
 *   ligado; o botão redondo de play à direita inicia o timer naquela tarefa;
 * - aberta, a linha mostra "n lançamentos" e cada lançamento com o horário, o
 *   ícone de faturável num círculo e a nota;
 * - "+ Adicionar tarefa" é o botão escuro embaixo da grade;
 * - os filtros em chip (status faturável, concluídas, ordem) chegam como props.
 *
 * Rodada 10: a trava é do lançamento, não do dia nem da semana. Célula e
 * "+ Adicionar tarefa" seguem abertas: tempo novo entra como não enviado. O
 * lançamento enviado ou aprovado mostra o cadeado e perde o menu. O cabeçalho
 * de cada coluna mostra o status dos lançamentos dela. Na revisão, a grade
 * mostra só o lote do envio (prop `lote`).
 *
 * Rodada 12 (fase 4, RF940 a RF944 e RF949):
 * - `agrupar="item"`: 1 linha de grupo por item ("Contratos · CT-2291
 *   Contrato Alfa Embalagens"), com o total do item em cada dia e no período,
 *   e as tarefas do item embaixo; "Sem item" fica no fim. A linha de grupo
 *   recolhe e abre as tarefas; o nome abre o item. A tarefa com lançamentos em
 *   2 itens (o travado que ficou no item anterior) aparece nos 2 grupos, cada
 *   um com o tempo do seu item;
 * - `filtroItem`: os filtros de categoria, campo e item. O total de cada dia,
 *   o total do período e a barra contra a jornada somam só o que passa.
 */
import { EU, iconeDoStatus, textoDoStatus, useTimesheet } from './estado'
import type { Lancamento } from './mocks'
import { useItens } from './itens'
import FormularioDeTempo from './_FormularioDeTempo.vue'
import NovaTarefa from './_NovaTarefa.vue'
import type { Coluna } from './tempo'
import { colunasDoPeriodo, diasDaSemana, diasEntre, duracao, inicioDaSemana, lerDuracao, mesmoDia, naColuna, rotuloDaColuna, somarDias } from './tempo'

export type FiltroFaturavel = 'todos' | 'sim' | 'nao'
export type OrdemDaGrade = 'adicao' | 'nome' | 'tempo'

const props = withDefaults(defineProps<{
  quem: number
  /** O período: de `inicio` até `fim` (fim fora). */
  inicio: Date
  fim: Date
  ocultarFds: boolean
  /** false: só leitura (timesheet de outra pessoa sem permissão de editar). */
  editavel: boolean
  /** Rodada 7, revisão do aprovador: o menu da linha aponta ajustes em vez de editar. */
  apontavel?: boolean
  /** Ajustes apontados por linha. Sem a prop, a grade lê os da semana devolvida. */
  apontadas?: Record<number, string>
  /** Abre todas as linhas já com os lançamentos à mostra (revisão). */
  expandirTudo?: boolean
  /** Rodada 10, revisão: só os lançamentos do envio. */
  lote?: number[]
  /** Rodada 8: os chips de filtro do ClickUp. */
  faturavel?: FiltroFaturavel
  ocultarConcluidas?: boolean
  ordem?: OrdemDaGrade
  /** Rodada 12: os filtros de categoria, campo e item, sobre o item do lançamento. */
  filtroItem?: (item: number | null) => boolean
  /** Rodada 12: agrupar as linhas pelo item. */
  agrupar?: 'tarefa' | 'item'
}>(), { faturavel: 'todos', ocultarConcluidas: false, ordem: 'adicao', agrupar: 'tarefa' })

const ts = useTimesheet()
const { t } = ts
const it = useItens()
const toast = useToast()
const SEM = 0
/** Uma linha da grade: a tarefa e, agrupando por item, o item dos lançamentos dela naquele grupo. */
interface Linha { k: string, tarefa: number, item?: number | null }
const passaItem = (item: number | null) => !props.filtroItem || props.filtroItem(item)

const emit = defineEmits<{ abrir: [coluna: Coluna], apontar: [tarefa: number], desapontar: [tarefa: number] }>()
/* Rodada 7: o nome da tarefa abre o painel da tarefa, como no ClickUp (index.vue fornece). */
const abrirTarefa = inject<((id: number) => void) | null>('abrirTarefa', null)

const fimDaSemana = computed(() => props.fim)
const dias = computed(() => colunasDoPeriodo(props.inicio, props.fim, props.ocultarFds))
const porDia = computed(() => dias.value.every(c => c.tipo === 'dia'))
const mostrarTotal = computed(() => dias.value.length > 1)
const colunasExtras = computed(() => (mostrarTotal.value ? 2 : 1))
const rotulo = (c: Coluna, i: number) => rotuloDaColuna(c, dias.value.slice(0, i).filter(x => x.tipo === c.tipo).length, t.value.locale, t.value.dias, t.value.periodo.semanaCurta)
const larguraDaTarefa = computed(() => (dias.value.length === 1 ? 'w-[45%]' : dias.value.length === 2 ? 'w-[40%]' : dias.value.length >= 10 ? 'w-[24%]' : 'w-[34%]'))
const hoje = computed(() => new Date(ts.minutoAgora.value))
const futuro = (c: Coluna) => c.inicio > hoje.value && !naColuna(hoje.value, c)
const ehHoje = (c: Coluna) => naColuna(hoje.value, c)
/* Fim de semana em cinza, como no ClickUp */
const fds = (c: Coluna) => c.tipo === 'dia' && [0, 6].includes(c.inicio.getDay())

/* Fora da visão por dia, a grade só soma: digitar e adicionar linha ficam na semana. */
const travadaBase = computed(() => !props.editavel || !porDia.value)
/* Rodada 10: a trava é do lançamento. A célula segue aberta: tempo novo entra como não enviado. */
const travadaNa = (_c: Coluna) => travadaBase.value
const travada = computed(() => travadaBase.value)
/* O status de envio de cada coluna, pelos lançamentos dela */
const statusDaColuna = (c: Coluna) => ts.statusDoIntervalo(props.quem, c.inicio, c.fim)
const temNaColuna = (c: Coluna) => daSemana.value.some(l => naColuna(l.inicio, c))
const dicaDoLancamento = (id: number) => {
  const l = ts.lancamentos.value.find(x => x.id === id)
  const st = l ? ts.statusDoLancamento(l) : 'aberta'
  return st === 'enviada' ? t.value.ritmo.travado : st === 'aprovada' ? t.value.ritmo.travadoAprovado : t.value.timesheet.statusSemana[st]
}

const daSemana = computed(() => ts.lancamentos.value.filter(l => l.quem === props.quem && l.inicio >= props.inicio && l.inicio < props.fim
  && (!props.lote || props.lote.includes(l.id))
  && (props.faturavel === 'todos' || (props.faturavel === 'sim') === l.faturavel)
  && passaItem(it.itemDo(l))))
const extras = ref<number[]>([])
watch(() => [props.inicio.getTime(), props.fim.getTime(), props.quem], () => (extras.value = []))

const linhas = computed(() => {
  const ids = new Set<number>(daSemana.value.map(l => l.tarefa ?? SEM))
  for (const e of extras.value) if (passaItem(it.itemDaTarefa(e))) ids.add(e)
  const timer = ts.timerDe(props.quem)
  if (timer && timer.inicio < fimDaSemana.value && passaItem(it.itemDaTarefa(timer.tarefa))) ids.add(timer.tarefa ?? SEM)
  const primeira = (id: number) => Math.min(...daSemana.value.filter(l => (l.tarefa ?? SEM) === id).map(l => l.inicio.getTime()), Number.MAX_SAFE_INTEGER - extras.value.indexOf(id))
  return [...ids]
    .filter(id => !props.ocultarConcluidas || id === SEM || ts.tarefaPorId(id)?.status !== 'completed' || rodandoNa(id))
    .sort((a, b) => {
      if (a === SEM) return 1
      if (b === SEM) return -1
      if (props.ordem === 'nome') return ts.nomeDaTarefa(a).localeCompare(ts.nomeDaTarefa(b))
      if (props.ordem === 'tempo') return totalDaTarefa(b) - totalDaTarefa(a)
      return primeira(a) - primeira(b) || a - b
    })
})
const totalDaTarefa = (tarefa: number) => daSemana.value.filter(l => (l.tarefa ?? SEM) === tarefa).reduce((a, l) => a + ts.minutos(l), 0)

/* Rodada 12: as linhas, por tarefa ou agrupadas pelo item */
const daLinha = (l: Lancamento, linha: Linha) => (l.tarefa ?? SEM) === linha.tarefa && (linha.item === undefined || it.itemDo(l) === linha.item)
const porItem = computed(() => props.agrupar === 'item')
interface Bloco { chave: string, item: number | null | undefined, linhas: Linha[] }
const blocos = computed<Bloco[]>(() => {
  if (!porItem.value) return [{ chave: 'todas', item: undefined, linhas: linhas.value.map(tarefa => ({ k: String(tarefa), tarefa })) }]
  const grupos = new Map<number | null, Linha[]>()
  for (const tarefa of linhas.value) {
    const doLinha = daSemana.value.filter(l => (l.tarefa ?? SEM) === tarefa)
    const itens = doLinha.length ? [...new Set(doLinha.map(l => it.itemDo(l)))] : [it.itemDaTarefa(tarefa === SEM ? null : tarefa)]
    for (const item of itens) grupos.set(item, [...(grupos.get(item) ?? []), { k: `${tarefa}|${item ?? 'sem'}`, tarefa, item }])
  }
  return [...grupos.entries()]
    .sort(([a], [b]) => (a === null ? 1 : b === null ? -1 : it.rotuloCompleto(a).localeCompare(it.rotuloCompleto(b))))
    .map(([item, ls]) => ({ chave: `g-${item ?? 'sem'}`, item, linhas: ls }))
})
const todasAsLinhas = computed(() => blocos.value.flatMap(b => b.linhas))
const doBloco = (b: Bloco) => daSemana.value.filter(l => it.itemDo(l) === b.item)
const totalDoBloco = (b: Bloco, c?: Coluna) => doBloco(b).filter(l => !c || naColuna(l.inicio, c)).reduce((a, l) => a + ts.minutos(l), 0)
const blocosFechados = ref<string[]>([])
const alternarBloco = (k: string) => (blocosFechados.value = blocosFechados.value.includes(k) ? blocosFechados.value.filter(x => x !== k) : [...blocosFechados.value, k])
/** O índice da linha na grade inteira, para a entrada em cascata. */
const indiceDe = (linha: Linha) => todasAsLinhas.value.findIndex(x => x.k === linha.k)

const celula = (linha: Linha, c: Coluna) => daSemana.value
  .filter(l => daLinha(l, linha) && naColuna(l.inicio, c))
  .reduce((a, l) => a + ts.minutos(l), 0)
const totalDaLinha = (linha: Linha) => daSemana.value.filter(l => daLinha(l, linha)).reduce((a, l) => a + ts.minutos(l), 0)
const totalDoDia = (c: Coluna) => daSemana.value.filter(l => naColuna(l.inicio, c)).reduce((a, l) => a + ts.minutos(l), 0)
const metaDaColuna = (c: Coluna) => diasEntre(c.inicio, c.fim).reduce((a, d) => a + ts.jornadaNoDia(props.quem, d), 0)
const totalDaSemana = computed(() => daSemana.value.reduce((a, l) => a + ts.minutos(l), 0))
function rodandoNa(tarefa: number) {
  const x = ts.timerDe(props.quem)
  return !!x && (x.tarefa ?? SEM) === tarefa
}

/* ---------- edição da célula ---------- */
const rascunho = ref<Record<string, string>>({})
const focada = ref<{ chave: string, linha: Linha, dia: Coluna } | null>(null)
const chave = (linha: Linha, c: Coluna) => `${linha.k}-${c.inicio.getTime()}`

function aoFocar(linha: Linha, d: Coluna) {
  const k = chave(linha, d)
  const v = celula(linha, d)
  rascunho.value[k] = v ? duracao(v) : ''
  focada.value = { chave: k, linha, dia: d }
}
const diferencaFocada = computed(() => {
  const f = focada.value
  if (!f) return 0
  const novo = rascunho.value[f.chave]?.trim() ? lerDuracao(rascunho.value[f.chave]!) : 0
  return novo === null ? 0 : novo - celula(f.linha, f.dia)
})

const expandidas = ref<string[]>(props.expandirTudo ? todasAsLinhas.value.map(x => x.k) : [])
const alternar = (k: string) => (expandidas.value = expandidas.value.includes(k) ? expandidas.value.filter(x => x !== k) : [...expandidas.value, k])
/* Rodada 7: no envio devolvido, a pessoa vê na própria linha o ajuste que o aprovador apontou (rodada 10: de todo envio devolvido no período). */
const notas = computed<Record<number, string>>(() => props.apontadas ?? Object.assign({}, ...ts.enviosDe(props.quem)
  .filter(([, e]) => e.status === 'alteracoes' && e.inicio < props.fim && e.fim > props.inicio)
  .map(([, e]) => e.apontamentos)))
function aoSair(linha: Linha, c: Coluna) {
  const tarefa = linha.tarefa
  const d = c.inicio
  const k = chave(linha, c)
  const texto = rascunho.value[k] ?? ''
  focada.value = null
  delete rascunho.value[k]
  const novo = texto.trim() ? lerDuracao(texto) : 0
  if (novo === null) return
  const diff = novo - celula(linha, c)
  if (Math.abs(diff) < 0.5) return
  if (diff < 0) {
    if (!expandidas.value.includes(linha.k)) expandidas.value = [...expandidas.value, linha.k]
    toast.add({ icon: 'i-lucide-info', color: 'warning', title: t.value.timesheet.celulaMenor })
    return
  }
  // O lançamento novo começa onde o último do dia terminou (ou às 9:00) e não passa de agora.
  const doDia = daSemana.value.filter(l => mesmoDia(l.inicio, d)).sort((a, b) => b.fim.getTime() - a.fim.getTime())
  let inicio = doDia[0]?.fim ?? new Date(d.getFullYear(), d.getMonth(), d.getDate(), 9, 0)
  let fim = new Date(inicio.getTime() + diff * 60000)
  if (mesmoDia(d, hoje.value) && fim > hoje.value) { fim = hoje.value; inicio = new Date(fim.getTime() - diff * 60000) }
  ts.registrar({ quem: props.quem, tarefa: tarefa === SEM ? null : tarefa, inicio, fim, nota: '', faturavel: false })
}

/* ---------- linhas ---------- */
const opcoesDeTarefa = computed(() => ts.tarefas.value
  .filter(x => !linhas.value.includes(x.id) && (ts.ehOwner.value || ts.participa(x, props.quem)))
  .map(x => ({ value: x.id, label: x.name, onSelect: () => adicionarLinha(x.id) })))
function adicionarLinha(id: number) {
  extras.value = [...extras.value, id]
  seletorAberto.value = false
  buscaTarefa.value = ''
}

/* "+ Nova tarefa": o formulário de criação da tarefa rápida (_NovaTarefa), com o que foi buscado como nome */
const buscaTarefa = ref('')
const seletorAberto = ref(false)
const criando = ref(false)
function abrirCriacao() {
  seletorAberto.value = false
  criando.value = true
}
function tarefaCriada(id: number) {
  extras.value = [...extras.value, id]
  buscaTarefa.value = ''
}

/* Mais um lançamento na célula: o formulário completo, com o dia e a tarefa da célula */
const celulaAberta = ref<string | null>(null)
const lancamentosDaCelula = (linha: Linha, c: Coluna) => daSemana.value
  .filter(l => daLinha(l, linha) && naColuna(l.inicio, c))
  .sort((a, b) => a.inicio.getTime() - b.inicio.getTime())

function minhasAbertas() {
  extras.value = [...new Set([...extras.value, ...ts.tarefas.value.filter(x => x.status !== 'completed' && ts.participa(x, props.quem)).map(x => x.id)])]
}
function repetirSemanaPassada() {
  const segunda = inicioDaSemana(props.inicio)
  const ini = somarDias(segunda, -7)
  const ids = ts.lancamentos.value.filter(l => l.quem === props.quem && l.inicio >= ini && l.inicio < segunda && l.tarefa).map(l => l.tarefa!)
  extras.value = [...new Set([...extras.value, ...ids])]
}

/* Rodada 10: excluir a linha leva só os lançamentos que a pessoa pode alterar; os enviados ficam. */
function excluirLinha(linha: Linha) {
  const tarefa = linha.tarefa
  const removidos = daSemana.value.filter(l => daLinha(l, linha) && ts.podeEditar(l))
  const ids = new Set(removidos.map(l => l.id))
  ts.lancamentos.value = ts.lancamentos.value.filter(l => !ids.has(l.id))
  extras.value = extras.value.filter(x => x !== tarefa)
  toast.add({
    icon: 'i-lucide-trash-2', title: t.value.toasts.linhaExcluida(removidos.length),
    actions: [{ label: t.value.geral.desfazer, color: 'neutral', variant: 'outline', onClick: () => { ts.lancamentos.value = [...ts.lancamentos.value, ...removidos] } }],
  })
}
const acoesDaLinha = (linha: Linha) => {
  const tarefa = linha.tarefa
  const abrir = tarefa !== SEM && abrirTarefa ? [{ label: t.value.revisao.abrirTarefa, icon: 'i-lucide-panel-right-open', onSelect: () => abrirTarefa(tarefa) }] : []
  if (props.apontavel) {
    return [abrir, [
      { label: notas.value[tarefa] ? t.value.revisao.editarApontamento : t.value.revisao.apontar, icon: 'i-lucide-message-square-warning', onSelect: () => emit('apontar', tarefa) },
      ...(notas.value[tarefa] ? [{ label: t.value.revisao.removerApontamento, icon: 'i-lucide-x', onSelect: () => emit('desapontar', tarefa) }] : []),
    ]].filter(g => g.length)
  }
  return [abrir, [
    { label: t.value.timesheet.excluirLinha, icon: 'i-lucide-trash-2', color: 'error' as const, disabled: !daSemana.value.some(l => daLinha(l, linha) && ts.podeEditar(l)), onSelect: () => excluirLinha(linha) },
  ]].filter(g => g.length)
}

/* ---------- play da linha (o botão redondo do ClickUp) ---------- */
// O timer é de quem o inicia: na grade de outra pessoa não há play.
const podeTimer = (tarefa: number) => props.quem === EU && !travada.value && porDia.value && ts.podeRegistrarNa(tarefa === SEM ? null : ts.tarefaPorId(tarefa))
function alternarTimer(tarefa: number) {
  if (rodandoNa(tarefa)) ts.parar(props.quem)
  else ts.iniciar(tarefa === SEM ? null : tarefa, { quem: props.quem })
}

/* ---------- menu do lançamento ---------- */
const formatoDia = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit' }))
const formatoHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { hour: '2-digit', minute: '2-digit' }))
function acoesDoLancamento(id: number) {
  const l = ts.lancamentos.value.find(x => x.id === id)!
  return [[
    {
      label: t.value.timesheet.menu.alterarData, icon: 'i-lucide-calendar',
      children: diasDaSemana(inicioDaSemana(l.inicio)).filter(d => !mesmoDia(d, l.inicio)).map(d => ({
        label: formatoDia.value.format(d),
        onSelect: () => {
          const desloc = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - new Date(l.inicio.getFullYear(), l.inicio.getMonth(), l.inicio.getDate()).getTime()
          ts.atualizar(l.id, { inicio: new Date(l.inicio.getTime() + desloc), fim: new Date(l.fim.getTime() + desloc) })
          toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.salvo })
        },
      })),
    },
    {
      label: t.value.timesheet.menu.moverTarefa, icon: 'i-lucide-move-right',
      children: ts.tarefas.value.filter(x => x.id !== l.tarefa && (ts.ehOwner.value || ts.participa(x, props.quem))).map(x => ({
        label: x.name,
        onSelect: () => { ts.atualizar(l.id, { tarefa: x.id }); toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.movido(x.name) }) },
      })),
    },
    { label: t.value.timesheet.menu.removerTarefa, icon: 'i-lucide-unlink', disabled: !l.tarefa, onSelect: () => ts.atualizar(l.id, { tarefa: null }) },
  ], [
    { label: t.value.timesheet.menu.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => ts.excluir(l.id) },
  ]]
}

/* ---------- meta e apoio ---------- */
const metaDaSemana = computed(() => diasEntre(props.inicio, props.fim).reduce((a, d) => a + ts.jornadaNoDia(props.quem, d), 0))
const comJornada = computed(() => ts.faseAte('fase3'))
/* Sem jornada (antes da fase 3), a barra compara com 8h por dia, como a capacidade padrão do ClickUp. */
const metaDe = (c: Coluna) => (comJornada.value ? metaDaColuna(c) : diasEntre(c.inicio, c.fim).filter(d => ![0, 6].includes(d.getDay())).length * 480)
const metaTotal = computed(() => (comJornada.value ? metaDaSemana.value : diasEntre(props.inicio, props.fim).filter(d => ![0, 6].includes(d.getDay())).length * 480))
function corDaMeta(v: number, meta: number) {
  if (!meta) return v ? 'warning' as const : 'neutral' as const
  return v > meta ? 'warning' as const : v >= meta ? 'success' as const : 'primary' as const
}
const lancamentosDaLinha = (linha: Linha) => daSemana.value
  .filter(x => daLinha(x, linha))
  .sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
const iconeDaTarefa = { pending: 'i-lucide-circle-dashed', working: 'i-lucide-circle-dot', blocked: 'i-lucide-circle-slash', completed: 'i-lucide-circle-check' } as const
const corDaTarefa = { pending: 'text-dimmed', working: 'text-info', blocked: 'text-error', completed: 'text-success' } as const
/** O "Localização" do ClickUp: no ENSPACE, o item ligado à tarefa ou o Spaceflow que a criou. */
function local(tarefa: number) {
  const x = ts.tarefaPorId(tarefa)
  if (x && ts.faseAte('fase4')) return it.itemDaTarefa(tarefa) ? it.rotuloDoItem(it.itemDaTarefa(tarefa)) : (x.node_execution ? 'Spaceflow' : t.value.grade.semItem)
  return x ? (x.itemNome ?? (x.node_execution ? 'Spaceflow' : t.value.grade.semItem)) : ''
}
/* Rodada 12: o nome do item na linha de grupo abre o item (RF944) */
const formatoDoGrupo = (b: Bloco) => (b.item ? it.rotuloCompleto(b.item) : t.value.grade.semItem)
</script>

<template>
  <div class="flex flex-col gap-2">
    <!-- PROPOSTA (rodada 5): fora da visão por dia, as colunas somam -->
    <p v-if="!porDia" class="flex items-center gap-1.5 text-xs text-muted">
      <UIcon name="i-lucide-info" class="size-3.5 shrink-0" />{{ dias[0]?.tipo === 'mes' ? t.periodo.somaPorMes : t.periodo.somaPorSemana }}
    </p>
    <div class="overflow-hidden rounded-lg border border-default">
      <div class="overflow-x-auto">
        <table class="w-full table-fixed border-collapse text-sm" :style="{ minWidth: `${Math.max(40, 20 + dias.length * 7.5)}rem` }">
          <colgroup>
            <col :class="larguraDaTarefa">
            <col v-for="d in dias" :key="d.inicio.getTime()">
            <col v-if="mostrarTotal" class="w-40">
          </colgroup>
          <thead>
            <tr class="border-b border-default">
              <th class="py-2.5 pl-9 pr-4 text-left align-middle text-sm font-normal text-toned">{{ t.grade.tarefaLocal }}</th>
              <th
                v-for="(d, ci) in dias"
                :key="d.inicio.getTime()"
                class="relative border-l border-default px-3 pb-2.5 pt-2 text-left align-top font-normal"
                :class="fds(d) ? 'bg-elevated/60' : ''"
              >
                <!-- hoje: o traço escuro no topo, como no ClickUp -->
                <span v-if="ehHoje(d)" class="absolute inset-x-0 top-0 h-0.5 bg-inverted" />
                <span v-if="d.tipo === 'dia'" class="flex items-center gap-1 text-xs" :class="ehHoje(d) ? 'font-medium text-highlighted' : 'text-muted'">
                  <span class="truncate capitalize">{{ formatoDia.format(d.inicio) }}</span>
                  <!-- PROPOSTA (rodada 10): o status de envio do dia -->
                  <UTooltip v-if="comJornada && temNaColuna(d)" :text="t.timesheet.statusSemana[statusDaColuna(d)]">
                    <UIcon :name="iconeDoStatus[statusDaColuna(d)]" class="size-3.5 shrink-0" :class="textoDoStatus[statusDaColuna(d)]" :aria-label="t.timesheet.statusSemana[statusDaColuna(d)]" />
                  </UTooltip>
                </span>
                <!-- semana ou mês: o cabeçalho abre aquele período -->
                <UTooltip v-else :text="t.periodo.abrirColuna(`${rotulo(d, ci).cima} ${rotulo(d, ci).baixo}`) + (comJornada ? ` · ${t.timesheet.statusSemana[statusDaColuna(d)]}` : '')">
                  <button
                    type="button"
                    class="-mx-1 flex items-center gap-1 rounded px-1 text-xs text-muted transition-colors hover:bg-elevated hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary"
                    @click="emit('abrir', d)"
                  >
                    <span class="truncate uppercase">{{ rotulo(d, ci).cima }} {{ rotulo(d, ci).baixo }}</span>
                    <!-- PROPOSTA (rodada 6): o status de envio da semana -->
                    <UIcon
                      v-if="comJornada"
                      :name="iconeDoStatus[statusDaColuna(d)]"
                      class="size-3.5 shrink-0"
                      :class="textoDoStatus[statusDaColuna(d)]"
                      :aria-label="t.timesheet.statusSemana[statusDaColuna(d)]"
                    />
                  </button>
                </UTooltip>
                <UTooltip :text="metaDe(d) ? t.timesheet.deMeta(totalDoDia(d) ? duracao(totalDoDia(d)) : '0h', duracao(metaDe(d))) : t.timesheet.semMeta">
                  <span class="mt-0.5 block">
                    <span class="block text-sm tabular-nums" :class="totalDoDia(d) ? 'font-medium text-highlighted' : 'text-muted'">{{ totalDoDia(d) ? duracao(totalDoDia(d)) : '0h' }}</span>
                    <UProgress
                      :model-value="Math.min(totalDoDia(d), metaDe(d) || totalDoDia(d))"
                      :max="metaDe(d) || 1"
                      :color="corDaMeta(totalDoDia(d), metaDe(d))"
                      size="2xs"
                      class="mt-1.5"
                    />
                  </span>
                </UTooltip>
              </th>
              <th v-if="mostrarTotal" class="border-l border-default px-3 pb-2.5 pt-2 text-left align-top font-normal">
                <span class="block text-xs text-muted">{{ t.timesheet.total }}</span>
                <span class="mt-0.5 block text-sm font-semibold tabular-nums text-highlighted">{{ duracao(totalDaSemana) }}</span>
                <UProgress :model-value="Math.min(totalDaSemana, metaTotal)" :max="metaTotal || 1" :color="corDaMeta(totalDaSemana, metaTotal)" size="2xs" class="mt-1.5" />
              </th>
            </tr>
          </thead>
          <tbody>
            <template v-for="b in blocos" :key="b.chave">
              <!-- PROPOSTA (rodada 12, RF941 a RF944): a linha de grupo do item, com o total de cada dia e do período -->
              <tr v-if="porItem" class="animate-[entrada_.2s_ease-out_both] border-b border-default bg-elevated/50">
                <td class="py-2 pl-1.5 pr-3">
                  <div class="flex w-full min-w-0 items-center gap-1">
                    <span class="w-6 shrink-0" />
                    <button
                      type="button"
                      class="grid size-5 shrink-0 place-items-center rounded text-muted transition-colors hover:bg-elevated hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary"
                      :aria-expanded="!blocosFechados.includes(b.chave)"
                      :aria-label="t.item.filtros.recolherGrupo(formatoDoGrupo(b))"
                      @click="alternarBloco(b.chave)"
                    >
                      <UIcon name="i-lucide-chevron-down" class="size-3.5 transition-transform duration-200" :class="blocosFechados.includes(b.chave) ? '-rotate-90' : ''" />
                    </button>
                    <UIcon :name="b.item ? 'i-lucide-file-text' : 'i-lucide-circle-off'" class="size-4 shrink-0 text-muted" />
                    <button
                      v-if="b.item"
                      type="button"
                      class="min-w-0 truncate text-left text-sm font-semibold text-highlighted transition-colors hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                      :aria-label="t.item.filtros.abrirItem(formatoDoGrupo(b))"
                      @click="it.abrirItem(b.item)"
                    >
                      {{ formatoDoGrupo(b) }}
                    </button>
                    <span v-else class="truncate text-sm font-semibold italic text-muted">{{ formatoDoGrupo(b) }}</span>
                  </div>
                </td>
                <td v-for="d in dias" :key="d.inicio.getTime()" class="border-l border-default px-3 py-2 text-right tabular-nums" :class="fds(d) ? 'bg-elevated/60' : ''">
                  <span :class="totalDoBloco(b, d) ? 'font-semibold text-highlighted' : 'text-dimmed'">{{ totalDoBloco(b, d) ? duracao(totalDoBloco(b, d)) : '-' }}</span>
                </td>
                <td v-if="mostrarTotal" class="whitespace-nowrap border-l border-default px-4 py-2 text-right font-semibold tabular-nums text-highlighted">{{ duracao(totalDoBloco(b)) }}</td>
              </tr>
              <template v-if="!blocosFechados.includes(b.chave)">
                <template v-for="linha in b.linhas" :key="linha.k">
              <tr
                class="group animate-[entrada_.2s_ease-out_both] border-b border-default transition-colors"
                :class="notas[linha.tarefa] ? 'bg-warning/5 hover:bg-warning/10' : 'hover:bg-elevated/30'"
                :style="{ animationDelay: `${indiceDe(linha) * 25}ms` }"
              >
                <td class="py-2.5 pl-1.5 pr-3">
                  <div class="flex w-full min-w-0 items-center gap-1">
                    <!-- Ações primeiro, como em toda tabela do ENSPACE (o ClickUp põe o menu no fim) -->
                    <UDropdownMenu v-if="!travada || apontavel || (linha.tarefa !== SEM && abrirTarefa)" :items="acoesDaLinha(linha)" :content="{ align: 'start' }">
                      <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.timesheet.linhaAcoes" class="shrink-0 opacity-60 group-hover:opacity-100" />
                    </UDropdownMenu>
                    <span v-else class="w-6 shrink-0" />
                    <button
                      type="button"
                      class="grid size-5 shrink-0 place-items-center rounded text-dimmed transition-colors hover:bg-elevated hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary"
                      :aria-expanded="expandidas.includes(linha.k)"
                      :aria-label="t.revisao.verLancamentos"
                      @click="alternar(linha.k)"
                    >
                      <UIcon name="i-lucide-chevron-right" class="size-3.5 transition-transform duration-200" :class="expandidas.includes(linha.k) ? 'rotate-90' : ''" />
                    </button>
                    <span class="min-w-0 flex-1">
                      <!-- PROPOSTA (rodada 7): o nome abre a tarefa, como no ClickUp; "sem tarefa" só abre os lançamentos -->
                      <button
                        type="button"
                        class="block max-w-full truncate text-left transition-colors"
                        :class="linha.tarefa === SEM ? 'italic text-muted' : abrirTarefa ? 'font-medium text-highlighted hover:text-primary hover:underline' : 'font-medium text-highlighted'"
                        @click="linha.tarefa === SEM || !abrirTarefa ? alternar(linha.k) : abrirTarefa(linha.tarefa)"
                      >
                        {{ linha.tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(linha.tarefa) }}
                      </button>
                      <span v-if="linha.tarefa !== SEM && ts.tarefaPorId(linha.tarefa)" class="mt-0.5 flex min-w-0 items-center gap-1 text-xs text-muted">
                        <UIcon :name="iconeDaTarefa[ts.tarefaPorId(linha.tarefa)!.status as keyof typeof iconeDaTarefa]" class="size-3.5 shrink-0" :class="corDaTarefa[ts.tarefaPorId(linha.tarefa)!.status as keyof typeof corDaTarefa]" />
                        <span class="shrink-0">{{ t.status[ts.tarefaPorId(linha.tarefa)!.status as keyof typeof t.status] }}</span>
                        <span class="truncate">· {{ local(linha.tarefa) }}</span>
                      </span>
                      <!-- PROPOSTA (rodada 7): o ajuste apontado pelo aprovador, na própria linha -->
                      <span v-if="notas[linha.tarefa]" class="mt-1 flex animate-[entrada_.2s_ease-out] items-start gap-1.5 text-xs text-warning">
                        <UIcon name="i-lucide-message-square-warning" class="mt-px size-3.5 shrink-0" :aria-label="t.revisao.apontadaPeloAprovador" />
                        <span class="line-clamp-2 text-toned">{{ notas[linha.tarefa] }}</span>
                      </span>
                    </span>
                    <!-- o play redondo da linha -->
                    <UTooltip v-if="podeTimer(linha.tarefa)" :text="rodandoNa(linha.tarefa) ? t.form.pararTimer : t.form.iniciarTimer">
                      <UButton
                        :icon="rodandoNa(linha.tarefa) ? 'i-lucide-square' : 'i-lucide-play'"
                        :color="rodandoNa(linha.tarefa) ? 'primary' : 'neutral'"
                        :variant="rodandoNa(linha.tarefa) ? 'solid' : 'soft'"
                        size="xs"
                        class="shrink-0 rounded-full"
                        :class="rodandoNa(linha.tarefa) ? 'animate-[pulso-suave_1.6s_ease-in-out_infinite]' : ''"
                        :aria-label="rodandoNa(linha.tarefa) ? t.form.pararTimer : t.form.iniciarTimer"
                        @click="alternarTimer(linha.tarefa)"
                      />
                    </UTooltip>
                    <UBadge v-else-if="rodandoNa(linha.tarefa)" color="primary" variant="subtle" size="sm" class="shrink-0 gap-1.5">
                      <span class="size-1.5 animate-[pulso-suave_1.6s_ease-in-out_infinite] rounded-full bg-primary" />
                      {{ t.timesheet.rodandoAgora }}
                    </UBadge>
                  </div>
                </td>
                <td
                  v-for="d in dias"
                  :key="d.inicio.getTime()"
                  class="group/celula relative border-l border-default p-0"
                  :class="fds(d) ? 'bg-elevated/60' : ''"
                >
                  <span v-if="travadaNa(d)" class="block px-3 py-3 text-right tabular-nums" :class="celula(linha, d) ? 'text-highlighted' : 'text-dimmed'">
                    {{ celula(linha, d) ? duracao(celula(linha, d)) : '-' }}
                  </span>
                  <input
                    v-else
                    :value="rascunho[chave(linha, d)] ?? (celula(linha, d) ? duracao(celula(linha, d)) : '')"
                    class="block h-12 w-full bg-transparent px-3 text-right tabular-nums text-highlighted outline-none transition-shadow placeholder:text-dimmed hover:bg-elevated/50 focus:bg-default focus:shadow-[inset_0_0_0_1.5px_var(--ui-text-highlighted)] focus:placeholder:text-transparent"
                    placeholder="-"
                    :aria-label="`${linha.tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(linha.tarefa)}, ${formatoDia.format(d.inicio)}`"
                    @focus="aoFocar(linha, d)"
                    @input="(e: Event) => (rascunho[chave(linha, d)] = (e.target as HTMLInputElement).value)"
                    @blur="aoSair(linha, d)"
                    @keydown.enter="(e: KeyboardEvent) => (e.target as HTMLInputElement).blur()"
                  >
                  <!-- PROPOSTA: mais um lançamento no dia, sem mexer no total -->
                  <UPopover
                    v-if="!travadaNa(d)"
                    :open="celulaAberta === chave(linha, d)"
                    :content="{ align: 'center', sideOffset: 6, collisionPadding: 8 }"
                    :ui="{ content: 'flex w-[24rem] max-w-[calc(100vw-1rem)] flex-col overflow-hidden' }"
                    @update:open="(v: boolean) => (celulaAberta = v ? chave(linha, d) : null)"
                  >
                    <UTooltip :text="t.timesheet.novoLancamento">
                      <UButton
                        icon="i-lucide-clock-plus"
                        color="neutral"
                        variant="ghost"
                        size="xs"
                        :aria-label="t.timesheet.adicionarLancamento(formatoDia.format(d.inicio))"
                        class="absolute left-1.5 top-1/2 -translate-y-1/2 opacity-0 transition-opacity focus-visible:opacity-100 group-hover/celula:opacity-100"
                        :class="celulaAberta === chave(linha, d) ? 'opacity-100' : ''"
                      />
                    </UTooltip>
                    <template #content>
                      <div class="flex max-h-[min(var(--reka-popover-content-available-height,80vh),40rem)] flex-col overflow-y-auto text-left">
                        <div class="flex items-center gap-2 border-b border-default px-4 py-3">
                          <UIcon name="i-lucide-clock-plus" class="size-4 text-primary" />
                          <span class="min-w-0 flex-1">
                            <span class="block text-sm font-semibold text-highlighted">{{ t.timesheet.novoLancamento }}</span>
                            <span class="block truncate text-xs text-muted">{{ formatoDia.format(d.inicio) }} · {{ linha.tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(linha.tarefa) }}</span>
                          </span>
                          <span v-if="celula(linha, d)" class="text-sm font-semibold tabular-nums text-highlighted">{{ duracao(celula(linha, d)) }}</span>
                        </div>
                        <ul v-if="lancamentosDaCelula(linha, d).length" class="flex flex-col gap-0.5 border-b border-default px-4 py-2">
                          <li v-for="l in lancamentosDaCelula(linha, d)" :key="l.id" class="flex items-center gap-2 text-xs">
                            <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-keyboard'" class="size-3.5 shrink-0 text-muted" :aria-label="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]" />
                            <span class="shrink-0 tabular-nums text-toned">{{ formatoHora.format(l.inicio) }}-{{ formatoHora.format(l.fim) }}</span>
                            <span class="min-w-0 flex-1 truncate text-muted">{{ l.nota }}</span>
                            <span class="shrink-0 tabular-nums text-highlighted">{{ duracao(ts.minutos(l)) }}</span>
                          </li>
                        </ul>
                        <div class="p-4">
                          <FormularioDeTempo
                            :key="chave(linha, d)"
                            :tarefa="linha.tarefa === SEM ? null : linha.tarefa"
                            :data-inicial="d.inicio"
                            :quem-inicial="quem"
                            @salvo="celulaAberta = null"
                          />
                        </div>
                      </div>
                    </template>
                  </UPopover>
                </td>
                <td v-if="mostrarTotal" class="whitespace-nowrap border-l border-default px-4 py-2 text-right font-semibold tabular-nums text-highlighted">{{ duracao(totalDaLinha(linha)) }}</td>
              </tr>

              <!-- Lançamentos da linha, como no ClickUp: "n lançamentos" e um por linha, na coluna do dia -->
              <template v-if="expandidas.includes(linha.k)">
                <tr class="border-b border-default">
                  <td :colspan="dias.length + colunasExtras" class="py-1.5 pl-14 text-xs text-muted">
                    {{ lancamentosDaLinha(linha).length ? t.grade.lancamentosN(lancamentosDaLinha(linha).length) : t.campo.nenhum }}
                  </td>
                </tr>
                <tr v-for="l in lancamentosDaLinha(linha)" :key="l.id" class="animate-[entrada_.2s_ease-out] border-b border-default bg-elevated/40 text-xs">
                  <td class="py-2 pl-7 pr-3">
                    <span class="flex min-w-0 items-center gap-2.5">
                      <UDropdownMenu v-if="!travada && ts.podeEditar(l)" :items="acoesDoLancamento(l.id)" :content="{ align: 'start' }">
                        <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.campo.acoesDoLancamento" class="-my-1 shrink-0" />
                      </UDropdownMenu>
                      <span v-else class="w-6 shrink-0" />
                      <!-- PROPOSTA (rodada 10): o status do envio do lançamento; enviado ou aprovado, o cadeado -->
                      <UTooltip v-if="comJornada" :text="dicaDoLancamento(l.id)" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                        <UIcon
                          :name="ts.lancamentoTravado(l) ? 'i-lucide-lock' : iconeDoStatus[ts.statusDoLancamento(l)]"
                          class="size-3.5 shrink-0"
                          :class="textoDoStatus[ts.statusDoLancamento(l)]"
                          :aria-label="t.timesheet.statusSemana[ts.statusDoLancamento(l)]"
                        />
                      </UTooltip>
                      <UTooltip :text="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]">
                        <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-clock'" class="size-3.5 shrink-0 text-muted" :aria-label="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]" />
                      </UTooltip>
                      <span class="shrink-0 tabular-nums text-toned">{{ formatoHora.format(l.inicio) }} - {{ formatoHora.format(l.fim) }}</span>
                      <UTooltip :text="l.faturavel ? t.grade.faturavel : t.grade.naoFaturavel">
                        <span class="grid size-6 shrink-0 place-items-center rounded-full" :class="l.faturavel ? 'bg-success/15 text-success' : 'bg-elevated text-dimmed'">
                          <UIcon name="i-lucide-dollar-sign" class="size-3.5" :aria-label="l.faturavel ? t.grade.faturavel : t.grade.naoFaturavel" />
                        </span>
                      </UTooltip>
                      <UIcon v-if="l.nota" name="i-lucide-align-left" class="size-3.5 shrink-0 text-muted" />
                      <span class="min-w-0 truncate text-muted">{{ l.nota }}</span>
                    </span>
                  </td>
                  <td v-for="d in dias" :key="d.inicio.getTime()" class="border-l border-default px-3 py-2 text-right tabular-nums" :class="fds(d) ? 'bg-elevated/60' : ''">
                    <span v-if="naColuna(l.inicio, d)" class="text-highlighted">{{ duracao(ts.minutos(l)) }}</span>
                  </td>
                  <td v-if="mostrarTotal" class="border-l border-default" />
                </tr>
              </template>
                </template>
              </template>
            </template>

            <tr v-if="!linhas.length">
              <td :colspan="dias.length + colunasExtras" class="px-3 py-8">
                <!-- Rodada 10, ajuste: Registrar tempo abre o painel do timer do topo, com ou sem tarefa, como o Rastrear tempo da
                     grade vazia do ClickUp (tempo sem tarefa: plano Business e acima, que o ENSPACE segue) -->
                <UEmpty
                  icon="i-lucide-calendar-range"
                  :title="t.timesheet.vazioTitulo"
                  :description="t.timesheet.vazioDescricao"
                  :actions="travada ? [] : [
                    { label: t.timesheet.minhasTarefas, icon: 'i-lucide-list-plus', color: 'neutral', variant: 'outline', onClick: minhasAbertas },
                    { label: t.timesheet.semanaPassada, icon: 'i-lucide-repeat', color: 'neutral', variant: 'outline', onClick: repetirSemanaPassada },
                    { label: t.timesheet.registrarTempo, icon: 'i-lucide-timer', color: 'neutral', variant: 'outline', onClick: () => { ts.painelDoTimer.value = true } },
                  ]"
                  size="sm"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- "+ Adicionar tarefa": o botão escuro embaixo da grade, como no ClickUp -->
      <div v-if="!travada" class="px-3 py-3" :class="linhas.length ? '' : 'border-t border-default'">
        <UPopover v-model:open="seletorAberto" :content="{ align: 'start', sideOffset: 6 }">
          <UButton :label="t.timesheet.adicionarTarefa" icon="i-lucide-plus" color="neutral" size="sm" />
          <template #content>
            <UCommandPalette
              v-model:search-term="buscaTarefa"
              :groups="[{ id: 'tarefas', items: opcoesDeTarefa }]"
              :placeholder="t.timesheet.buscarTarefa"
              :close="false"
              class="h-80 w-96 max-w-[calc(100vw-2rem)]"
            >
              <template #empty>
                <span class="block py-4 text-center text-sm text-muted">{{ t.timesheet.nenhumaTarefa }}</span>
              </template>
              <!-- O mesmo rodapé do campo de relacionamento do produto: "+ Novo(a)" abre o formulário de criação -->
              <template #footer>
                <div class="flex">
                  <UButton icon="i-lucide-plus" :label="t.timesheet.novaTarefa" color="success" size="xs" @click="abrirCriacao" />
                </div>
              </template>
            </UCommandPalette>
          </template>
        </UPopover>
      </div>
    </div>

    <!-- PROPOSTA: o formulário de criação da tarefa rápida, aberto pelo "+ Nova tarefa" -->
    <NovaTarefa v-model:open="criando" :nome-inicial="buscaTarefa" :quem="quem" @criada="tarefaCriada" />

    <p class="min-h-4 text-xs text-muted" aria-live="polite">
      <template v-if="diferencaFocada > 0.5">{{ t.timesheet.celulaCria(duracao(diferencaFocada)) }}</template>
      <template v-else-if="diferencaFocada < -0.5"><span class="text-warning">{{ t.timesheet.celulaMenor }}</span></template>
    </p>
  </div>
</template>
