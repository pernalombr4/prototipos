<script setup lang="ts">
/**
 * PROPOSTA (fase 2 em diante): a página Timesheet, em Tarefas > Timesheet.
 * Cópia das "Planilhas de horas" do ClickUp (30/11/2026):
 * - Meu timesheet: a semana em grade (ou a lista de lançamentos), navegação de
 *   semana, ocultar fins de semana;
 * - Timesheet da equipe: só owner ou cargo com a permissão "Ver o timesheet da
 *   equipe"; abre a grade de cada pessoa;
 * - fase 3: Aprovações, envio da semana e Configurações (jornada e aprovador).
 * Rodada 5:
 * - período Dia, Semana, Mês, Ano ou Intervalo personalizado, nas abas Meu
 *   timesheet e Equipe. A semana continua sendo a unidade de aprovação: a aba
 *   Aprovações e o "Enviar semana" ficam na semana;
 * - a página ocupa a largura da tela até 1920px, com margem de 16 a 32px conforme a tela.
 * Rodada 6 (status de envio, como no ClickUp):
 * - o status da semana aparece ao lado das datas, em qualquer semana, minha
 *   ou de quem eu abro na equipe; semana passada também pode ser enviada;
 * - "Meus envios" lista as suas semanas com o status; a semana devolvida vira
 *   aviso no topo, com o motivo do aprovador e o atalho para abri-la.
 * Rodada 8 (o desenho do ClickUp, folgado):
 * - a barra de abas no topo, com o nome da página à esquerda e Configurações à direita;
 * - o período em letra grande, com as setas antes e o menu do tipo de período no
 *   próprio rótulo;
 * - a linha de chips (Status faturável, Ocultar tarefas concluídas, Ordenar), o
 *   "Ocultar fins de semana" e o seletor Grade | Lançamentos à direita;
 * - Lançamentos agrupados por dia, com o total do dia sobre a jornada e
 *   "+ Adicionar lançamento" no fim de cada dia;
 * - a equipe com "Pessoas (n)", a jornada embaixo do nome, "Abrir" e cada dia
 *   numa caixa cinza com a barra.
 * Rodada 10 (ritmo de envio):
 * - o status ao lado das datas vale para qualquer período: é o status dos
 *   lançamentos dele (não enviado, enviado, enviado em parte, alterações
 *   solicitadas, aprovado);
 * - o ritmo da pessoa aparece ao lado do botão, com a regra que o define no
 *   tooltip; "Enviar para aprovação (n)" abre o envio no ritmo dela;
 * - a lista de lançamentos ganha a coluna Envio, com o status de cada um;
 * - adicionar tempo nunca trava: tempo novo em período enviado ou aprovado
 *   entra como não enviado;
 * - a equipe mostra o ritmo de cada pessoa embaixo do nome.
 * Rodada 10, topo (esqueleto aprovado pela redatora em 2026-12-01): as 3 abas
 * com as mesmas 3 linhas de Tarefas Rápidas e Assinaturas, todas de 28 px:
 * navegação (abas e o que vale para o módulo), barra de ferramentas (período,
 * status, ritmo com prazo, Exportar e o botão principal) e filtros (chips e o
 * seletor do que se vê). A equipe ganha o chip Pessoa.
 * Rodada 12 (fase 4, tempo no item):
 * - "Agrupar por" na grade (Tarefa ou Item) e na lista de lançamentos (Dia ou
 *   Item), em Meu timesheet e na pessoa aberta na equipe (RF940 a RF945);
 * - os filtros Categoria, campos da categoria e Item na barra das abas Meu
 *   timesheet e Timesheet da equipe (_FiltrosDoItem.vue). Os totais, a barra
 *   contra a jornada e a linha de cada pessoa somam só o tempo filtrado
 *   (RF946 a RF952).
 */
import type { Lancamento } from './mocks'
import { grupos, iniciais, pessoas } from './mocks'
import type { StatusDoPeriodo } from './estado'
import { aprovadorDe, corDoStatus, EU, iconeDoStatus, ritmoDe, tipoDoIntervalo, useTimesheet } from './estado'
import type { Coluna } from './tempo'
import { colunasDoPeriodo, dataDe, diasEntre, duracao, inicioDaSemana, inicioDoDia, mesmoDia, naColuna, paraInputData, rotuloDaColuna, somarDias, somarMeses } from './tempo'
import Aprovacoes from './_Aprovacoes.vue'
import BarraDaLista from './_BarraDaLista.vue'
import PeriodoDaLista from './_PeriodoDaLista.vue'
import ConfigTimesheet from './_ConfigTimesheet.vue'
import EnviarParaAprovacao from './_EnviarParaAprovacao.vue'
import FormularioDeTempo from './_FormularioDeTempo.vue'
import type { OrdemDaGrade } from './_GradeDaSemana.vue'
import GradeDaSemana from './_GradeDaSemana.vue'
import MeusEnvios from './_MeusEnvios.vue'
import FiltrosDoItem from './_FiltrosDoItem.vue'
import { useItens } from './itens'

const ts = useTimesheet()
const { t } = ts
const toast = useToast()
const it = useItens()
const comItem = computed(() => ts.faseAte('fase4'))

/* ---------- abas ---------- */
const ehAprovador = computed(() => ts.ehOwner.value || pessoas.some(p => p.id !== EU && aprovadorDe(p.id).aprovadores.includes(EU)))
const aba = ref<'meu' | 'equipe' | 'aprovacoes'>('meu')
const abas = computed(() => [
  { value: 'meu' as const, label: t.value.timesheet.abas.meu, icon: 'i-lucide-timer' },
  { value: 'equipe' as const, label: t.value.timesheet.abas.equipe, icon: 'i-lucide-users-round' },
  ...(ts.faseAte('fase3') && ehAprovador.value ? [{ value: 'aprovacoes' as const, label: t.value.timesheet.abas.aprovacoes, icon: 'i-lucide-badge-check' }] : []),
])
watch(() => ts.fase.value, () => { if (aba.value === 'aprovacoes' && !ts.faseAte('fase3')) aba.value = 'meu' })

/* ---------- período (rodada 5) ---------- */
type TipoDePeriodo = 'dia' | 'semana' | 'mes' | 'ano' | 'intervalo'
const hojeDia = computed(() => inicioDoDia(new Date(ts.agora.value)))
const tipoEscolhido = ref<TipoDePeriodo>('semana')
/** Aprovações trabalham por semana. */
const tipo = computed<TipoDePeriodo>(() => (aba.value === 'aprovacoes' ? 'semana' : tipoEscolhido.value))
const referencia = ref(inicioDoDia(new Date(ts.agora.value)))
const intervaloDe = ref(paraInputData(somarDias(inicioDaSemana(hojeDia.value), -7)))
const intervaloAte = ref(paraInputData(somarDias(inicioDaSemana(hojeDia.value), 6)))
watch(tipoEscolhido, (novo, antigo) => { if (antigo === 'intervalo' && novo !== 'intervalo') referencia.value = dataDe(intervaloDe.value, '00:00') })

