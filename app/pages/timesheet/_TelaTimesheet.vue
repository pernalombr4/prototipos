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
 */
import type { Lancamento, StatusDaSemana } from './mocks'
import { iniciais, pessoas } from './mocks'
import { aprovadorDe, EU, useTimesheet } from './estado'
import type { Coluna } from './tempo'
import { colunasDoPeriodo, dataDe, diasEntre, duracao, inicioDaSemana, inicioDoDia, mesmoDia, naColuna, paraInputData, rotuloDaColuna, somarDias, somarMeses } from './tempo'
import Aprovacoes from './_Aprovacoes.vue'
import ConfigTimesheet from './_ConfigTimesheet.vue'
import FormularioDeTempo from './_FormularioDeTempo.vue'
import GradeDaSemana from './_GradeDaSemana.vue'
import MeusEnvios from './_MeusEnvios.vue'

const ts = useTimesheet()
const { t } = ts
const toast = useToast()

/* ---------- abas ---------- */
const ehAprovador = computed(() => ts.ehOwner.value || pessoas.some(p => p.id !== EU && aprovadorDe(p.id).aprovador === EU))
const aba = ref<'meu' | 'equipe' | 'aprovacoes'>('meu')
const abas = computed(() => [
  { value: 'meu', label: t.value.timesheet.abas.meu, icon: 'i-lucide-user' },
  { value: 'equipe', label: t.value.timesheet.abas.equipe, icon: 'i-lucide-users' },
  ...(ts.faseAte('fase3') && ehAprovador.value ? [{ value: 'aprovacoes', label: t.value.timesheet.abas.aprovacoes, icon: 'i-lucide-badge-check' }] : []),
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
/* Mês, ano ou intervalo abertos e a aba vai para Aprovações (que é por semana): a semana atual,
   se cai no período; senão, a primeira semana que começa dentro dele. */
watch(aba, (nova) => {
  if (nova !== 'aprovacoes' || !['mes', 'ano', 'intervalo'].includes(tipoEscolhido.value)) return
  const f = faixaDe(tipoEscolhido.value)
  if (hojeDia.value >= f.inicio && hojeDia.value < f.fim) { referencia.value = hojeDia.value; return }
  const s = inicioDaSemana(f.inicio)
  const primeira = s < f.inicio ? somarDias(s, 7) : s
  referencia.value = primeira < f.fim ? primeira : f.inicio
})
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
const rotuloAtual = computed(() => ({ dia: t.value.periodo.hoje, semana: t.value.timesheet.estaSemana, mes: t.value.periodo.esteMes, ano: t.value.periodo.esteAno, intervalo: '' }[tipo.value]))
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

/* ---------- lista de lançamentos ---------- */
const filtroFaturavel = ref<'todos' | 'sim' | 'nao'>('todos')
const listaDaSemana = computed(() => ts.lancamentos.value
  .filter(l => l.quem === EU && l.inicio >= faixa.value.inicio && l.inicio < faixa.value.fim)
  .filter(l => filtroFaturavel.value === 'todos' || (filtroFaturavel.value === 'sim') === l.faturavel)
  .sort((a, b) => b.inicio.getTime() - a.inicio.getTime()))
const formatoDia = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit' }))
const formatoHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { hour: '2-digit', minute: '2-digit' }))
const editando = ref<Lancamento | null>(null)
const modalEdicao = computed({ get: () => !!editando.value, set: (v) => { if (!v) editando.value = null } })

