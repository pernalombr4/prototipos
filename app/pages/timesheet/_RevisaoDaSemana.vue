<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): a página de revisão da semana, aberta pela linha da
 * aba Aprovações. Cópia da revisão do ClickUp (30/11/2026, vista em tela com
 * uma semana de teste, depois desfeita):
 * - topo: voltar, pessoa, datas, "enviada em", status e as ações;
 * - resumo (registrado contra a jornada, faturável) e a mesma grade da pessoa,
 *   em leitura, com os lançamentos à mostra (horário, nota, faturável);
 * - o nome da tarefa abre a tarefa inteira por cima da revisão;
 * O que o ENSPACE acrescenta:
 * - "Pontos para conferir": dia de trabalho vazio, lançamento sem tarefa,
 *   lançamento editado, horário sobreposto e acima da jornada;
 * - apontar o ajuste na linha (menu da linha), que vai junto do pedido e
 *   aparece na grade de quem vai corrigir;
 * - a fila: "1 de N" com anterior e próxima; aprovar leva à próxima semana,
 *   com Desfazer no aviso.
 * Rodada 8 (o desenho do ClickUp, folgado):
 * - o topo com as datas em destaque, a pessoa e "enviada em", o status e, à
 *   direita, as ações e o X que fecha;
 * - o resumo "Horas de <pessoa>": o total, o tempo registrado contra a jornada
 *   com a barra e o anel de Faturável e Não faturável;
 * - o chip Status faturável e o "Ocultar fins de semana" sobre a grade;
 * - sem o painel Atividade do ClickUp (histórico e comentários): decisão da
 *   redatora em 2026-11-30, essa parte não se copia.
 * Rodada 10, ajuste (pedido da redatora em 2026-11-30): a revisão abre dentro
 * da aba Aprovações, no lugar da lista, com "Voltar para Aprovações" no topo,
 * como a pessoa aberta no Timesheet da equipe; sai a tela cheia e o X. Os
 * "Pontos para conferir" viram "Alertas", 5 regras fixas sobre os lançamentos
 * do envio, sem IA; o "?" ao lado do título mostra o critério de cada uma.
 * Rodada 10: a revisão é do envio, pela chave dele: o intervalo, o tipo (dia,
 * semana, mês, lançamento, intervalo), a etiqueta de complementar e a grade só
 * com o lote. Envio de 1 lançamento e envio complementar não têm jornada.
 */
import { iniciais } from './mocks'
import { aprovadorDe, corDaSemana, iconeDaSemana, iconeDoPonto, useTimesheet } from './estado'
import GradeDaSemana from './_GradeDaSemana.vue'
import PainelDaTarefa from './_PainelDaTarefa.vue'
import PedirAlteracoes from './_PedirAlteracoes.vue'
import { diasEntre, duracao } from './tempo'

const props = defineProps<{ chave: string, fila: string[] }>()
const emit = defineEmits<{ fechar: [], ir: [chave: string] }>()

const ts = useTimesheet()
const { t } = ts
const toast = useToast()

const envio = computed(() => ts.envioPor(props.chave))
const quem = computed(() => envio.value.quem)
const seg = computed(() => envio.value.inicio)
const fim = computed(() => envio.value.fim)
const nome = computed(() => ts.pessoaPorId(quem.value)?.nome ?? '')
const status = computed(() => envio.value.status)
const enviada = computed(() => ts.enviadaEm(props.chave))
const pontos = computed(() => ts.pontosDoEnvio(props.chave))
const historico = computed(() => ts.historicoDa(props.chave))
/* Quem pediu as alterações: o autor do último pedido (o owner também pode pedir), senão o aprovador da regra. */
const aprovador = computed(() => {
  const pedido = [...historico.value].reverse().find(e => e.tipo === 'alteracoes')
  return ts.pessoaPorId(pedido?.quem ?? aprovadorDe(quem.value).aprovador)?.nome ?? ''
})