const faixa = computed(() => faixaDe(tipo.value))
function faixaDe(tp: TipoDePeriodo) {
  const r = referencia.value
  switch (tp) {
    case 'dia': return { inicio: r, fim: somarDias(r, 1) }
    case 'semana': { const s = inicioDaSemana(r); return { inicio: s, fim: somarDias(s, 7) } }
    case 'mes': { const m = new Date(r.getFullYear(), r.getMonth(), 1); return { inicio: m, fim: somarMeses(m, 1) } }
    case 'ano': return { inicio: new Date(r.getFullYear(), 0, 1), fim: new Date(r.getFullYear() + 1, 0, 1) }
    default: {
      const a = dataDe(intervaloDe.value, '00:00')
      const b = somarDias(dataDe(intervaloAte.value, '00:00'), 1)
      return { inicio: a, fim: b > a ? b : somarDias(a, 1) }
    }
  }
}
function mover(n: number) {
  const r = referencia.value
  referencia.value = tipo.value === 'dia'
    ? somarDias(r, n)
    : tipo.value === 'semana'
      ? somarDias(r, 7 * n)
      : tipo.value === 'mes' ? somarMeses(r, n) : new Date(r.getFullYear() + n, 0, 1)
}
const rotuloDoPeriodo = computed(() => {
  const { inicio, fim } = faixa.value
  const loc = t.value.locale
  if (tipo.value === 'dia') return new Intl.DateTimeFormat(loc, { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }).format(inicio)
  if (tipo.value === 'mes') { const x = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric' }).format(inicio); return x.charAt(0).toUpperCase() + x.slice(1) }
  if (tipo.value === 'ano') return String(inicio.getFullYear())
  const f = new Intl.DateTimeFormat(loc, { day: '2-digit', month: 'short' })
  return `${f.format(inicio)} - ${f.format(somarDias(fim, -1))}`
})
/** O cabeçalho de uma coluna de semana ou mês abre aquele período. */
function abrirColuna(c: Coluna) {
  referencia.value = c.inicio
  tipoEscolhido.value = c.tipo === 'mes' ? 'mes' : c.tipo === 'semana' ? 'semana' : 'dia'
}
const ocultarFds = ref(true)
/*
 * Ajuste (redatora, 2026-12-01): o filtro de período do produto (_PeriodoDaLista), o mesmo das Aprovações.
 * Os períodos prontos são de calendário (a grade sempre mostra um período, então não há "Todo o período" nem X);
 * "Dia único" abre 1 dia e "Intervalo", um intervalo livre. As setas continuam para andar de período em período.
 * Saem a lista Dia, Semana, Mês, Ano e Intervalo e o "Ir para o período atual" (o "Esta semana" faz o mesmo).
 */
type AtalhoDaGrade = 'estaSemana' | 'semanaPassada' | 'esteMes' | 'mesPassado' | 'esteAno'
const mesmaData = (x: Date, y: Date) => x.getTime() === y.getTime()
const atalhoDaGrade = computed<AtalhoDaGrade | null>(() => {
  const ini = faixa.value.inicio
  const h = hojeDia.value
  if (tipo.value === 'semana') return mesmaData(ini, inicioDaSemana(h)) ? 'estaSemana' : mesmaData(ini, somarDias(inicioDaSemana(h), -7)) ? 'semanaPassada' : null
  if (tipo.value === 'mes') return mesmaData(ini, new Date(h.getFullYear(), h.getMonth(), 1)) ? 'esteMes' : mesmaData(ini, new Date(h.getFullYear(), h.getMonth() - 1, 1)) ? 'mesPassado' : null
  if (tipo.value === 'ano') return ini.getFullYear() === h.getFullYear() ? 'esteAno' : null
  return null
})
const atalhosDaGrade = computed(() => (['estaSemana', 'semanaPassada', 'esteMes', 'mesPassado', 'esteAno'] as AtalhoDaGrade[]).map(k => ({
  chave: k,
  label: k === 'estaSemana' ? t.value.timesheet.estaSemana : k === 'esteMes' ? t.value.periodo.esteMes : k === 'esteAno' ? t.value.periodo.esteAno : t.value.periodo[k],
  ativo: atalhoDaGrade.value === k,
})))
function escolherAtalhoDaGrade(k: string) {
  const h = hojeDia.value
  if (k === 'estaSemana' || k === 'semanaPassada') { tipoEscolhido.value = 'semana'; referencia.value = k === 'estaSemana' ? h : somarDias(inicioDaSemana(h), -7) }
  else if (k === 'esteMes' || k === 'mesPassado') { tipoEscolhido.value = 'mes'; referencia.value = k === 'esteMes' ? h : new Date(h.getFullYear(), h.getMonth() - 1, 1) }
  else { tipoEscolhido.value = 'ano'; referencia.value = h }
}
function escolherDiaDaGrade(v: string) {
  referencia.value = dataDe(v, '00:00')
  tipoEscolhido.value = 'dia'
}
function escolherIntervaloDaGrade(de: string, ate: string) {
  intervaloDe.value = de <= ate ? de : ate
  intervaloAte.value = de <= ate ? ate : de
  tipoEscolhido.value = 'intervalo'
}
const deDaGrade = computed(() => paraInputData(faixa.value.inicio))
const ateDaGrade = computed(() => paraInputData(somarDias(faixa.value.fim, -1)))
const chaveDoPeriodo = computed(() => `${faixa.value.inicio.getTime()}-${faixa.value.fim.getTime()}`)

/* ---------- meu ---------- */
const modo = ref<'grade' | 'lista'>('grade')
/* Rodada 10: o status do período na tela, pelo status dos lançamentos dele */
const statusDoPeriodo = computed<StatusDoPeriodo>(() => ts.statusDoIntervalo(EU, faixa.value.inicio, faixa.value.fim))
const avisoDoPeriodo = computed(() => ({
  aberta: '', enviada: t.value.ritmo.avisoEnviado, aprovada: t.value.ritmo.avisoAprovado,
  parcial: t.value.ritmo.avisoParcial, alteracoes: t.value.timesheet.alteracoesAviso,
}[statusDoPeriodo.value]))
/* Rodada 6: o status ao lado das datas, de quem está na tela (eu, ou a pessoa aberta na equipe) */
const quemDaVez = computed(() => (aba.value === 'meu' ? EU : aba.value === 'equipe' ? pessoaAberta.value : null))
const statusDaVez = computed<StatusDoPeriodo>(() => (quemDaVez.value ? ts.statusDoIntervalo(quemDaVez.value, faixa.value.inicio, faixa.value.fim) : 'aberta'))
const mostrarStatus = computed(() => ts.faseAte('fase3') && !!quemDaVez.value)

/* Rodada 10: o ritmo de envio e a regra que o define */
const nomeDoGrupo = (g?: string) => grupos.find(x => x.id === g)?.nome ?? ''
function rotuloDoRitmo(quem: number) {
  const r = ritmoDe(quem)
  if (r.livre) return t.value.ritmo.rotuloLivre(r.ritmo ? t.value.ritmo.adjetivo[r.ritmo] : null)
  return r.ritmo ? t.value.ritmo.rotulo[r.ritmo] : t.value.ritmo.livreCurto
}
const minhaRegra = computed(() => ritmoDe(EU))
const origemDoRitmo = computed(() => {
  const r = minhaRegra.value
  const o = t.value.ritmo.origem
  if (r.origem === 'pessoa') return o.pessoa
  if (r.origem === 'grupo') return o.grupo(nomeDoGrupo(r.grupo))
  if (r.origem === 'padrao') return o.padrao
  if (r.origem === 'nenhuma') return o.nenhuma
  return o.conflito((r.grupos ?? []).map(nomeDoGrupo).join(', '))
})
const pendentes = computed(() => ts.periodosPendentes(EU))
/* Rodada 10, topo: o prazo do período por enviar que cai no período da tela, ao lado do ritmo */
const formatoPrazo = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))
const proximoPrazo = computed(() => {
  const ds = pendentes.value.filter(p => p.tipo !== 'lancamento' && !p.devolvido && p.inicio < faixa.value.fim && p.fim > faixa.value.inicio).map(p => ts.prazoDe(EU, p.fim)).filter((d): d is Date => !!d)
  return ds.length ? new Date(Math.min(...ds.map(d => d.getTime()))) : null
})
const enviarAberto = ref(false)

