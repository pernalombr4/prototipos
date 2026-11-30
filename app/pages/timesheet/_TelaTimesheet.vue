<script setup lang="ts">
/**
 * PROPOSTA (fase 2 em diante): a página Timesheet, em Tarefas > Timesheet.
 * Cópia das "Planilhas de horas" do ClickUp (30/11/2026):
 * - Meu timesheet: a semana em grade (ou a lista de lançamentos), navegação de
 *   semana, ocultar fins de semana;
 * - Timesheet da equipe: só owner ou cargo com a permissão "Ver o timesheet da
 *   equipe"; abre a grade de cada pessoa;
 * - fase 3: Aprovações, envio da semana e Configurações (jornada e aprovador).
 */
import type { Lancamento, StatusDaSemana } from './mocks'
import { iniciais, pessoas } from './mocks'
import { aprovadorDe, EU, useTimesheet } from './estado'
import { diasDaSemana, duracao, inicioDaSemana, mesmoDia, somarDias } from './tempo'
import Aprovacoes from './_Aprovacoes.vue'
import ConfigTimesheet from './_ConfigTimesheet.vue'
import FormularioDeTempo from './_FormularioDeTempo.vue'
import GradeDaSemana from './_GradeDaSemana.vue'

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

/* ---------- semana ---------- */
const segunda = ref(inicioDaSemana(new Date(ts.agora.value)))
const ehEstaSemana = computed(() => mesmoDia(segunda.value, inicioDaSemana(new Date(ts.agora.value))))
const ocultarFds = ref(true)
const formatoIntervalo = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: 'short' }))
const intervalo = computed(() => `${formatoIntervalo.value.format(segunda.value)} - ${formatoIntervalo.value.format(somarDias(segunda.value, 6))}`)

/* ---------- meu ---------- */
const modo = ref<'grade' | 'lista'>('grade')
const minhaSemana = computed<StatusDaSemana>(() => ts.semanas.value[EU] ?? 'aberta')
const corDaSemana = { aberta: 'neutral', enviada: 'info', alteracoes: 'warning', aprovada: 'success' } as const
const avisoDaSemana = computed(() => ({ aberta: '', enviada: t.value.timesheet.travadaAviso, aprovada: t.value.timesheet.aprovadaAviso, alteracoes: t.value.timesheet.alteracoesAviso }[minhaSemana.value]))
const timerRodando = computed(() => !!ts.timerDe(EU))
function enviarSemana() {
  if (timerRodando.value) return
  ts.semanas.value = { ...ts.semanas.value, [EU]: 'enviada' }
  toast.add({ icon: 'i-lucide-send', color: 'success', title: t.value.toasts.semanaEnviada })
}
function retirarEnvio() {
  ts.semanas.value = { ...ts.semanas.value, [EU]: 'aberta' }
  toast.add({ icon: 'i-lucide-undo-2', title: t.value.toasts.envioRetirado })
}

