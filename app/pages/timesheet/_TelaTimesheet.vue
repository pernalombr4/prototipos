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
 */
import type { Lancamento, StatusDaSemana } from './mocks'
import { iniciais, pessoas } from './mocks'
import { aprovadorDe, EU, useTimesheet } from './estado'
import type { Coluna } from './tempo'
import { colunasDoPeriodo, dataDe, diasEntre, duracao, inicioDaSemana, inicioDoDia, mesmoDia, naColuna, paraInputData, rotuloDaColuna, somarDias, somarMeses } from './tempo'
import Aprovacoes from './_Aprovacoes.vue'
import ConfigTimesheet from './_ConfigTimesheet.vue'
import FormularioDeTempo from './_FormularioDeTempo.vue'
import type { OrdemDaGrade } from './_GradeDaSemana.vue'
import GradeDaSemana from './_GradeDaSemana.vue'
import MeusEnvios from './_MeusEnvios.vue'

const ts = useTimesheet()
const { t } = ts
const toast = useToast()

/* ---------- abas ---------- */
const ehAprovador = computed(() => ts.ehOwner.value || pessoas.some(p => p.id !== EU && aprovadorDe(p.id).aprovador === EU))
const aba = ref<'meu' | 'equipe' | 'aprovacoes'>('meu')
const abas = computed(() => [
  { value: 'meu', label: t.value.timesheet.abas.meu },
  { value: 'equipe', label: t.value.timesheet.abas.equipe },
  ...(ts.faseAte('fase3') && ehAprovador.value ? [{ value: 'aprovacoes', label: t.value.timesheet.abas.aprovacoes }] : []),
])
watch(() => ts.fase.value, () => { if (aba.value === 'aprovacoes' && !ts.faseAte('fase3')) aba.value = 'meu' })

/* ---------- período (rodada 5) ---------- */
type TipoDePeriodo = 'dia' | 'semana' | 'mes' | 'ano' | 'intervalo'
const hojeDia = computed(() => inicioDoDia(new Date(ts.agora.value)))
const tipoEscolhido = ref<TipoDePeriodo>('semana')
/** Aprovações trabalham por semana. */
const tipo = computed<TipoDePeriodo>(() => (aba.value === 'aprovacoes' ? 'semana' : tipoEscolhido.value))
const tipos = computed(() => (['dia', 'semana', 'mes', 'ano', 'intervalo'] as const).map(v => ({ value: v, label: t.value.periodo[v] })))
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
const segunda = computed(() => inicioDaSemana(faixa.value.inicio))
const ehPeriodoAtual = computed(() => hojeDia.value >= faixa.value.inicio && hojeDia.value < faixa.value.fim)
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
/* Rodada 8: o tipo de período mora no menu do próprio rótulo, como no ClickUp */
const periodoAberto = ref(false)
function escolherTipo(v: TipoDePeriodo) {
  tipoEscolhido.value = v
  if (v !== 'intervalo') periodoAberto.value = false
}
function irParaAtual() {
  if (tipoEscolhido.value === 'intervalo') tipoEscolhido.value = 'semana'
  referencia.value = hojeDia.value
  periodoAberto.value = false
}
const chaveDoPeriodo = computed(() => `${faixa.value.inicio.getTime()}-${faixa.value.fim.getTime()}`)