/* Rodada 6: Meus envios e o aviso do envio devolvido */
const enviosAbertos = ref(false)
const devolvidos = computed(() => ts.enviosDe(EU).filter(([, e]) => e.status === 'alteracoes').reverse())
const devolvidoNaTela = computed(() => devolvidos.value.find(([, e]) => e.inicio < faixa.value.fim && e.fim > faixa.value.inicio))
const devolvidosFora = computed(() => devolvidos.value.filter(([k]) => k !== devolvidoNaTela.value?.[0]))
const motivoDoPeriodo = computed(() => devolvidoNaTela.value?.[1].motivo ?? '')
/** Quem pediu as alterações: o autor do último pedido, senão o aprovador da regra. */
const quemPediu = computed(() => {
  const e = devolvidoNaTela.value?.[1]
  const pedido = e ? [...e.historico].reverse().find(x => x.tipo === 'alteracoes') : undefined
  return ts.pessoaPorId(pedido?.quem ?? aprovadorDe(EU).aprovador)?.nome ?? ''
})
/** Abre o período de um envio: dia, semana, mês ou o intervalo dele. */
function abrirPeriodo(inicio: Date, fim: Date) {
  aba.value = 'meu'
  const tp = tipoDoIntervalo(inicio, fim)
  if (tp === 'dia' || tp === 'semana' || tp === 'mes') tipoEscolhido.value = tp
  else {
    tipoEscolhido.value = 'intervalo'
    intervaloDe.value = paraInputData(inicio)
    intervaloAte.value = paraInputData(somarDias(fim, -1))
  }
  referencia.value = inicio
  enviosAbertos.value = false
}

/* ---------- chips (rodada 8) ---------- */
const filtroFaturavel = ref<'todos' | 'sim' | 'nao'>('todos')
const ocultarConcluidas = ref(false)
const ordem = ref<OrdemDaGrade>('adicao')
const passaNoFiltro = (l: Lancamento) => (filtroFaturavel.value === 'todos' || (filtroFaturavel.value === 'sim') === l.faturavel)
  && (!comItem.value || it.passaNoFiltroDeItem(it.itemDo(l)))
const rotuloFaturavel = computed(() => ({ todos: t.value.timesheet.faturavel, sim: t.value.grade.faturaveis, nao: t.value.grade.naoFaturaveis }[filtroFaturavel.value]))
const itensFaturavel = computed(() => [(['todos', 'sim', 'nao'] as const).map(v => ({
  label: { todos: t.value.timesheet.todos, sim: t.value.grade.faturaveis, nao: t.value.grade.naoFaturaveis }[v],
  type: 'checkbox' as const, checked: filtroFaturavel.value === v,
  onUpdateChecked: () => (filtroFaturavel.value = v),
}))])
const itensOrdem = computed(() => [(['adicao', 'nome', 'tempo'] as const).map(v => ({
  label: t.value.grade.ordens[v], type: 'checkbox' as const, checked: ordem.value === v,
  onUpdateChecked: () => (ordem.value = v),
}))])
/* Ajuste (redatora, 01/12/2026): no padrão das listas do ENSPACE, Grade | Lançamentos e as 2 opções de ocultar viram filtros discretos */
const itensModo = computed(() => [(['grade', 'lista'] as const).map(v => ({
  label: v === 'grade' ? t.value.timesheet.grade : t.value.timesheet.lancamentos, icon: v === 'grade' ? 'i-lucide-sheet' : 'i-lucide-list',
  type: 'checkbox' as const, checked: modo.value === v,
  onUpdateChecked: () => (modo.value = v),
}))])
/* Rodada 12: Agrupar por (grade: Tarefa ou Item; lista: Dia ou Item) */
const itensAgrupar = computed(() => [gradeNaTela.value
  ? (['tarefa', 'item'] as const).map(v => ({ label: t.value.item.filtros[v], type: 'checkbox' as const, checked: it.agruparGrade.value === v, onUpdateChecked: () => (it.agruparGrade.value = v) }))
  : (['dia', 'item'] as const).map(v => ({ label: t.value.item.filtros[v], type: 'checkbox' as const, checked: it.agruparLista.value === v, onUpdateChecked: () => (it.agruparLista.value = v) }))])
const rotuloAgrupar = computed(() => `${t.value.item.filtros.agruparPor}: ${t.value.item.filtros[gradeNaTela.value ? it.agruparGrade.value : it.agruparLista.value]}`)
const agrupadoFora = computed(() => (gradeNaTela.value ? it.agruparGrade.value !== 'tarefa' : it.agruparLista.value !== 'dia'))
const itensExibir = computed(() => [[
  ...(gradeNaTela.value ? [{ label: t.value.grade.ocultarConcluidas, type: 'checkbox' as const, checked: ocultarConcluidas.value, onUpdateChecked: (v: boolean) => (ocultarConcluidas.value = v), onSelect: (e: Event) => e.preventDefault() }] : []),
  ...(tipo.value !== 'dia' && colunas.value.every(c => c.tipo === 'dia') ? [{ label: t.value.timesheet.ocultarFds, type: 'checkbox' as const, checked: ocultarFds.value, onUpdateChecked: (v: boolean) => (ocultarFds.value = v), onSelect: (e: Event) => e.preventDefault() }] : []),
]])

/* ---------- lista de lançamentos, agrupada por dia como no ClickUp ---------- */
interface SecaoDaLista { chave: string, dia: Date | null, item?: number | null, lancamentos: Lancamento[], total: number, meta: number }
const doPeriodo = computed(() => ts.lancamentos.value
  .filter(l => l.quem === EU && l.inicio >= faixa.value.inicio && l.inicio < faixa.value.fim && passaNoFiltro(l))
  .sort((a, b) => a.inicio.getTime() - b.inicio.getTime()))