const formatoQuando = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))
const intervalo = computed(() => ts.rotuloDoEnvio(envio.value))

/* ---------- a fila ---------- */
const posicao = computed(() => props.fila.indexOf(props.chave))
const vizinha = () => props.fila[posicao.value + 1] ?? (posicao.value > 0 ? props.fila[posicao.value - 1] : undefined)
function seguir() {
  const proxima = vizinha()
  if (proxima) emit('ir', proxima)
  else emit('fechar')
}

/* ---------- linhas apontadas (rascunho até o pedido sair) ---------- */
const rascunho = ref<Record<number, string>>({})
watch(() => props.chave, () => (rascunho.value = { ...ts.apontamentosDa(props.chave) }), { immediate: true })
const apontadas = computed(() => (status.value === 'enviada' ? rascunho.value : ts.apontamentosDa(props.chave)))
const nApontadas = computed(() => Object.keys(rascunho.value).length)
const apontando = ref<number | null>(null)
const textoDoApontamento = ref('')
const modalApontar = computed({ get: () => apontando.value !== null, set: (v) => { if (!v) apontando.value = null } })
function apontar(tarefa: number) {
  textoDoApontamento.value = rascunho.value[tarefa] ?? ''
  apontando.value = tarefa
}
function salvarApontamento() {
  if (apontando.value === null || !textoDoApontamento.value.trim()) return
  rascunho.value = { ...rascunho.value, [apontando.value]: textoDoApontamento.value.trim() }
  apontando.value = null
}
function desapontar(tarefa: number) {
  const { [tarefa]: _, ...resto } = rascunho.value
  rascunho.value = resto
}

/* ---------- ações ---------- */
const aprovando = ref(false)
async function aprovar() {
  aprovando.value = true
  await new Promise(r => setTimeout(r, 300))
  const foto = ts.fotoDoEnvio(props.chave)
  const n = nome.value
  ts.definirStatus(props.chave, 'aprovada')
  aprovando.value = false
  toast.add({
    icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.semanaAprovada(n),
    actions: [{ label: t.value.geral.desfazer, color: 'neutral', variant: 'outline', onClick: () => ts.restaurar(foto) }],
  })
  seguir()
}
const pedindo = ref(false)
function pedirAlteracoes(motivo: string) {
  const n = nome.value
  ts.definirStatus(props.chave, 'alteracoes', motivo, rascunho.value)
  toast.add({ icon: 'i-lucide-message-square-warning', color: 'warning', title: t.value.toasts.alteracoesSolicitadas(n) })
  seguir()
}
function reabrir() {
  ts.definirStatus(props.chave, 'aberta')
  toast.add({ icon: 'i-lucide-lock-open', title: t.value.revisao.reaberta(nome.value) })
}


const ocultarFds = ref(true)
/* A revisão abre em tela cheia (rodada 8): a tarefa abre por cima dela, num painel da própria revisão. */
const tarefaAberta = ref<number | null>(null)
provide('abrirTarefa', (id: number) => (tarefaAberta.value = id))

/* ---------- resumo (rodada 8) ---------- */
const daSemana = computed(() => ts.lancamentosDoEnvio(props.chave))
const registrado = computed(() => daSemana.value.reduce((a, l) => a + ts.minutos(l), 0))
const faturavel = computed(() => daSemana.value.filter(l => l.faturavel).reduce((a, l) => a + ts.minutos(l), 0))
const jornada = computed(() => (envio.value.tipo === 'lancamento' || envio.value.complementar ? 0 : diasEntre(seg.value, fim.value).reduce((a, d) => a + ts.jornadaNoDia(quem.value, d), 0)))
/** O anel do ClickUp: a fatia faturável sobre o total (circunferência 100). */
const fatiaFaturavel = computed(() => (registrado.value ? Math.round((faturavel.value / registrado.value) * 100) : 0))
const filtroFaturavel = ref<'todos' | 'sim' | 'nao'>('todos')
const rotuloFaturavel = computed(() => ({ todos: t.value.grade.filtroFaturavel, sim: t.value.grade.faturaveis, nao: t.value.grade.naoFaturaveis }[filtroFaturavel.value]))
const itensFaturavel = computed(() => [(['todos', 'sim', 'nao'] as const).map(v => ({
  label: { todos: t.value.timesheet.todos, sim: t.value.grade.faturaveis, nao: t.value.grade.naoFaturaveis }[v],
  type: 'checkbox' as const, checked: filtroFaturavel.value === v,
  onUpdateChecked: () => (filtroFaturavel.value = v),
}))])
</script>