/* ---------- meu ---------- */
const modo = ref<'grade' | 'lista'>('grade')
const minhaSemana = computed<StatusDaSemana>(() => ts.statusDa(EU, segunda.value))
const corDaSemana = { aberta: 'neutral', enviada: 'info', alteracoes: 'warning', aprovada: 'success' } as const
const iconeDaSemana = { aberta: 'i-lucide-circle-dashed', enviada: 'i-lucide-clock', alteracoes: 'i-lucide-message-square-warning', aprovada: 'i-lucide-circle-check' } as const
const avisoDaSemana = computed(() => ({ aberta: '', enviada: t.value.timesheet.travadaAviso, aprovada: t.value.timesheet.aprovadaAviso, alteracoes: t.value.timesheet.alteracoesAviso }[minhaSemana.value]))
const meuAprovador = computed(() => ts.pessoaPorId(aprovadorDe(EU).aprovador)?.nome ?? '')
const motivoDaSemana = computed(() => (minhaSemana.value === 'alteracoes' ? ts.motivoDa(EU, segunda.value) : ''))
const timerRodando = computed(() => !!ts.timerDe(EU))
/* Rodada 6: o status ao lado das datas, de quem está na tela (eu, ou a pessoa aberta na equipe) */
const quemDaVez = computed(() => (aba.value === 'meu' ? EU : aba.value === 'equipe' ? pessoaAberta.value : null))
const statusDaVez = computed<StatusDaSemana>(() => (quemDaVez.value ? ts.statusDa(quemDaVez.value, segunda.value) : 'aberta'))
const mostrarStatus = computed(() => ts.faseAte('fase3') && tipo.value === 'semana' && !!quemDaVez.value)
/** Semana atual ou passada pode ser enviada; semana futura, não. */
const podeEnviar = computed(() => tipo.value === 'semana' && segunda.value <= hojeDia.value)
function enviarSemana() {
  if (timerRodando.value) return
  ts.definirStatus(EU, segunda.value, 'enviada')
  toast.add({ icon: 'i-lucide-send', color: 'success', title: t.value.toasts.semanaEnviada })
}
function retirarEnvio() {
  ts.definirStatus(EU, segunda.value, 'aberta')
  toast.add({ icon: 'i-lucide-undo-2', title: t.value.toasts.envioRetirado })
}

/* Rodada 6: Meus envios e o aviso da semana devolvida */
const enviosAbertos = ref(false)
const devolvidas = computed(() => Object.entries(ts.semanas.value)
  .filter(([k, st]) => st === 'alteracoes' && k.startsWith(`${EU}:`))
  .map(([k]) => dataDe(k.split(':')[1]!, '00:00'))
  .filter(d => !(tipo.value === 'semana' && mesmoDia(d, segunda.value)))
  .sort((a, b) => a.getTime() - b.getTime()))
function abrirSemana(d: Date) {
  aba.value = 'meu'
  tipoEscolhido.value = 'semana'
  referencia.value = d
  enviosAbertos.value = false
}
const formatoCurto = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: 'short' }))

/* ---------- chips (rodada 8) ---------- */
const filtroFaturavel = ref<'todos' | 'sim' | 'nao'>('todos')
const ocultarConcluidas = ref(false)
const ordem = ref<OrdemDaGrade>('adicao')
const passaNoFiltro = (l: Lancamento) => filtroFaturavel.value === 'todos' || (filtroFaturavel.value === 'sim') === l.faturavel
const rotuloFaturavel = computed(() => ({ todos: t.value.grade.filtroFaturavel, sim: t.value.grade.faturaveis, nao: t.value.grade.naoFaturaveis }[filtroFaturavel.value]))
const itensFaturavel = computed(() => [(['todos', 'sim', 'nao'] as const).map(v => ({
  label: { todos: t.value.timesheet.todos, sim: t.value.grade.faturaveis, nao: t.value.grade.naoFaturaveis }[v],
  type: 'checkbox' as const, checked: filtroFaturavel.value === v,
  onUpdateChecked: () => (filtroFaturavel.value = v),
}))])
const itensOrdem = computed(() => [(['adicao', 'nome', 'tempo'] as const).map(v => ({
  label: t.value.grade.ordens[v], type: 'checkbox' as const, checked: ordem.value === v,
  onUpdateChecked: () => (ordem.value = v),
}))])