const diasDaLista = computed<SecaoDaLista[]>(() => {
  const ls = doPeriodo.value
  /* Rodada 12 (RF945): agrupada pelo item, com o total do item no cabeçalho; "Sem item" no fim */
  if (comItem.value && it.agruparLista.value === 'item') {
    const grupos = new Map<number | null, Lancamento[]>()
    for (const l of ls) grupos.set(it.itemDo(l), [...(grupos.get(it.itemDo(l)) ?? []), l])
    return [...grupos.entries()]
      .sort(([a], [b]) => (a === null ? 1 : b === null ? -1 : it.rotuloCompleto(a).localeCompare(it.rotuloCompleto(b))))
      .map(([item, lancamentos]) => ({ chave: `i-${item ?? 'sem'}`, dia: null, item, lancamentos, total: lancamentos.reduce((a, l) => a + ts.minutos(l), 0), meta: 0 }))
  }
  return diasEntre(faixa.value.inicio, faixa.value.fim)
    .map((dia) => {
      const doDia = ls.filter(l => mesmoDia(l.inicio, dia))
      return { chave: `d-${dia.getTime()}`, dia, lancamentos: doDia, total: doDia.reduce((a, l) => a + ts.minutos(l), 0), meta: metaNoDia(EU, dia) }
    })
    .filter(g => g.lancamentos.length || mesmoDia(g.dia, hojeDia.value))
})
const diasFechados = ref<string[]>([])
const alternarDia = (k: string) => (diasFechados.value = diasFechados.value.includes(k) ? diasFechados.value.filter(x => x !== k) : [...diasFechados.value, k])
const adicionandoEm = ref<number | null>(null)
/* Rodada 10: o status do envio de cada lançamento */
function dicaDoStatus(l: Lancamento) {
  const s = ts.statusDoLancamento(l)
  if (s === 'enviada') return t.value.ritmo.travado
  if (s === 'aprovada') return t.value.ritmo.travadoAprovado
  if (s === 'alteracoes') return t.value.timesheet.alteracoesAviso
  return t.value.timesheet.statusSemana.aberta
}
const iconeDaTarefa = { pending: 'i-lucide-circle-dashed', working: 'i-lucide-circle-dot', blocked: 'i-lucide-circle-slash', completed: 'i-lucide-circle-check' } as const
const corDaTarefa = { pending: 'text-dimmed', working: 'text-info', blocked: 'text-error', completed: 'text-success' } as const
const localDa = (id: number | null) => {
  const x = id ? ts.tarefaPorId(id) : null
  if (x && comItem.value) return it.itemDaTarefa(id) ? it.rotuloDoItem(it.itemDaTarefa(id)) : (x.node_execution ? 'Spaceflow' : t.value.grade.semItem)
  return x ? (x.itemNome ?? (x.node_execution ? 'Spaceflow' : t.value.grade.semItem)) : ''
}
const formatoDia = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit' }))
const formatoDiaLongo = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: 'numeric', month: 'short' }))
const formatoHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { hour: '2-digit', minute: '2-digit' }))
const editando = ref<Lancamento | null>(null)
const modalEdicao = computed({ get: () => !!editando.value, set: (v) => { if (!v) editando.value = null } })

/* ---------- equipe ---------- */
const pessoaAberta = ref<number | null>(null)
watch(aba, () => (pessoaAberta.value = null))
const colunas = computed(() => colunasDoPeriodo(faixa.value.inicio, faixa.value.fim, ocultarFds.value))
const rotuloDe = (c: Coluna, i: number) => rotuloDaColuna(c, colunas.value.slice(0, i).filter(x => x.tipo === c.tipo).length, t.value.locale, t.value.dias, t.value.periodo.semanaCurta)
/** A jornada do dia; antes da fase 3, 8h nos dias úteis (a capacidade padrão do ClickUp). */
const metaNoDia = (quem: number, d: Date) => (ts.faseAte('fase3') ? ts.jornadaNoDia(quem, d) : [0, 6].includes(d.getDay()) ? 0 : 480)
const metaNaColuna = (quem: number, c: Coluna) => diasEntre(c.inicio, c.fim).reduce((a, d) => a + metaNoDia(quem, d), 0)
const fds = (c: Coluna) => c.tipo === 'dia' && [0, 6].includes(c.inicio.getDay())
const ehHoje = (c: Coluna) => naColuna(hojeDia.value, c)
/** Concluídas e ordem só mexem na grade. */
const gradeNaTela = computed(() => (aba.value === 'meu' && modo.value === 'grade') || (aba.value === 'equipe' && !!pessoaAberta.value))
/* Rodada 10, topo: o chip Pessoa também na equipe, como em Aprovações */
const quemNaEquipe = ref<number[]>([])
const itensPessoaEquipe = computed(() => [pessoas.filter(p => p.tipo !== 'viewer').map(p => ({
  label: p.nome, type: 'checkbox' as const, checked: quemNaEquipe.value.includes(p.id),
  onUpdateChecked: (v: boolean) => (quemNaEquipe.value = v ? [...quemNaEquipe.value, p.id] : quemNaEquipe.value.filter(x => x !== p.id)),
  onSelect: (e: Event) => e.preventDefault(),
}))])
const rotuloPessoaEquipe = computed(() => (quemNaEquipe.value.length === 1 ? ts.pessoaPorId(quemNaEquipe.value[0]!)?.nome ?? '' : quemNaEquipe.value.length ? `${t.value.timesheet.pessoa} (${quemNaEquipe.value.length})` : t.value.timesheet.pessoa))
const equipe = computed(() => pessoas.filter(p => p.tipo !== 'viewer' && (!quemNaEquipe.value.length || quemNaEquipe.value.includes(p.id))).map((p) => {
  const ls = ts.lancamentos.value.filter(l => l.quem === p.id && l.inicio >= faixa.value.inicio && l.inicio < faixa.value.fim && passaNoFiltro(l))
  const porDia = colunas.value.map(c => ({ min: ls.filter(l => naColuna(l.inicio, c)).reduce((a, l) => a + ts.minutos(l), 0), meta: metaNaColuna(p.id, c) }))
  return {
    ...p, porDia,
    total: ls.reduce((a, l) => a + ts.minutos(l), 0),
    jornada: diasEntre(faixa.value.inicio, faixa.value.fim).reduce((a, d) => a + metaNoDia(p.id, d), 0),
    timer: ts.timerDe(p.id),
    status: ts.statusDoIntervalo(p.id, faixa.value.inicio, faixa.value.fim),
    ritmo: rotuloDoRitmo(p.id),
  }
}))