/* ---------- equipe ---------- */
const pessoaAberta = ref<number | null>(null)
watch(aba, () => (pessoaAberta.value = null))
function abrirPessoa(id: number) { aba.value = 'equipe'; nextTick(() => (pessoaAberta.value = id)) }
const colunas = computed(() => colunasDoPeriodo(faixa.value.inicio, faixa.value.fim, ocultarFds.value))
const rotuloDe = (c: Coluna, i: number) => rotuloDaColuna(c, colunas.value.slice(0, i).filter(x => x.tipo === c.tipo).length, t.value.locale, t.value.dias, t.value.periodo.semanaCurta)
const equipe = computed(() => pessoas.filter(p => p.tipo !== 'viewer').map((p) => {
  const ls = ts.lancamentos.value.filter(l => l.quem === p.id && l.inicio >= faixa.value.inicio && l.inicio < faixa.value.fim)
  const porDia = colunas.value.map(c => ls.filter(l => naColuna(l.inicio, c)).reduce((a, l) => a + ts.minutos(l), 0))
  return {
    ...p, porDia,
    total: ls.reduce((a, l) => a + ts.minutos(l), 0),
    jornada: diasEntre(faixa.value.inicio, faixa.value.fim).reduce((a, d) => a + ts.jornadaNoDia(p.id, d), 0),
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
    <div class="mx-auto flex w-full max-w-[120rem] flex-col gap-4 px-4 py-5 sm:px-6 lg:px-8">
      <!-- Título e ações -->
      <div class="flex flex-wrap items-center gap-3">
        <UIcon name="i-lucide-timer" class="size-6 text-primary" />
        <h1 class="text-xl font-semibold text-highlighted">{{ t.timesheet.titulo }}</h1>
        <span class="flex-1" />
        <UButton v-if="ts.faseAte('fase3')" :label="t.envios.titulo" icon="i-lucide-inbox" color="neutral" variant="outline" size="sm" @click="enviosAbertos = true" />
        <UButton :label="t.timesheet.exportar" icon="i-lucide-file-down" color="neutral" variant="outline" size="sm" @click="exportar" />
        <UButton v-if="ts.faseAte('fase3') && ts.ehOwner.value" :label="t.timesheet.configuracoes" icon="i-lucide-settings" color="neutral" variant="outline" size="sm" @click="configAberta = true" />
      </div>

      <UTabs v-model="aba" :items="abas" :content="false" variant="link" size="sm" class="border-b border-default" />

      <!-- Período (rodada 5): Dia, Semana, Mês, Ano ou Intervalo personalizado -->
      <div class="flex flex-wrap items-center gap-2">
        <USelect
          v-if="aba !== 'aprovacoes'"
          v-model="tipoEscolhido"
          :items="tipos"
          icon="i-lucide-calendar-range"
          size="sm"
          class="w-52"
          :aria-label="t.periodo.tipo"
        />
        <UFieldGroup v-if="tipo === 'intervalo'" size="sm">
          <UInput v-model="intervaloDe" type="date" :max="intervaloAte" :aria-label="t.periodo.de" class="w-40" />
          <UInput v-model="intervaloAte" type="date" :min="intervaloDe" :aria-label="t.periodo.ate" class="w-40" />
        </UFieldGroup>
        <template v-else>
          <UFieldGroup size="sm">
            <UButton icon="i-lucide-chevron-left" color="neutral" variant="outline" :aria-label="tipo === 'semana' ? t.timesheet.anterior : t.periodo.anterior" @click="mover(-1)" />
            <UButton :label="rotuloAtual" color="neutral" variant="outline" :disabled="ehPeriodoAtual" @click="referencia = hojeDia" />
            <UButton icon="i-lucide-chevron-right" color="neutral" variant="outline" :aria-label="tipo === 'semana' ? t.timesheet.proxima : t.periodo.proximo" @click="mover(1)" />
          </UFieldGroup>
          <span class="text-sm font-medium tabular-nums text-highlighted">{{ rotuloDoPeriodo }}</span>
          <!-- PROPOSTA (rodada 6): o status de envio ao lado das datas, como no ClickUp -->
          <UBadge
            v-if="mostrarStatus"
            :key="`${quemDaVez}-${statusDaVez}-${segunda.getTime()}`"
            :label="t.timesheet.statusSemana[statusDaVez]"
            :icon="iconeDaSemana[statusDaVez]"
            :color="corDaSemana[statusDaVez]"
            variant="subtle"
            class="animate-[entrada_.2s_ease-out]"
          />
        </template>
        <USwitch v-if="tipo !== 'dia' && colunas.every(c => c.tipo === 'dia')" v-model="ocultarFds" :label="t.timesheet.ocultarFds" size="sm" class="ml-2" />
        <span class="flex-1" />
        <template v-if="aba === 'meu'">
          <UFieldGroup size="sm">
            <UButton icon="i-lucide-grid-3x3" :label="t.timesheet.grade" :color="modo === 'grade' ? 'primary' : 'neutral'" :variant="modo === 'grade' ? 'soft' : 'outline'" @click="modo = 'grade'" />
            <UButton icon="i-lucide-list" :label="t.timesheet.lancamentos" :color="modo === 'lista' ? 'primary' : 'neutral'" :variant="modo === 'lista' ? 'soft' : 'outline'" @click="modo = 'lista'" />
          </UFieldGroup>
          <!-- Fase 3: envio da semana -->
          <template v-if="ts.faseAte('fase3') && podeEnviar">
            <UButton v-if="minhaSemana === 'enviada'" :label="t.timesheet.retirarEnvio" icon="i-lucide-undo-2" color="neutral" variant="outline" size="sm" @click="retirarEnvio" />
            <UTooltip v-else-if="minhaSemana !== 'aprovada'" :text="t.timesheet.timerRodandoNaoEnvia" :disabled="!timerRodando">
              <UButton
                :label="minhaSemana === 'alteracoes' ? t.timesheet.reenviar : t.timesheet.enviar"
                icon="i-lucide-send"
                size="sm"
                :aria-disabled="timerRodando ? 'true' : undefined"
                :class="timerRodando ? 'cursor-not-allowed opacity-60' : ''"
                @click="enviarSemana"
              />
            </UTooltip>
          </template>
        </template>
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
        <GradeDaSemana v-if="modo === 'grade'" :key="`g-${chaveDoPeriodo}`" :quem="EU" :inicio="faixa.inicio" :fim="faixa.fim" :ocultar-fds="ocultarFds" :editavel="ts.podeRegistrarAlgo.value" class="animate-[entrada_.25s_ease-out]" @abrir="abrirColuna" />
        <div v-else class="flex animate-[entrada_.25s_ease-out] flex-col gap-2">
          <div class="flex items-center gap-2">
            <span class="text-xs font-medium text-muted">{{ t.timesheet.faturavel }}</span>
            <UTabs
              v-model="filtroFaturavel"
              :items="[{ value: 'todos', label: t.timesheet.todos }, { value: 'sim', label: t.timesheet.sim }, { value: 'nao', label: t.timesheet.nao }]"
              :content="false"
              variant="pill"
              size="xs"
            />
          </div>
          <div class="overflow-x-auto rounded-lg border border-default">
            <table class="w-full min-w-[46rem] text-sm">
              <thead class="bg-elevated/50 text-xs text-muted">
                <tr>
                  <th class="w-8" />
                  <th class="px-3 py-2 text-left font-medium">{{ t.form.data }}</th>
                  <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.colunas.horario }}</th>
                  <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.colunas.tarefa }}</th>
                  <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.colunas.nota }}</th>
                  <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.colunas.origem }}</th>
                  <th class="px-3 py-2 text-right font-medium">{{ t.timesheet.colunas.duracao }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="!listaDaSemana.length"><td colspan="7" class="px-3 py-8 text-center text-sm text-muted">{{ t.timesheet.vazioTitulo }}</td></tr>
                <tr v-for="l in listaDaSemana" :key="l.id" class="border-t border-default hover:bg-elevated/40">
                  <td class="pl-1">
                    <UDropdownMenu
                      v-if="ts.podeEditar(l)"
                      :items="[[{ label: t.geral.editar, icon: 'i-lucide-pencil', onSelect: () => (editando = l) }, { label: t.geral.excluir, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => ts.excluir(l.id) }]]"
                    >
                      <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.campo.acoesDoLancamento" />
                    </UDropdownMenu>
                  </td>
                  <td class="whitespace-nowrap px-3 py-2 text-toned">{{ formatoDia.format(l.inicio) }}</td>
                  <td class="whitespace-nowrap px-3 py-2 tabular-nums text-muted">{{ formatoHora.format(l.inicio) }}-{{ formatoHora.format(l.fim) }}</td>
                  <td class="max-w-72 truncate px-3 py-2" :class="l.tarefa ? 'text-highlighted' : 'italic text-muted'">{{ ts.nomeDaTarefa(l.tarefa) }}</td>
                  <td class="max-w-56 truncate px-3 py-2 text-muted">
                    <UIcon v-if="l.faturavel" name="i-lucide-circle-dollar-sign" class="mr-1 size-3.5 align-[-2px] text-success" :aria-label="t.form.faturavel" />{{ l.nota }}
                  </td>
                  <td class="whitespace-nowrap px-3 py-2 text-xs text-muted">
                    <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-keyboard'" class="mr-1 size-3.5 align-[-2px]" />{{ l.editado ? t.campo.origem.editado : t.campo.origem[l.origem] }}
                  </td>
                  <td class="px-3 py-2 text-right font-medium tabular-nums text-highlighted">{{ duracao(ts.minutos(l)) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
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
          <div class="flex animate-[entrada_.2s_ease-out] items-center gap-2">
            <UButton icon="i-lucide-arrow-left" :label="t.timesheet.voltarEquipe" color="neutral" variant="ghost" size="sm" @click="pessoaAberta = null" />
            <span class="text-sm font-semibold text-highlighted">{{ t.timesheet.timesheetDe(ts.pessoaPorId(pessoaAberta)?.nome ?? '') }}</span>
          </div>
          <GradeDaSemana :key="`p-${pessoaAberta}-${chaveDoPeriodo}`" :quem="pessoaAberta" :inicio="faixa.inicio" :fim="faixa.fim" :ocultar-fds="ocultarFds" :editavel="ts.podePorOutros.value" @abrir="abrirColuna" />
        </template>
        <div v-else class="animate-[entrada_.25s_ease-out] overflow-x-auto rounded-lg border border-default">
          <table class="w-full min-w-[46rem] text-sm">
            <thead class="bg-elevated/50 text-xs text-muted">
              <tr>
                <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.pessoa }}</th>
                <th v-for="(c, ci) in colunas" :key="c.inicio.getTime()" class="px-2 py-2 text-center font-medium">
                  <span class="block uppercase">{{ rotuloDe(c, ci).cima }}</span><span class="block text-[11px] font-normal tabular-nums">{{ rotuloDe(c, ci).baixo }}</span>
                </th>
                <th class="px-3 py-2 text-right font-medium">{{ t.timesheet.total }}</th>
                <th v-if="ts.faseAte('fase3')" class="px-3 py-2 text-right font-medium">{{ t.timesheet.jornada }}</th>
                <th v-if="ts.faseAte('fase3') && tipo === 'semana'" class="px-3 py-2 text-left font-medium">{{ t.timesheet.semana }}</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(p, i) in equipe"
                :key="p.id"
                class="animate-[entrada_.2s_ease-out_both] cursor-pointer border-t border-default transition-colors hover:bg-elevated/40"
                :style="{ animationDelay: `${i * 30}ms` }"
                tabindex="0"
                @click="pessoaAberta = p.id"
                @keydown.enter="pessoaAberta = p.id"
              >
                <td class="px-3 py-2">
                  <span class="flex items-center gap-2">
                    <UAvatar :text="iniciais(p.nome)" size="2xs" />
                    <span class="max-w-56 truncate text-highlighted">{{ p.nome }}</span>
                    <UTooltip v-if="p.timer" :text="`${t.timesheet.rodandoAgora}: ${ts.nomeDaTarefa(p.timer.tarefa)}`">
                      <span class="size-1.5 animate-[pulso-suave_1.6s_ease-in-out_infinite] rounded-full bg-primary" :aria-label="t.timesheet.rodandoAgora" />
                    </UTooltip>
                  </span>
                </td>
                <td v-for="(m, j) in p.porDia" :key="j" class="px-2 py-2 text-center tabular-nums" :class="m ? 'text-highlighted' : 'text-dimmed'">{{ m ? duracao(m) : '-' }}</td>
                <td class="px-3 py-2 text-right font-semibold tabular-nums" :class="ts.faseAte('fase3') && p.total > p.jornada ? 'text-warning' : 'text-highlighted'">{{ duracao(p.total) }}</td>
                <td v-if="ts.faseAte('fase3')" class="px-3 py-2 text-right tabular-nums text-muted">{{ duracao(p.jornada) }}</td>
                <td v-if="ts.faseAte('fase3') && tipo === 'semana'" class="px-3 py-2"><UBadge :label="t.timesheet.statusSemana[p.status]" :color="corDaSemana[p.status]" variant="subtle" size="sm" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>

      <!-- APROVAÇÕES (fase 3) -->
      <Aprovacoes v-else :segunda="segunda" class="animate-[entrada_.25s_ease-out]" @abrir="abrirPessoa" />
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