/* ---------- lista de lançamentos, agrupada por dia como no ClickUp ---------- */
const diasDaLista = computed(() => {
  const ls = ts.lancamentos.value.filter(l => l.quem === EU && l.inicio >= faixa.value.inicio && l.inicio < faixa.value.fim && passaNoFiltro(l))
  return diasEntre(faixa.value.inicio, faixa.value.fim)
    .map((dia) => {
      const doDia = ls.filter(l => mesmoDia(l.inicio, dia)).sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
      return { dia, lancamentos: doDia, total: doDia.reduce((a, l) => a + ts.minutos(l), 0), meta: metaNoDia(EU, dia) }
    })
    .filter(g => g.lancamentos.length || mesmoDia(g.dia, hojeDia.value))
})
const diasFechados = ref<number[]>([])
const alternarDia = (d: Date) => (diasFechados.value = diasFechados.value.includes(d.getTime()) ? diasFechados.value.filter(x => x !== d.getTime()) : [...diasFechados.value, d.getTime()])
const adicionandoEm = ref<number | null>(null)
const travadoNoDia = (d: Date) => ts.faseAte('fase3') && !ts.ehOwner.value && ts.semanaTravada(EU, d)
const iconeDaTarefa = { pending: 'i-lucide-circle-dashed', working: 'i-lucide-circle-dot', blocked: 'i-lucide-circle-slash', completed: 'i-lucide-circle-check' } as const
const corDaTarefa = { pending: 'text-dimmed', working: 'text-info', blocked: 'text-error', completed: 'text-success' } as const
const localDa = (id: number | null) => {
  const x = id ? ts.tarefaPorId(id) : null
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
const equipe = computed(() => pessoas.filter(p => p.tipo !== 'viewer').map((p) => {
  const ls = ts.lancamentos.value.filter(l => l.quem === p.id && l.inicio >= faixa.value.inicio && l.inicio < faixa.value.fim && passaNoFiltro(l))
  const porDia = colunas.value.map(c => ({ min: ls.filter(l => naColuna(l.inicio, c)).reduce((a, l) => a + ts.minutos(l), 0), meta: metaNaColuna(p.id, c) }))
  return {
    ...p, porDia,
    total: ls.reduce((a, l) => a + ts.minutos(l), 0),
    jornada: diasEntre(faixa.value.inicio, faixa.value.fim).reduce((a, d) => a + metaNoDia(p.id, d), 0),
    timer: ts.timerDe(p.id),
    status: ts.statusDa(p.id, segunda.value),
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
    <!-- A barra de abas do ClickUp: nome da página, abas e Configurações -->
    <div class="sticky top-0 z-10 border-b border-default bg-default">
      <div class="mx-auto flex w-full max-w-[120rem] flex-wrap items-center gap-x-4 px-4 sm:px-6 lg:px-8">
        <span class="flex items-center gap-2 py-3 text-sm font-semibold text-highlighted">
          <UIcon name="i-lucide-timer" class="size-4.5 text-primary" />{{ t.timesheet.titulo }}
        </span>
        <USeparator orientation="vertical" class="h-5" />
        <UTabs v-model="aba" :items="abas" :content="false" variant="link" :ui="{ list: 'border-0', trigger: 'py-3.5' }" />
        <span class="flex-1" />
        <span class="flex items-center gap-2 py-2">
          <UButton v-if="ts.faseAte('fase3')" :label="t.envios.titulo" icon="i-lucide-inbox" color="neutral" variant="soft" size="sm" @click="enviosAbertos = true" />
          <UButton :label="t.timesheet.exportar" icon="i-lucide-file-down" color="neutral" variant="soft" size="sm" @click="exportar" />
          <UButton v-if="ts.faseAte('fase3') && ts.ehOwner.value" :label="t.timesheet.configuracoes" icon="i-lucide-settings" color="neutral" variant="soft" size="sm" @click="configAberta = true" />
        </span>
      </div>
    </div>

    <div class="mx-auto flex w-full max-w-[120rem] flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
      <!-- Período: as setas, o rótulo grande e o menu do tipo de período (rodadas 5 e 8) -->
      <!-- Rodada 7: em Aprovações, o período vira filtro da lista (como no ClickUp) -->
      <div v-if="aba !== 'aprovacoes'" class="flex flex-wrap items-center gap-1">
        <template v-if="tipo !== 'intervalo'">
          <UButton icon="i-lucide-chevron-left" color="neutral" variant="ghost" :aria-label="tipo === 'semana' ? t.timesheet.anterior : t.periodo.anterior" @click="mover(-1)" />
          <UButton icon="i-lucide-chevron-right" color="neutral" variant="ghost" :aria-label="tipo === 'semana' ? t.timesheet.proxima : t.periodo.proximo" @click="mover(1)" />
        </template>
        <UPopover v-model:open="periodoAberto" :content="{ align: 'start', sideOffset: 6 }">
          <UButton
            color="neutral"
            variant="ghost"
            trailing-icon="i-lucide-chevron-down"
            :aria-label="`${t.grade.periodoDoTipo}: ${rotuloDoPeriodo}`"
            class="px-2 text-xl font-semibold tabular-nums text-highlighted"
          >
            {{ rotuloDoPeriodo }}
          </UButton>
          <template #content>
            <div class="flex w-72 flex-col gap-0.5 p-2">
              <span class="px-2 pb-1 pt-0.5 text-xs font-medium text-muted">{{ t.grade.periodoDoTipo }}</span>
              <UButton
                v-for="x in tipos"
                :key="x.value"
                :label="x.label"
                color="neutral"
                :variant="tipoEscolhido === x.value ? 'soft' : 'ghost'"
                :trailing-icon="tipoEscolhido === x.value ? 'i-lucide-check' : undefined"
                block
                class="justify-between"
                @click="escolherTipo(x.value)"
              />
              <div v-if="tipoEscolhido === 'intervalo'" class="grid animate-[entrada_.2s_ease-out] grid-cols-2 gap-2 px-1 pt-1.5">
                <UFormField :label="t.periodo.de" size="xs">
                  <UInput v-model="intervaloDe" type="date" :max="intervaloAte" size="sm" class="w-full" />
                </UFormField>
                <UFormField :label="t.periodo.ate" size="xs">
                  <UInput v-model="intervaloAte" type="date" :min="intervaloDe" size="sm" class="w-full" />
                </UFormField>
              </div>
              <USeparator class="my-1.5" />
              <UButton :label="t.grade.irParaAtual" icon="i-lucide-calendar-check" color="neutral" variant="outline" size="sm" block :disabled="ehPeriodoAtual && tipoEscolhido !== 'intervalo'" @click="irParaAtual" />
            </div>
          </template>
        </UPopover>
        <!-- PROPOSTA (rodada 6): o status de envio ao lado das datas, como no ClickUp -->
        <UBadge
          v-if="mostrarStatus"
          :key="`${quemDaVez}-${statusDaVez}-${segunda.getTime()}`"
          :label="t.timesheet.statusSemana[statusDaVez]"
          :icon="iconeDaSemana[statusDaVez]"
          :color="corDaSemana[statusDaVez]"
          variant="subtle"
          class="ml-1 animate-[entrada_.2s_ease-out]"
        />
        <span class="flex-1" />
        <!-- Fase 3: envio da semana -->
        <template v-if="aba === 'meu' && ts.faseAte('fase3') && podeEnviar">
          <UButton v-if="minhaSemana === 'enviada'" :label="t.timesheet.retirarEnvio" icon="i-lucide-undo-2" color="neutral" variant="outline" @click="retirarEnvio" />
          <UTooltip v-else-if="minhaSemana !== 'aprovada'" :text="t.timesheet.timerRodandoNaoEnvia" :disabled="!timerRodando">
            <UButton
              :label="minhaSemana === 'alteracoes' ? t.timesheet.reenviar : t.timesheet.enviar"
              icon="i-lucide-send"
              :aria-disabled="timerRodando ? 'true' : undefined"
              :class="timerRodando ? 'cursor-not-allowed opacity-60' : ''"
              @click="enviarSemana"
            />
          </UTooltip>
        </template>
      </div>

      <!-- Chips de filtro, como no ClickUp; à direita, fins de semana e Grade | Lançamentos -->
      <div v-if="aba !== 'aprovacoes' && (aba === 'meu' || ts.podeVerEquipe.value)" class="-mt-1 flex flex-wrap items-center gap-2">
        <UDropdownMenu :items="itensFaturavel" :content="{ align: 'start' }">
          <UButton :label="rotuloFaturavel" icon="i-lucide-dollar-sign" color="neutral" :variant="filtroFaturavel === 'todos' ? 'outline' : 'soft'" size="xs" class="rounded-full px-2.5" />
        </UDropdownMenu>
        <template v-if="gradeNaTela">
          <UButton
            :label="t.grade.ocultarConcluidas"
            :icon="ocultarConcluidas ? 'i-lucide-eye-off' : 'i-lucide-circle-check'"
            color="neutral"
            :variant="ocultarConcluidas ? 'soft' : 'outline'"
            size="xs"
            class="rounded-full px-2.5"
            :aria-pressed="ocultarConcluidas"
            @click="ocultarConcluidas = !ocultarConcluidas"
          />
          <UDropdownMenu :items="itensOrdem" :content="{ align: 'start' }">
            <UButton :label="t.grade.ordens[ordem]" icon="i-lucide-arrow-up-down" color="neutral" :variant="ordem === 'adicao' ? 'outline' : 'soft'" size="xs" class="rounded-full px-2.5" :aria-label="`${t.grade.ordem}: ${t.grade.ordens[ordem]}`" />
          </UDropdownMenu>
        </template>
        <span class="flex-1" />
        <USwitch v-if="tipo !== 'dia' && colunas.every(c => c.tipo === 'dia')" v-model="ocultarFds" :label="t.timesheet.ocultarFds" size="sm" />
        <div v-if="aba === 'meu'" class="ml-2 flex rounded-md bg-elevated p-0.5" role="group">
          <UButton
            icon="i-lucide-sheet"
            :label="t.timesheet.grade"
            color="neutral"
            :variant="modo === 'grade' ? 'outline' : 'ghost'"
            size="xs"
            :class="modo === 'grade' ? 'bg-default' : 'text-muted'"
            :aria-pressed="modo === 'grade'"
            @click="modo = 'grade'"
          />
          <UButton
            icon="i-lucide-list"
            :label="t.timesheet.lancamentos"
            color="neutral"
            :variant="modo === 'lista' ? 'outline' : 'ghost'"
            size="xs"
            :class="modo === 'lista' ? 'bg-default' : 'text-muted'"
            :aria-pressed="modo === 'lista'"
            @click="modo = 'lista'"
          />
        </div>
      </div>

      <!-- MEU TIMESHEET -->
      <template v-if="aba === 'meu'">
        <!-- PROPOSTA (rodada 6): outra semana devolvida pede ação, mesmo fora da tela -->
        <UAlert
          v-if="ts.faseAte('fase3') && devolvidas.length"
          icon="i-lucide-message-square-warning"
          color="warning"
          variant="subtle"
          :title="t.envios.devolvidas(devolvidas.length)"
          :description="t.envios.devolvidasDescricao"
          :actions="[
            { label: `${t.envios.abrir} ${formatoCurto.format(devolvidas[0]!)} - ${formatoCurto.format(somarDias(devolvidas[0]!, 6))}`, color: 'warning', variant: 'outline', size: 'xs', onClick: () => abrirSemana(devolvidas[0]!) },
            { label: t.envios.ver, color: 'neutral', variant: 'ghost', size: 'xs', onClick: () => (enviosAbertos = true) },
          ]"
          orientation="horizontal"
          class="animate-[entrada_.2s_ease-out]"
        />
        <UAlert
          v-if="ts.faseAte('fase3') && tipo === 'semana' && avisoDaSemana"
          :key="`aviso-${segunda.getTime()}`"
          :icon="minhaSemana === 'alteracoes' ? 'i-lucide-message-square-warning' : 'i-lucide-lock'"
          :color="minhaSemana === 'alteracoes' ? 'warning' : 'info'"
          variant="subtle"
          :title="motivoDaSemana ? avisoDaSemana : undefined"
          :description="motivoDaSemana ? t.timesheet.motivoDe(meuAprovador, motivoDaSemana) : avisoDaSemana"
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
          class="animate-[entrada_.25s_ease-out]"
          @abrir="abrirColuna"
        />

        <!-- Lançamentos por dia, como as "entradas de tempo" do ClickUp -->
        <div v-else class="flex animate-[entrada_.25s_ease-out] flex-col gap-7">
          <UEmpty v-if="!diasDaLista.length" icon="i-lucide-list" :title="t.timesheet.vazioTitulo" :description="t.timesheet.vazioDescricao" variant="naked" class="py-12" />
          <section v-for="g in diasDaLista" :key="g.dia.getTime()" class="flex flex-col gap-2.5">
            <div class="flex items-end gap-3">
              <button
                type="button"
                class="-ml-1 flex items-center gap-1.5 rounded px-1 text-sm font-semibold text-highlighted transition-colors hover:bg-elevated focus-visible:outline-2 focus-visible:outline-primary"
                :aria-expanded="!diasFechados.includes(g.dia.getTime())"
                :aria-label="t.grade.mostrarDia(formatoDiaLongo.format(g.dia))"
                @click="alternarDia(g.dia)"
              >
                <UIcon name="i-lucide-chevron-down" class="size-4 text-muted transition-transform duration-200" :class="diasFechados.includes(g.dia.getTime()) ? '-rotate-90' : ''" />
                <span class="inline-block first-letter:uppercase">{{ formatoDiaLongo.format(g.dia) }}</span>
                <UBadge v-if="mesmoDia(g.dia, hojeDia)" :label="t.geral.hoje" color="neutral" variant="soft" size="sm" class="ml-1" />
              </button>
              <span class="flex-1" />
              <span class="flex w-40 flex-col items-end gap-1.5">
                <span class="text-sm tabular-nums"><span class="font-semibold text-highlighted">{{ duracao(g.total) }}</span><span v-if="g.meta" class="text-muted"> / {{ duracao(g.meta) }}</span></span>
                <UProgress :model-value="Math.min(g.total, g.meta || g.total)" :max="g.meta || 1" :color="g.meta && g.total > g.meta ? 'warning' : 'primary'" size="2xs" class="w-full" />
              </span>
            </div>
            <div v-show="!diasFechados.includes(g.dia.getTime())" class="overflow-hidden rounded-lg border border-default">
              <div class="overflow-x-auto">
                <table class="w-full min-w-[56rem] table-fixed text-sm">
                  <colgroup>
                    <col class="w-11">
                    <col class="w-[32%]">
                    <col>
                    <col class="w-24">
                    <col class="w-24">
                    <col class="w-6">
                    <col class="w-24">
                    <col class="w-40">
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
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="!g.lancamentos.length"><td colspan="8" class="px-4 py-5 text-center text-sm text-muted">{{ t.campo.nenhum }}</td></tr>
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
                              <span class="truncate">· {{ localDa(l.tarefa) }}</span>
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
                      <td class="px-3 py-2.5 text-right tabular-nums text-toned">{{ formatoHora.format(l.inicio) }}</td>
                      <td class="text-center text-dimmed">-</td>
                      <td class="px-3 py-2.5 tabular-nums text-toned">{{ formatoHora.format(l.fim) }}</td>
                      <td class="px-4 py-2.5 text-right font-medium tabular-nums text-highlighted">{{ duracao(ts.minutos(l)) }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div v-if="ts.podeRegistrarAlgo.value && !travadoNoDia(g.dia)" class="border-t border-default px-3 py-2.5">
                <UPopover
                  :open="adicionandoEm === g.dia.getTime()"
                  :content="{ align: 'start', sideOffset: 6, collisionPadding: 8 }"
                  :ui="{ content: 'w-[24rem] max-w-[calc(100vw-1rem)]' }"
                  @update:open="(v: boolean) => (adicionandoEm = v ? g.dia.getTime() : null)"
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
          <div class="flex animate-[entrada_.2s_ease-out] items-center gap-3">
            <UButton icon="i-lucide-arrow-left" :label="t.timesheet.voltarEquipe" color="neutral" variant="outline" size="sm" @click="pessoaAberta = null" />
            <UAvatar :text="iniciais(ts.pessoaPorId(pessoaAberta)?.nome ?? '')" size="sm" />
            <span class="text-base font-semibold text-highlighted">{{ t.timesheet.timesheetDe(ts.pessoaPorId(pessoaAberta)?.nome ?? '') }}</span>
          </div>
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
                        <span class="block text-xs tabular-nums text-muted">{{ duracao(p.jornada) }}</span>
                      </span>
                      <UBadge
                        v-if="ts.faseAte('fase3') && tipo === 'semana'"
                        :label="t.timesheet.statusSemana[p.status]"
                        :icon="iconeDaSemana[p.status]"
                        :color="corDaSemana[p.status]"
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
                      <span class="font-semibold tabular-nums" :class="p.jornada && p.total > p.jornada ? 'text-warning' : 'text-highlighted'">{{ duracao(p.total) }}</span>
                      <UProgress :model-value="Math.min(p.total, p.jornada || p.total)" :max="p.jornada || 1" :color="p.jornada && p.total > p.jornada ? 'warning' : 'primary'" size="2xs" class="w-full" />
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>

      <!-- APROVAÇÕES (fase 3) -->
      <Aprovacoes v-else class="animate-[entrada_.25s_ease-out]" />
    </div>

    <UModal v-model:open="modalEdicao" :title="t.form.editando" :ui="{ content: 'sm:max-w-md' }">
      <template #body>
        <FormularioDeTempo v-if="editando" :key="editando.id" :lancamento="editando" @salvo="editando = null" @cancelar="editando = null" />
      </template>
    </UModal>
    <ConfigTimesheet v-model:open="configAberta" />
    <MeusEnvios v-model:open="enviosAbertos" @abrir="abrirSemana" />
  </div>
</template>