/* ---------- lista de lançamentos ---------- */
const filtroFaturavel = ref<'todos' | 'sim' | 'nao'>('todos')
const listaDaSemana = computed(() => ts.lancamentos.value
  .filter(l => l.quem === EU && l.inicio >= segunda.value && l.inicio < somarDias(segunda.value, 7))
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
const diasVisiveis = computed(() => diasDaSemana(segunda.value).filter(d => !ocultarFds.value || ![0, 6].includes(d.getDay())))
const equipe = computed(() => pessoas.filter(p => p.tipo !== 'viewer').map((p) => {
  const ls = ts.lancamentos.value.filter(l => l.quem === p.id && l.inicio >= segunda.value && l.inicio < somarDias(segunda.value, 7))
  const porDia = diasVisiveis.value.map(d => ls.filter(l => mesmoDia(l.inicio, d)).reduce((a, l) => a + ts.minutos(l), 0))
  return {
    ...p, porDia,
    total: ls.reduce((a, l) => a + ts.minutos(l), 0),
    jornada: diasDaSemana(segunda.value).reduce((a, d) => a + ts.jornadaNoDia(p.id, d), 0),
    timer: ts.timerDe(p.id),
    status: ts.semanas.value[p.id] ?? 'aberta' as StatusDaSemana,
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
    <div class="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-5">
      <!-- Título e ações -->
      <div class="flex flex-wrap items-center gap-3">
        <UIcon name="i-lucide-timer" class="size-6 text-primary" />
        <h1 class="text-xl font-semibold text-highlighted">{{ t.timesheet.titulo }}</h1>
        <span class="flex-1" />
        <UButton :label="t.timesheet.exportar" icon="i-lucide-file-down" color="neutral" variant="outline" size="sm" @click="exportar" />
        <UButton v-if="ts.faseAte('fase3') && ts.ehOwner.value" :label="t.timesheet.configuracoes" icon="i-lucide-settings" color="neutral" variant="outline" size="sm" @click="configAberta = true" />
      </div>

      <UTabs v-model="aba" :items="abas" :content="false" variant="link" size="sm" class="border-b border-default" />

      <!-- Semana -->
      <div class="flex flex-wrap items-center gap-2">
        <UFieldGroup size="sm">
          <UButton icon="i-lucide-chevron-left" color="neutral" variant="outline" :aria-label="t.timesheet.anterior" @click="segunda = somarDias(segunda, -7)" />
          <UButton :label="t.timesheet.estaSemana" color="neutral" variant="outline" :disabled="ehEstaSemana" @click="segunda = inicioDaSemana(new Date(ts.agora.value))" />
          <UButton icon="i-lucide-chevron-right" color="neutral" variant="outline" :aria-label="t.timesheet.proxima" :disabled="ehEstaSemana" @click="segunda = somarDias(segunda, 7)" />
        </UFieldGroup>
        <span class="text-sm font-medium tabular-nums text-highlighted">{{ intervalo }}</span>
        <USwitch v-model="ocultarFds" :label="t.timesheet.ocultarFds" size="sm" class="ml-2" />
        <span class="flex-1" />
        <template v-if="aba === 'meu'">
          <UFieldGroup size="sm">
            <UButton icon="i-lucide-grid-3x3" :label="t.timesheet.grade" :color="modo === 'grade' ? 'primary' : 'neutral'" :variant="modo === 'grade' ? 'soft' : 'outline'" @click="modo = 'grade'" />
            <UButton icon="i-lucide-list" :label="t.timesheet.lancamentos" :color="modo === 'lista' ? 'primary' : 'neutral'" :variant="modo === 'lista' ? 'soft' : 'outline'" @click="modo = 'lista'" />
          </UFieldGroup>
          <!-- Fase 3: envio da semana -->
          <template v-if="ts.faseAte('fase3') && ehEstaSemana">
            <UBadge :label="t.timesheet.statusSemana[minhaSemana]" :color="corDaSemana[minhaSemana]" variant="subtle" />
            <UButton v-if="minhaSemana === 'enviada'" :label="t.timesheet.retirarEnvio" icon="i-lucide-undo-2" color="neutral" variant="outline" size="sm" @click="retirarEnvio" />
            <UTooltip v-else-if="minhaSemana !== 'aprovada'" :text="t.timesheet.timerRodandoNaoEnvia" :disabled="!timerRodando">
              <UButton
                :label="t.timesheet.enviar"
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
        <UAlert
          v-if="ts.faseAte('fase3') && ehEstaSemana && avisoDaSemana"
          :icon="minhaSemana === 'alteracoes' ? 'i-lucide-message-square-warning' : 'i-lucide-lock'"
          :color="minhaSemana === 'alteracoes' ? 'warning' : 'info'"
          variant="subtle"
          :description="avisoDaSemana"
          class="animate-[entrada_.2s_ease-out]"
        />
        <GradeDaSemana v-if="modo === 'grade'" :key="`g-${segunda.getTime()}`" :quem="EU" :segunda="segunda" :ocultar-fds="ocultarFds" :editavel="ts.podeRegistrarAlgo.value" class="animate-[entrada_.25s_ease-out]" />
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
            <UBadge v-if="ts.faseAte('fase3')" :label="t.timesheet.statusSemana[ts.semanas.value[pessoaAberta] ?? 'aberta']" :color="corDaSemana[ts.semanas.value[pessoaAberta] ?? 'aberta']" variant="subtle" size="sm" />
          </div>
          <GradeDaSemana :key="`p-${pessoaAberta}-${segunda.getTime()}`" :quem="pessoaAberta" :segunda="segunda" :ocultar-fds="ocultarFds" :editavel="ts.podePorOutros.value" />
        </template>
        <div v-else class="animate-[entrada_.25s_ease-out] overflow-x-auto rounded-lg border border-default">
          <table class="w-full min-w-[46rem] text-sm">
            <thead class="bg-elevated/50 text-xs text-muted">
              <tr>
                <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.pessoa }}</th>
                <th v-for="d in diasVisiveis" :key="d.getTime()" class="px-2 py-2 text-center font-medium">
                  <span class="block uppercase">{{ t.dias[(d.getDay() + 6) % 7] }}</span><span class="block text-[11px] font-normal">{{ d.getDate() }}</span>
                </th>
                <th class="px-3 py-2 text-right font-medium">{{ t.timesheet.total }}</th>
                <th v-if="ts.faseAte('fase3')" class="px-3 py-2 text-right font-medium">{{ t.timesheet.jornada }}</th>
                <th v-if="ts.faseAte('fase3')" class="px-3 py-2 text-left font-medium">{{ t.timesheet.semana }}</th>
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
                <td v-if="ts.faseAte('fase3')" class="px-3 py-2"><UBadge :label="t.timesheet.statusSemana[p.status]" :color="corDaSemana[p.status]" variant="subtle" size="sm" /></td>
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
  </div>
</template>