<template>
  <div class="flex w-full min-w-0 flex-col gap-5">
    <!-- Topo, como na revisão do ClickUp: datas, pessoa, enviada em, status; à direita, as ações -->
    <div class="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-default pb-4">
      <UButton icon="i-lucide-arrow-left" :label="t.revisao.voltar" color="neutral" variant="outline" size="sm" @click="emit('fechar')" />
      <span class="text-xl font-semibold tabular-nums text-highlighted">{{ intervalo }}</span>
      <UBadge :label="t.ritmo.tipo[envio.tipo]" color="neutral" variant="soft" />
      <UTooltip v-if="envio.complementar" :text="t.ritmo.complementarAjuda">
        <UBadge :label="t.ritmo.complementar" icon="i-lucide-git-merge" color="info" variant="subtle" />
      </UTooltip>
      <span class="flex min-w-0 items-center gap-2.5">
        <UAvatar :text="iniciais(nome)" size="md" />
        <span class="min-w-0">
          <span class="block truncate text-sm font-medium text-highlighted">{{ nome }}</span>
          <span class="block text-xs text-muted">{{ enviada ? `${t.revisao.enviadaEm} ${formatoQuando.format(enviada)}` : t.revisao.naoEnviada }}</span>
        </span>
      </span>
      <UBadge
        :key="status"
        :label="t.timesheet.statusSemana[status]"
        :icon="iconeDaSemana[status]"
        :color="corDaSemana[status]"
        variant="subtle"
        class="animate-[entrada_.2s_ease-out]"
      />
      <div class="ml-auto flex shrink-0 items-center gap-2">
      <div v-if="posicao >= 0 && fila.length > 1" class="flex items-center gap-2">
        <span class="text-xs tabular-nums text-muted">{{ t.revisao.posicao(posicao + 1, fila.length) }}</span>
        <UFieldGroup size="sm">
          <UTooltip :text="t.revisao.anterior">
            <UButton icon="i-lucide-chevron-left" color="neutral" variant="outline" :aria-label="t.revisao.anterior" :disabled="posicao === 0" @click="emit('ir', fila[posicao - 1]!)" />
          </UTooltip>
          <UTooltip :text="t.revisao.proxima">
            <UButton icon="i-lucide-chevron-right" color="neutral" variant="outline" :aria-label="t.revisao.proxima" :disabled="posicao === fila.length - 1" @click="emit('ir', fila[posicao + 1]!)" />
          </UTooltip>
        </UFieldGroup>
      </div>
      <template v-if="status === 'enviada'">
        <UButton
          :label="nApontadas ? `${t.aprovacoes.solicitar} (${nApontadas})` : t.aprovacoes.solicitar"
          icon="i-lucide-message-square-warning"
          color="neutral"
          variant="outline"
          size="sm"
          @click="pedindo = true"
        />
        <UButton :label="t.aprovacoes.aprovar" icon="i-lucide-check" color="success" size="sm" :loading="aprovando" @click="aprovar" />
      </template>
      <UButton v-else-if="status === 'aprovada'" :label="t.revisao.reabrir" icon="i-lucide-lock-open" color="neutral" variant="outline" size="sm" @click="reabrir" />
      </div>
    </div>

    <UAlert
      v-if="status === 'alteracoes' && ts.motivoDa(chave)"
      icon="i-lucide-message-square-warning"
      color="warning"
      variant="subtle"
      :title="t.timesheet.statusSemana.alteracoes"
      :description="t.timesheet.motivoDe(aprovador, ts.motivoDa(chave))"
      class="animate-[entrada_.2s_ease-out]"
    />

    <div class="flex flex-col gap-5">
      <div class="flex min-w-0 flex-col gap-5">
        <!-- Resumo do ClickUp: horas da pessoa, registrado contra a jornada e o anel do faturável -->
        <div class="grid gap-x-10 gap-y-5 rounded-lg border border-default px-6 py-5 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
          <div>
            <p class="text-sm text-muted">{{ t.grade.horasDe(nome) }}</p>
            <p class="mt-1 flex flex-wrap items-baseline gap-2">
              <span class="text-3xl font-semibold tabular-nums text-highlighted">{{ duracao(registrado) }}</span>
              <span class="text-sm tabular-nums text-muted">({{ intervalo }})</span>
            </p>
          </div>
          <div class="md:border-l md:border-default md:pl-10">
            <p class="flex items-baseline justify-between gap-3 whitespace-nowrap text-sm">
              <span class="text-muted">{{ t.grade.tempoRegistrado }}</span>
              <span class="tabular-nums"><span class="font-semibold text-highlighted">{{ duracao(registrado) }}</span><span v-if="jornada" class="text-muted"> / {{ duracao(jornada) }}</span></span>
            </p>
            <UProgress
              :model-value="Math.min(registrado, jornada || registrado)"
              :max="jornada || 1"
              :color="jornada && registrado > jornada ? 'warning' : registrado >= jornada ? 'success' : 'primary'"
              size="sm"
              class="mt-2.5"
            />
          </div>
          <div class="flex items-center gap-4 md:border-l md:border-default md:pl-10">
            <svg viewBox="0 0 36 36" class="size-16 -rotate-90" role="img" :aria-label="`${t.grade.faturavel} ${duracao(faturavel)}, ${t.grade.naoFaturavel} ${duracao(registrado - faturavel)}`">
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="currentColor" stroke-width="4" class="text-dimmed opacity-30" />
              <circle
                v-if="fatiaFaturavel"
                cx="18"
                cy="18"
                r="15.915"
                fill="none"
                stroke="currentColor"
                stroke-width="4"
                :stroke-dasharray="`${fatiaFaturavel} ${100 - fatiaFaturavel}`"
                class="text-success transition-[stroke-dasharray] duration-500"
              />
            </svg>
            <ul class="flex flex-col gap-1.5 text-sm">
              <li class="flex items-center gap-2">
                <span class="size-2.5 rounded-full bg-success" />
                <span class="text-muted">{{ t.grade.faturavel }}</span>
                <span class="font-medium tabular-nums text-highlighted">{{ duracao(faturavel) }}</span>
              </li>
              <li class="flex items-center gap-2">
                <span class="size-2.5 rounded-full bg-accented" />
                <span class="text-muted">{{ t.grade.naoFaturavel }}</span>
                <span class="font-medium tabular-nums text-highlighted">{{ duracao(registrado - faturavel) }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- PROPOSTA (rodada 7): o que a revisão aponta sozinha -->
        <div class="rounded-lg border border-default px-5 py-4">
          <div class="flex flex-wrap items-center gap-2">
            <UIcon name="i-lucide-scan-search" class="size-4 text-muted" />
            <span class="text-sm font-semibold text-highlighted">{{ t.revisao.pontos }}</span>
            <UTooltip :ui="{ content: 'h-auto max-w-96 py-2' }">
              <UIcon name="i-lucide-circle-help" class="size-4 cursor-help text-dimmed" :aria-label="t.revisao.regrasDosAlertas" />
              <template #content>
                <div class="flex flex-col">
                  <p class="text-xs font-medium">{{ t.revisao.regrasDosAlertas }}</p>
                  <ul class="mt-1.5 flex flex-col gap-1.5 text-xs">
                    <li v-for="(r, k) in t.revisao.regra" :key="k" class="flex items-start gap-1.5">
                      <UIcon :name="iconeDoPonto[k]" class="mt-px size-3.5 shrink-0" />{{ r }}
                    </li>
                  </ul>
                </div>
              </template>
            </UTooltip>
            <UBadge v-if="pontos.length" :label="String(pontos.length)" color="warning" variant="subtle" size="sm" />
            <span class="flex-1" />
            <UBadge v-if="nApontadas && status === 'enviada'" :label="t.revisao.apontadas(nApontadas)" icon="i-lucide-message-square-warning" color="warning" variant="outline" size="sm" class="animate-[entrada_.2s_ease-out]" />
          </div>
          <ul v-if="pontos.length" class="mt-2.5 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            <li v-for="(p, i) in pontos" :key="p.tipo" class="flex animate-[entrada_.2s_ease-out_both] items-start gap-2" :style="{ animationDelay: `${i * 40}ms` }">
              <UIcon :name="iconeDoPonto[p.tipo]" class="mt-0.5 size-4 shrink-0 text-warning" />
              <span class="text-toned">{{ ts.descreverPonto(p) }}</span>
            </li>
          </ul>
          <p v-else class="mt-1.5 flex items-center gap-1.5 text-sm text-success">
            <UIcon name="i-lucide-circle-check" class="size-4" />{{ t.revisao.semPontos }}
          </p>
        </div>

        <!-- Chips sobre a grade, como no ClickUp -->
        <div class="-mb-2 flex flex-wrap items-center gap-2">
          <UDropdownMenu :items="itensFaturavel" :content="{ align: 'start' }">
            <UButton :label="rotuloFaturavel" icon="i-lucide-dollar-sign" color="neutral" :variant="filtroFaturavel === 'todos' ? 'outline' : 'soft'" size="xs" class="rounded-full px-2.5" />
          </UDropdownMenu>
          <span class="flex-1" />
          <USwitch v-model="ocultarFds" :label="t.timesheet.ocultarFds" size="sm" />
        </div>

        <GradeDaSemana
          :key="`r-${chave}-${status}`"
          :quem="quem"
          :inicio="seg"
          :fim="fim"
          :ocultar-fds="ocultarFds"
          :editavel="false"
          :apontavel="status === 'enviada'"
          :apontadas="apontadas"
          :lote="envio.lote"
          :faturavel="filtroFaturavel"
          expandir-tudo
          @apontar="apontar"
          @desapontar="desapontar"
        />
      </div>

    </div>

    <PainelDaTarefa :tarefa-id="tarefaAberta" @fechar="tarefaAberta = null" />
    <PedirAlteracoes v-model:open="pedindo" :nome="nome" :apontadas="rascunho" :quem="quem" :lancamentos="daSemana" @remover="desapontar" @apontar="(id, txt) => (rascunho = { ...rascunho, [id]: txt })" @confirmar="pedirAlteracoes" />

    <UModal v-model:open="modalApontar" :title="t.revisao.apontarTitulo" :description="apontando !== null ? t.revisao.apontarDescricao(ts.nomeDaTarefa(apontando || null)) : ''" :ui="{ content: 'sm:max-w-md' }">
      <template #body>
        <UTextarea v-model="textoDoApontamento" :placeholder="t.revisao.apontarPlaceholder" :rows="3" autoresize class="w-full" autofocus @keydown.enter.ctrl="salvarApontamento" />
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.geral.cancelar" color="neutral" variant="outline" @click="apontando = null" />
          <UButton :label="t.revisao.salvarApontamento" icon="i-lucide-message-square-warning" color="warning" :disabled="!textoDoApontamento.trim()" @click="salvarApontamento" />
        </div>
      </template>
    </UModal>
  </div>
</template>