/* ---------- exportar e configurações ---------- */
function exportar() {
  toast.add({ icon: 'i-lucide-file-check', color: 'success', title: t.value.toasts.relatorioNaFila, description: t.value.toasts.relatorioNaFilaDescricao })
}
const configAberta = ref(false)
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto">
    <!-- Rodada 10, topo. Ajuste (redatora, 01/12/2026): as 3 abas seguem o padrão das listas do ENSPACE, o mesmo da
         Central de agentes de IA. Abas com ícone e a linha fina embaixo da ativa; logo abaixo, 1 faixa só (_BarraDaLista):
         o período e os filtros discretos à esquerda, os ícones e o botão principal cheio à direita. Saem as 3 linhas do
         esqueleto anterior e os chips de contorno. A barra das abas leva shrink-0: na coluna com rolagem, ela encolhia
         quando o conteúdo de Meu timesheet passava da altura da tela. -->
    <div class="sticky top-0 z-10 shrink-0 border-b border-default bg-default">
      <div class="mx-auto w-full max-w-[120rem] px-4 sm:px-6 lg:px-8">
        <UTabs v-model="aba" :items="abas" :content="false" variant="link" :ui="{ list: 'border-0', trigger: 'shrink-0 py-3.5' }" />
      </div>
    </div>

    <BarraDaLista v-if="aba !== 'aprovacoes'" :rotulo="aba === 'meu' ? t.timesheet.abas.meu : t.timesheet.abas.equipe">
      <template v-if="tipo !== 'intervalo'">
        <UButton icon="i-lucide-chevron-left" color="neutral" variant="ghost" size="sm" :aria-label="tipo === 'semana' ? t.timesheet.anterior : t.periodo.anterior" @click="mover(-1)" />
        <UButton icon="i-lucide-chevron-right" color="neutral" variant="ghost" size="sm" :aria-label="tipo === 'semana' ? t.timesheet.proxima : t.periodo.proximo" @click="mover(1)" />
      </template>
      <PeriodoDaLista
        :rotulo="rotuloDoPeriodo"
        :atalhos="atalhosDaGrade"
        :dia="deDaGrade"
        :de="deDaGrade"
        :ate="ateDaGrade"
        :inicial-no-dia="tipo === 'dia'"
        :textos="{ periodo: t.periodo.tipo, diaUnico: t.periodo.diaUnico, intervalo: t.periodo.modoIntervalo, de: t.periodo.de, ate: t.periodo.ate, dia: t.periodo.dia, limpar: t.periodo.limparData }"
        @atalho="escolherAtalhoDaGrade"
        @dia="escolherDiaDaGrade"
        @intervalo="escolherIntervaloDaGrade"
      />
      <!-- PROPOSTA (rodada 6): o status de envio ao lado das datas, como no ClickUp -->
      <UBadge
        v-if="mostrarStatus"
        :key="`${quemDaVez}-${statusDaVez}-${chaveDoPeriodo}`"
        :label="t.timesheet.statusSemana[statusDaVez]"
        :icon="iconeDoStatus[statusDaVez]"
        :color="corDoStatus[statusDaVez]"
        variant="subtle"
        class="animate-[entrada_.2s_ease-out]"
      />
      <USeparator orientation="vertical" class="mx-0.5 h-5" />
      <!-- os filtros discretos do ENSPACE: ícone, valor e seta, em cinza; o filtro que saiu do padrão fica em destaque -->
      <UDropdownMenu v-if="aba === 'meu'" :items="itensModo" :content="{ align: 'start' }">
        <UButton :label="modo === 'grade' ? t.timesheet.grade : t.timesheet.lancamentos" :icon="modo === 'grade' ? 'i-lucide-sheet' : 'i-lucide-list'" trailing-icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="sm" class="text-dimmed" :aria-label="`${t.grade.modoDeVer}: ${modo === 'grade' ? t.timesheet.grade : t.timesheet.lancamentos}`" />
      </UDropdownMenu>
      <!-- PROPOSTA (rodada 12, RF940 e RF945): Agrupar por -->
      <UDropdownMenu v-if="comItem && (aba === 'meu' || (aba === 'equipe' && pessoaAberta && ts.podeVerEquipe.value))" :items="itensAgrupar" :content="{ align: 'start' }">
        <UButton :label="rotuloAgrupar" icon="i-lucide-group" trailing-icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="sm" :class="agrupadoFora ? 'text-highlighted' : 'text-dimmed'" />
      </UDropdownMenu>
      <UDropdownMenu v-if="aba === 'equipe' && !pessoaAberta && ts.podeVerEquipe.value" :items="itensPessoaEquipe" :content="{ align: 'start' }">
        <UButton :label="rotuloPessoaEquipe" icon="i-lucide-user" trailing-icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="sm" :class="quemNaEquipe.length ? 'text-highlighted' : 'text-dimmed'" />
      </UDropdownMenu>
      <UDropdownMenu v-if="aba === 'meu' || ts.podeVerEquipe.value" :items="itensFaturavel" :content="{ align: 'start' }">
        <UButton :label="rotuloFaturavel" icon="i-lucide-dollar-sign" trailing-icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="sm" :aria-label="`${t.grade.filtroFaturavel}: ${rotuloFaturavel}`" :class="filtroFaturavel === 'todos' ? 'text-dimmed' : 'text-highlighted'" />
      </UDropdownMenu>
      <UDropdownMenu v-if="gradeNaTela" :items="itensOrdem" :content="{ align: 'start' }">
        <UButton :label="t.grade.ordens[ordem]" icon="i-lucide-arrow-down-wide-narrow" trailing-icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="sm" class="text-dimmed" :aria-label="`${t.grade.ordem}: ${t.grade.ordens[ordem]}`" />
      </UDropdownMenu>
      <UDropdownMenu v-if="itensExibir[0]!.length" :items="itensExibir" :content="{ align: 'start' }">
        <UButton :label="t.grade.exibir" icon="i-lucide-eye" trailing-icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="sm" :class="ocultarConcluidas ? 'text-highlighted' : 'text-dimmed'" />
      </UDropdownMenu>
      <!-- PROPOSTA (rodada 12, RF946 a RF950): Categoria, campos da categoria e Item -->
      <template v-if="comItem && (aba === 'meu' || ts.podeVerEquipe.value)">
        <USeparator orientation="vertical" class="mx-0.5 h-5" />
        <FiltrosDoItem />
      </template>

      <template #direita>
        <UButton v-if="ts.faseAte('fase3')" :label="t.envios.titulo" icon="i-lucide-inbox" color="neutral" variant="ghost" size="sm" class="text-dimmed" @click="enviosAbertos = true" />
        <UTooltip :text="t.timesheet.exportar">
          <UButton icon="i-lucide-file-down" color="neutral" variant="ghost" size="sm" class="text-dimmed" :aria-label="t.timesheet.exportar" @click="exportar" />
        </UTooltip>
        <!-- Ajuste (redatora, 2026-12-01): Configurações com o nome escrito, em contorno, nas 3 abas, só para quem configura -->
        <UButton v-if="ts.faseAte('fase3') && ts.ehOwner.value" :label="t.timesheet.configuracoes" icon="i-lucide-settings" color="neutral" variant="outline" size="sm" @click="configAberta = true" />
        <!-- o botão principal como o "Criar Novo Agente": cheio, pequeno, com ícone -->
        <UTooltip v-if="aba === 'meu' && ts.faseAte('fase3') && ts.podeRegistrarAlgo.value" :text="pendentes.length ? t.ritmo.porEnviar(pendentes.length) : t.ritmo.nadaAEnviar">
          <UButton
            :label="pendentes.length ? `${t.ritmo.enviar} (${pendentes.length})` : t.ritmo.enviar"
            icon="i-lucide-send"
            size="sm"
            class="ml-1"
            @click="enviarAberto = true"
          />
        </UTooltip>
      </template>
    </BarraDaLista>

    <div v-if="aba !== 'aprovacoes'" class="mx-auto flex w-full max-w-[120rem] flex-col gap-5 px-4 pb-6 pt-5 sm:px-6 lg:px-8">
      <!-- Rodada 10, ajuste: a pessoa aberta no Timesheet da equipe vira a 1ª linha do conteúdo, como em "Todas as
           planilhas de horas" do ClickUp (visto em 01/12/2026): o Voltar e o nome dizem de quem é tudo o que vem abaixo. -->
      <div v-if="aba === 'equipe' && pessoaAberta && ts.podeVerEquipe.value" class="flex animate-[entrada_.2s_ease-out] items-center gap-3 border-b border-default pb-4">
        <UButton icon="i-lucide-arrow-left" :label="t.timesheet.voltarEquipe" color="neutral" variant="outline" size="sm" @click="pessoaAberta = null" />
        <UAvatar :text="iniciais(ts.pessoaPorId(pessoaAberta)?.nome ?? '')" size="sm" />
        <span class="text-base font-semibold text-highlighted">{{ t.timesheet.timesheetDe(ts.pessoaPorId(pessoaAberta)?.nome ?? '') }}</span>
      </div>
      <!-- O ritmo e o prazo do envio, logo acima da grade: dizem até quando enviar -->
      <UTooltip v-if="aba === 'meu' && ts.faseAte('fase3') && ts.podeRegistrarAlgo.value" :text="origemDoRitmo" :ui="{ content: 'h-auto max-w-80 py-1.5 text-center' }">
        <span
          class="-mb-2 flex w-fit cursor-help items-center gap-1 text-xs"
          :class="minhaRegra.origem === 'conflito' ? 'text-warning' : 'text-muted'"
          tabindex="0"
        >
          <UIcon :name="minhaRegra.origem === 'conflito' ? 'i-lucide-circle-alert' : 'i-lucide-calendar-sync'" class="size-3.5 shrink-0" />{{ rotuloDoRitmo(EU) }}<template v-if="proximoPrazo"> · {{ t.ritmo.prazoAte(formatoPrazo.format(proximoPrazo)) }}</template>
        </span>
      </UTooltip>

      <!-- MEU TIMESHEET -->
      <template v-if="aba === 'meu'">
        <!-- PROPOSTA (rodada 6): outro envio devolvido pede ação, mesmo fora da tela -->
        <UAlert
          v-if="ts.faseAte('fase3') && devolvidosFora.length"
          icon="i-lucide-message-square-warning"
          color="warning"
          variant="subtle"
          :title="t.envios.devolvidas(devolvidosFora.length)"
          :description="t.envios.devolvidasDescricao"
          :actions="[
            { label: `${t.envios.abrir} ${ts.rotuloDoEnvio(devolvidosFora[0]![1])}`, color: 'warning', variant: 'outline', size: 'xs', onClick: () => abrirPeriodo(devolvidosFora[0]![1].inicio, devolvidosFora[0]![1].fim) },
            { label: t.envios.ver, color: 'neutral', variant: 'ghost', size: 'xs', onClick: () => (enviosAbertos = true) },
          ]"
          orientation="horizontal"
          class="animate-[entrada_.2s_ease-out]"
        />
        <UAlert
          v-if="ts.faseAte('fase3') && avisoDoPeriodo"
          :key="`aviso-${chaveDoPeriodo}-${statusDoPeriodo}`"
          :icon="statusDoPeriodo === 'alteracoes' ? 'i-lucide-message-square-warning' : statusDoPeriodo === 'aprovada' ? 'i-lucide-circle-check' : 'i-lucide-lock'"
          :color="statusDoPeriodo === 'alteracoes' ? 'warning' : statusDoPeriodo === 'aprovada' ? 'success' : 'info'"
          variant="subtle"
          :title="motivoDoPeriodo ? avisoDoPeriodo : undefined"
          :description="motivoDoPeriodo ? t.timesheet.motivoDe(quemPediu, motivoDoPeriodo) : avisoDoPeriodo"
          :actions="statusDoPeriodo === 'alteracoes' ? [{ label: t.timesheet.reenviar, icon: 'i-lucide-send', color: 'warning', variant: 'outline', size: 'xs', onClick: () => (enviarAberto = true) }] : undefined"
          orientation="horizontal"
          class="animate-[entrada_.2s_ease-out]"
        />
        <GradeDaSemana
          v-if="modo === 'grade'"
          :key="`g-${chaveDoPeriodo}`"
          :quem="EU"
          :inicio="faixa.inicio"
          :fim="faixa.fim"
          :ocultar-fds="ocultarFds"
          :editavel="ts.podeRegistrarAlgo.value"
          :faturavel="filtroFaturavel"
          :ocultar-concluidas="ocultarConcluidas"
          :ordem="ordem"
          :filtro-item="comItem ? it.passaNoFiltroDeItem : undefined"
          :agrupar="comItem ? it.agruparGrade.value : 'tarefa'"
          class="animate-[entrada_.25s_ease-out]"
          @abrir="abrirColuna"
        />

        <!-- Lançamentos por dia, como as "entradas de tempo" do ClickUp -->
        <div v-else class="flex animate-[entrada_.25s_ease-out] flex-col gap-7">
          <UEmpty v-if="!diasDaLista.length" icon="i-lucide-list" :title="t.timesheet.vazioTitulo" :description="t.timesheet.vazioDescricao" variant="naked" class="py-12" />
          <section v-for="g in diasDaLista" :key="g.chave" class="flex flex-col gap-2.5">
            <div v-if="g.dia" class="flex items-end gap-3">
              <button
                type="button"
                class="-ml-1 flex items-center gap-1.5 rounded px-1 text-sm font-semibold text-highlighted transition-colors hover:bg-elevated focus-visible:outline-2 focus-visible:outline-primary"
                :aria-expanded="!diasFechados.includes(g.chave)"
                :aria-label="t.grade.mostrarDia(formatoDiaLongo.format(g.dia))"
                @click="alternarDia(g.chave)"
              >
                <UIcon name="i-lucide-chevron-down" class="size-4 text-muted transition-transform duration-200" :class="diasFechados.includes(g.chave) ? '-rotate-90' : ''" />
                <span class="inline-block first-letter:uppercase">{{ formatoDiaLongo.format(g.dia) }}</span>
                <UBadge v-if="mesmoDia(g.dia, hojeDia)" :label="t.geral.hoje" color="neutral" variant="soft" size="sm" class="ml-1" />
              </button>
              <span class="flex-1" />
              <span class="flex w-40 flex-col items-end gap-1.5">
                <span class="text-sm tabular-nums"><span class="font-semibold text-highlighted">{{ duracao(g.total) }}</span><span v-if="g.meta" class="text-muted"> / {{ duracao(g.meta) }}</span></span>
                <UProgress :model-value="Math.min(g.total, g.meta || g.total)" :max="g.meta || 1" :color="g.meta && g.total > g.meta ? 'warning' : 'primary'" size="2xs" class="w-full" />
              </span>
            </div>
            <!-- PROPOSTA (rodada 12, RF945): o cabeçalho do grupo do item, com o total do item -->
            <div v-else class="flex items-center gap-2">
              <button
                type="button"
                class="-ml-1 grid size-6 shrink-0 place-items-center rounded text-muted transition-colors hover:bg-elevated hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary"
                :aria-expanded="!diasFechados.includes(g.chave)"
                :aria-label="t.item.filtros.recolherGrupo(it.rotuloCompleto(g.item ?? null))"
                @click="alternarDia(g.chave)"
              >
                <UIcon name="i-lucide-chevron-down" class="size-4 transition-transform duration-200" :class="diasFechados.includes(g.chave) ? '-rotate-90' : ''" />
              </button>
              <UIcon :name="g.item ? 'i-lucide-file-text' : 'i-lucide-circle-off'" class="size-4 shrink-0 text-muted" />
              <button
                v-if="g.item"
                type="button"
                class="min-w-0 truncate text-left text-sm font-semibold text-highlighted transition-colors hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                :aria-label="t.item.filtros.abrirItem(it.rotuloCompleto(g.item))"
                @click="it.abrirItem(g.item)"
              >
                {{ it.rotuloCompleto(g.item) }}
              </button>
              <span v-else class="text-sm font-semibold italic text-muted">{{ t.grade.semItem }}</span>
              <span class="flex-1" />
              <span class="text-sm font-semibold tabular-nums text-highlighted">{{ duracao(g.total) }}</span>
            </div>
            <div v-show="!diasFechados.includes(g.chave)" class="overflow-hidden rounded-lg border border-default">
              <div class="overflow-x-auto">
                <table class="w-full table-fixed text-sm" :class="ts.faseAte('fase3') ? 'min-w-[62rem]' : 'min-w-[52rem]'">
                  <colgroup>
                    <col class="w-11">
                    <col class="w-[22%]">
                    <col>
                    <col class="w-24">
                    <col class="w-20">
                    <col class="w-6">
                    <col class="w-20">
                    <col class="w-36">
                    <col v-if="ts.faseAte('fase3')" class="w-44">
                  </colgroup>
                  <thead>
                    <tr class="border-b border-default text-xs text-muted">
                      <th />
                      <th class="px-3 py-2.5 text-left font-normal">{{ t.timesheet.colunas.tarefa }}</th>
                      <th class="px-3 py-2.5 text-left font-normal">{{ t.grade.descricao }}</th>
                      <th class="px-3 py-2.5 text-center font-normal">{{ t.grade.faturavel }}</th>
                      <th class="px-3 py-2.5 text-right font-normal">{{ t.grade.inicio }}</th>
                      <th />
                      <th class="px-3 py-2.5 text-left font-normal">{{ t.grade.fim }}</th>
                      <th class="px-4 py-2.5 text-right font-normal">{{ t.grade.tempoRegistrado }}</th>
                      <th v-if="ts.faseAte('fase3')" class="px-3 py-2.5 text-left font-normal">{{ t.ritmo.colunaEnvio }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="!g.lancamentos.length"><td :colspan="ts.faseAte('fase3') ? 9 : 8" class="px-4 py-5 text-center text-sm text-muted">{{ t.campo.nenhum }}</td></tr>
                    <tr v-for="l in g.lancamentos" :key="l.id" class="group border-b border-default transition-colors last:border-b-0 hover:bg-elevated/30">
                      <td class="pl-2">
                        <UDropdownMenu
                          v-if="ts.podeEditar(l)"
                          :items="[[{ label: t.geral.editar, icon: 'i-lucide-pencil', onSelect: () => (editando = l) }, { label: t.geral.excluir, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => ts.excluir(l.id) }]]"
                          :content="{ align: 'start' }"
                        >
                          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.campo.acoesDoLancamento" class="opacity-60 group-hover:opacity-100" />
                        </UDropdownMenu>
                      </td>
                      <td class="px-3 py-2.5">
                        <span class="flex min-w-0 items-center gap-2.5">
                          <UTooltip :text="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]">
                            <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-clock'" class="size-4 shrink-0 text-muted" :aria-label="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]" />
                          </UTooltip>
                          <span class="min-w-0">
                            <span class="block truncate" :class="l.tarefa ? 'font-medium text-highlighted' : 'italic text-muted'">{{ ts.nomeDaTarefa(l.tarefa) }}</span>
                            <span v-if="l.tarefa && ts.tarefaPorId(l.tarefa)" class="mt-0.5 flex min-w-0 items-center gap-1 text-xs text-muted">
                              <UIcon :name="iconeDaTarefa[ts.tarefaPorId(l.tarefa)!.status as keyof typeof iconeDaTarefa]" class="size-3.5 shrink-0" :class="corDaTarefa[ts.tarefaPorId(l.tarefa)!.status as keyof typeof corDaTarefa]" />
                              <span class="shrink-0">{{ t.status[ts.tarefaPorId(l.tarefa)!.status as keyof typeof t.status] }}</span>
                              <span v-if="g.dia || !comItem" class="truncate">· {{ localDa(l.tarefa) }}</span>
                            </span>
                          </span>
                        </span>
                      </td>
                      <td class="truncate px-3 py-2.5" :class="l.nota ? 'text-toned' : 'text-dimmed'">{{ l.nota || '-' }}</td>
                      <td class="px-3 py-2.5">
                        <UTooltip :text="l.faturavel ? t.grade.faturavel : t.grade.naoFaturavel">
                          <span class="mx-auto grid size-7 place-items-center rounded-full" :class="l.faturavel ? 'bg-success/15 text-success' : 'bg-elevated text-dimmed'">
                            <UIcon name="i-lucide-dollar-sign" class="size-4" :aria-label="l.faturavel ? t.grade.faturavel : t.grade.naoFaturavel" />
                          </span>
                        </UTooltip>
                      </td>
                      <td class="px-3 py-2.5 text-right tabular-nums text-toned">
                        <!-- Rodada 12: agrupada pelo item, a linha diz o dia -->
                        <span v-if="!g.dia" class="block whitespace-nowrap text-xs capitalize text-muted">{{ formatoDia.format(l.inicio) }}</span>
                        {{ formatoHora.format(l.inicio) }}
                      </td>
                      <td class="text-center text-dimmed">-</td>
                      <td class="px-3 py-2.5 tabular-nums text-toned">{{ formatoHora.format(l.fim) }}</td>
                      <td class="px-4 py-2.5 text-right font-medium tabular-nums text-highlighted">{{ duracao(ts.minutos(l)) }}</td>
                      <!-- PROPOSTA (rodada 10): o status do envio de cada lançamento -->
                      <td v-if="ts.faseAte('fase3')" class="px-3 py-2.5">
                        <UTooltip :text="dicaDoStatus(l)" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                          <UBadge
                            :label="t.timesheet.statusSemana[ts.statusDoLancamento(l)]"
                            :icon="['enviada', 'aprovada'].includes(ts.statusDoLancamento(l)) ? 'i-lucide-lock' : iconeDoStatus[ts.statusDoLancamento(l)]"
                            :color="corDoStatus[ts.statusDoLancamento(l)]"
                            variant="subtle"
                            size="sm"
                            class="max-w-full"
                          />
                        </UTooltip>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div v-if="ts.podeRegistrarAlgo.value && g.dia" class="border-t border-default px-3 py-2.5">
                <UPopover
                  :open="adicionandoEm === g.dia.getTime()"
                  :content="{ align: 'start', sideOffset: 6, collisionPadding: 8 }"
                  :ui="{ content: 'w-[24rem] max-w-[calc(100vw-1rem)]' }"
                  @update:open="(v: boolean) => (adicionandoEm = v ? g.dia!.getTime() : null)"
                >
                  <UButton :label="t.grade.adicionarLancamento" icon="i-lucide-plus" color="neutral" variant="outline" size="xs" />
                  <template #content>
                    <div class="flex max-h-[min(var(--reka-popover-content-available-height,80vh),40rem)] flex-col overflow-y-auto">
                      <div class="flex items-center gap-2 border-b border-default px-4 py-3">
                        <UIcon name="i-lucide-clock-plus" class="size-4 text-primary" />
                        <span class="text-sm font-semibold text-highlighted">{{ t.timesheet.novoLancamento }}</span>
                        <span class="text-xs text-muted">· {{ formatoDiaLongo.format(g.dia) }}</span>
                      </div>
                      <div class="p-4">
                        <FormularioDeTempo :key="g.dia.getTime()" :data-inicial="g.dia" :quem-inicial="EU" @salvo="adicionandoEm = null" />
                      </div>
                    </div>
                  </template>
                </UPopover>
              </div>
            </div>
          </section>
        </div>
      </template>

      <!-- TIMESHEET DA EQUIPE -->
      <template v-else-if="aba === 'equipe'">
        <UEmpty
          v-if="!ts.podeVerEquipe.value"
          icon="i-lucide-lock"
          :title="t.timesheet.semAcessoTitulo"
          :description="t.timesheet.semAcessoDescricao"
          variant="naked"
          class="animate-[entrada_.25s_ease-out] py-14"
        />
        <template v-else-if="pessoaAberta">
          <GradeDaSemana
            :key="`p-${pessoaAberta}-${chaveDoPeriodo}`"
            :quem="pessoaAberta"
            :inicio="faixa.inicio"
            :fim="faixa.fim"
            :ocultar-fds="ocultarFds"
            :editavel="ts.podePorOutros.value"
            :faturavel="filtroFaturavel"
            :ocultar-concluidas="ocultarConcluidas"
            :ordem="ordem"
            :filtro-item="comItem ? it.passaNoFiltroDeItem : undefined"
            :agrupar="comItem ? it.agruparGrade.value : 'tarefa'"
            @abrir="abrirColuna"
          />
        </template>

        <!-- "Todas as planilhas de horas" do ClickUp: pessoa, jornada, Abrir e cada dia numa caixa cinza -->
        <div v-else class="animate-[entrada_.25s_ease-out] overflow-hidden rounded-lg border border-default">
          <div class="overflow-x-auto">
            <table class="w-full table-fixed border-collapse text-sm" :style="{ minWidth: `${Math.max(48, 24 + colunas.length * 7.5)}rem` }">
              <colgroup>
                <col class="w-[30%]">
                <col v-for="c in colunas" :key="c.inicio.getTime()">
                <col class="w-36">
              </colgroup>
              <thead>
                <tr class="border-b border-default">
                  <th class="px-4 py-3 text-left text-sm font-normal text-toned">{{ t.grade.pessoas(equipe.length) }}</th>
                  <th
                    v-for="(c, ci) in colunas"
                    :key="c.inicio.getTime()"
                    class="relative border-l border-default px-2 py-3 text-center text-xs font-normal"
                    :class="[fds(c) ? 'bg-elevated/60' : '', ehHoje(c) ? 'font-medium text-highlighted' : 'text-muted']"
                  >
                    <span v-if="ehHoje(c)" class="absolute inset-x-0 top-0 h-0.5 bg-inverted" />
                    <span v-if="c.tipo === 'dia'" class="capitalize">{{ formatoDia.format(c.inicio) }}</span>
                    <span v-else class="uppercase">{{ rotuloDe(c, ci).cima }} {{ rotuloDe(c, ci).baixo }}</span>
                  </th>
                  <th class="border-l border-default px-2 py-3 text-center text-xs font-normal text-muted">{{ t.timesheet.total }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(p, i) in equipe"
                  :key="p.id"
                  class="group animate-[entrada_.2s_ease-out_both] cursor-pointer border-b border-default transition-colors last:border-b-0 hover:bg-elevated/30"
                  :style="{ animationDelay: `${i * 30}ms` }"
                  tabindex="0"
                  @click="pessoaAberta = p.id"
                  @keydown.enter="pessoaAberta = p.id"
                >
                  <td class="px-4 py-2.5">
                    <span class="flex min-w-0 items-center gap-2.5">
                      <UAvatar :text="iniciais(p.nome)" size="sm" />
                      <span class="min-w-0 flex-1">
                        <span class="flex items-center gap-1.5">
                          <span class="truncate font-medium text-highlighted">{{ p.nome }}</span>
                          <UTooltip v-if="p.timer" :text="`${t.timesheet.rodandoAgora}: ${ts.nomeDaTarefa(p.timer.tarefa)}`">
                            <span class="size-1.5 shrink-0 animate-[pulso-suave_1.6s_ease-in-out_infinite] rounded-full bg-primary" :aria-label="t.timesheet.rodandoAgora" />
                          </UTooltip>
                        </span>
                        <span class="block truncate text-xs tabular-nums text-muted">{{ duracao(p.jornada) }}<template v-if="ts.faseAte('fase3')"> · {{ p.ritmo }}</template></span>
                      </span>
                      <UBadge
                        v-if="ts.faseAte('fase3')"
                        :label="t.timesheet.statusSemana[p.status]"
                        :icon="iconeDoStatus[p.status]"
                        :color="corDoStatus[p.status]"
                        variant="subtle"
                        size="sm"
                        class="shrink-0"
                      />
                      <UButton :label="t.timesheet.abrir" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" size="xs" class="shrink-0" @click.stop="pessoaAberta = p.id" />
                    </span>
                  </td>
                  <td v-for="(d, j) in p.porDia" :key="j" class="border-l border-default p-1.5" :class="fds(colunas[j]!) ? 'bg-elevated/60' : ''">
                    <span class="flex flex-col items-center gap-1.5 rounded-md bg-elevated/70 px-2 pb-1.5 pt-2 transition-colors group-hover:bg-elevated">
                      <span class="tabular-nums" :class="d.min ? 'font-medium text-highlighted' : 'text-muted'">{{ d.min ? duracao(d.min) : '0h' }}</span>
                      <UProgress :model-value="Math.min(d.min, d.meta || d.min)" :max="d.meta || 1" :color="d.meta && d.min > d.meta ? 'warning' : 'primary'" size="2xs" class="w-full" />
                    </span>
                  </td>
                  <td class="border-l border-default p-1.5">
                    <span class="flex flex-col items-center gap-1.5 rounded-md bg-elevated/70 px-2 pb-1.5 pt-2 transition-colors group-hover:bg-elevated">
                      <span class="font-semibold tabular-nums" :class="p.jornada && p.total > p.jornada ? 'text-warning' : 'text-highlighted'">{{ p.total ? duracao(p.total) : '0h' }}</span>
                      <UProgress :model-value="Math.min(p.total, p.jornada || p.total)" :max="p.jornada || 1" :color="p.jornada && p.total > p.jornada ? 'warning' : 'primary'" size="2xs" class="w-full" />
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>

    </div>

    <!-- APROVAÇÕES (fase 3): monta a mesma barra; os ícones do módulo vêm daqui -->
    <Aprovacoes v-else>
      <template #modulo>
        <UButton :label="t.envios.titulo" icon="i-lucide-inbox" color="neutral" variant="ghost" size="sm" class="text-dimmed" @click="enviosAbertos = true" />
        <UTooltip :text="t.timesheet.exportar">
          <UButton icon="i-lucide-file-down" color="neutral" variant="ghost" size="sm" class="text-dimmed" :aria-label="t.timesheet.exportar" @click="exportar" />
        </UTooltip>
        <UButton v-if="ts.ehOwner.value" :label="t.timesheet.configuracoes" icon="i-lucide-settings" color="neutral" variant="outline" size="sm" @click="configAberta = true" />
      </template>
    </Aprovacoes>

    <UModal v-model:open="modalEdicao" :title="t.form.editando" :ui="{ content: 'sm:max-w-md' }">
      <template #body>
        <FormularioDeTempo v-if="editando" :key="editando.id" :lancamento="editando" @salvo="editando = null" @cancelar="editando = null" />
      </template>
    </UModal>
    <ConfigTimesheet v-model:open="configAberta" />
    <MeusEnvios v-model:open="enviosAbertos" @abrir="abrirPeriodo" @enviar="enviarAberto = true" />
    <EnviarParaAprovacao v-model:open="enviarAberto" />
  </div>
</template>
