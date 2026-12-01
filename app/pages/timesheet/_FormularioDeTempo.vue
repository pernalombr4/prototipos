<script setup lang="ts">
/**
 * PROPOSTA: o formulário "Registrar tempo", o mesmo no timer do topo e no campo
 * da tarefa (cópia do "Track time" do ClickUp, explorado em 30/11/2026).
 *
 * Ordem do ClickUp: pessoa, duração ou ▶, tarefa (só no topo), quando, nota,
 * faturável, Salvar. Os acréscimos do ENSPACE:
 * - a leitura da duração aparece embaixo do campo antes de salvar ("Será
 *   registrado como 1h 30m"), e acima de 24h o campo avisa;
 * - o timer é sempre de quem clica: por outra pessoa, só lançamento digitado;
 * - fase 2: aviso de sobreposição com outro lançamento (não bloqueia);
 * - rodada 9: o campo Tarefa tem o rodapé "+ Nova tarefa" do campo de
 *   relacionamento do produto. Ele abre o formulário de criação com o que foi
 *   buscado como nome, e a tarefa criada já fica escolhida.
 */
import type { Lancamento } from './mocks'
import { pessoas } from './mocks'
import { EU, useTimesheet } from './estado'
import { formFieldInjectionKey, inputIdInjectionKey } from '@nuxt/ui/composables/useFormField'
import NovaTarefa from './_NovaTarefa.vue'
import { dataDe, duracao, lerDuracao, minutosEntre, paraInputData, paraInputHora, relogio } from './tempo'

const props = defineProps<{
  /** No campo da tarefa, a tarefa vem fixa. `undefined` = timer do topo, com o seletor de tarefa. */
  tarefa?: number | null
  /** Edição de um lançamento existente. */
  lancamento?: Lancamento | null
  /** Célula da grade: o dia e a pessoa da célula. */
  dataInicial?: Date
  quemInicial?: number
}>()
const emit = defineEmits<{ salvo: [], cancelar: [], iniciado: [] }>()

const ts = useTimesheet()
// O formulário abre dentro do campo "Tempo registrado" do painel da tarefa. Sem isto, cada
// controle daqui herda o id do campo e o rótulo "Tempo registrado Novo" vira o nome deles.
provide(formFieldInjectionKey, undefined)
provide(inputIdInjectionKey, undefined)
const { t } = ts
const noTopo = computed(() => props.tarefa === undefined)

/* ---------- campos ---------- */
const SEM = 0 // "Sem tarefa" no seletor
const quem = ref(props.lancamento?.quem ?? props.quemInicial ?? EU)
const texto = ref(props.lancamento ? duracao(ts.minutos(props.lancamento)) : '')
const tarefaSel = ref<number>(props.lancamento ? (props.lancamento.tarefa ?? SEM) : (props.tarefa ?? SEM))
const data = ref(paraInputData(props.lancamento?.inicio ?? props.dataInicial ?? new Date(ts.agora.value)))
const nota = ref(props.lancamento?.nota ?? '')
const faturavel = ref(props.lancamento?.faturavel ?? false)

/* Horário: enquanto ninguém mexe, ele sai da duração (termina agora). Mexeu, a duração sai dele. */
const horarioTocado = ref(!!props.lancamento)
const inicioManual = ref(props.lancamento ? paraInputHora(props.lancamento.inicio) : '')
const fimManual = ref(props.lancamento ? paraInputHora(props.lancamento.fim) : '')

const minDigitados = computed(() => lerDuracao(texto.value))
const ehHoje = computed(() => data.value === paraInputData(new Date(ts.agora.value)))

const fimCalc = computed(() => {
  if (horarioTocado.value) return dataDe(data.value, fimManual.value || '18:00')
  return ehHoje.value ? new Date(ts.minutoAgora.value) : dataDe(data.value, '18:00')
})
const inicioCalc = computed(() => {
  if (horarioTocado.value) return dataDe(data.value, inicioManual.value || '09:00')
  return new Date(fimCalc.value.getTime() - (minDigitados.value ?? 0) * 60000)
})

const inicioTxt = computed({
  get: () => (horarioTocado.value ? inicioManual.value : minDigitados.value ? paraInputHora(inicioCalc.value) : ''),
  set: (v: string) => { tocar(); inicioManual.value = v; sincronizarTexto() },
})
const fimTxt = computed({
  get: () => (horarioTocado.value ? fimManual.value : minDigitados.value ? paraInputHora(fimCalc.value) : ''),
  set: (v: string) => { tocar(); fimManual.value = v; sincronizarTexto() },
})
function tocar() {
  if (horarioTocado.value) return
  inicioManual.value = minDigitados.value ? paraInputHora(inicioCalc.value) : '09:00'
  fimManual.value = minDigitados.value ? paraInputHora(fimCalc.value) : '10:00'
  horarioTocado.value = true
}
function sincronizarTexto() {
  const m = minutosEntre(inicioCalc.value, fimCalc.value)
  if (m > 0) texto.value = duracao(m)
}
/* Digitou a duração depois de mexer no horário: mantém o início e empurra o fim. */
function aoDigitar() {
  if (!horarioTocado.value || !minDigitados.value) return
  fimManual.value = paraInputHora(new Date(inicioCalc.value.getTime() + minDigitados.value * 60000))
}

/* ---------- leitura e validação ---------- */
const minutosFinais = computed(() => minutosEntre(inicioCalc.value, fimCalc.value))
const erro = computed(() => {
  if (!texto.value.trim() && !horarioTocado.value) return ''
  if (minDigitados.value === null && !horarioTocado.value) return t.value.form.naoEntendi
  if (minutosFinais.value <= 0) return t.value.form.fimAntesDoInicio
  return ''
})
const previa = computed(() => (minutosFinais.value > 0 && !erro.value ? t.value.form.leitura(duracao(minutosFinais.value)) : ''))
const acima24 = computed(() => minutosFinais.value > 24 * 60 && !erro.value)
const sobrepostos = computed(() => {
  if (!ts.faseAte('fase2') || erro.value || minutosFinais.value <= 0) return []
  return ts.sobreposicoes(quem.value, inicioCalc.value, fimCalc.value, props.lancamento?.id)
})
const podeSalvar = computed(() => minutosFinais.value > 0 && !erro.value && (texto.value.trim() !== '' || horarioTocado.value))

/* ---------- seletores ---------- */
const opcoesDePessoa = computed(() => pessoas.filter(p => p.tipo !== 'viewer').map(p => ({
  value: p.id, label: p.id === EU ? `${p.nome} (${t.value.form.voce})` : p.nome, avatar: { text: p.nome.split(' ').map(x => x[0]).slice(0, 2).join('') },
})))
const opcoesDeTarefa = computed(() => [
  { value: SEM, label: t.value.geral.semTarefa, icon: 'i-lucide-circle-dashed' },
  ...ts.tarefas.value
    .filter(x => ts.ehOwner.value || ts.participa(x, quem.value))
    .map(x => ({ value: x.id, label: x.name, icon: x.status === 'completed' ? 'i-lucide-circle-check' : 'i-lucide-clipboard-check' })),
])

/* Rodada 9: "+ Nova tarefa" no rodapé do seletor, como no campo de relacionamento */
const seletorDeTarefa = ref(false)
const buscaTarefa = ref('')
const criandoTarefa = ref(false)
function abrirCriacaoDeTarefa() {
  seletorDeTarefa.value = false
  criandoTarefa.value = true
}
function tarefaCriada(id: number) {
  tarefaSel.value = id
  buscaTarefa.value = ''
}

/* ---------- timer ---------- */
const tarefaDoTimer = computed(() => (tarefaSel.value === SEM ? null : tarefaSel.value))
const meuTimer = computed(() => ts.timerDe(quem.value))
/** No campo, ■ só quando o timer dessa pessoa roda nesta tarefa; no topo, quando roda em qualquer lugar. */
const rodandoAqui = computed(() => !props.lancamento && !!meuTimer.value && (noTopo.value || meuTimer.value.tarefa === props.tarefa))
/** Célula de outro dia: o timer conta a partir de agora, então não aparece. */
const foraDeHoje = computed(() => !!props.dataInicial && paraInputData(props.dataInicial) !== paraInputData(new Date(ts.agora.value)))
const timerPermitido = computed(() => quem.value === EU && !props.lancamento && ts.podeRegistrarNa(ts.tarefaPorId(tarefaDoTimer.value)))

function alternarTimer() {
  if (rodandoAqui.value) { ts.parar(quem.value); return }
  ts.iniciar(tarefaDoTimer.value, { quem: quem.value, nota: nota.value, faturavel: faturavel.value })
  nota.value = ''
  emit('iniciado')
}

/* ---------- salvar ---------- */
const salvando = ref(false)
async function salvar() {
  if (!podeSalvar.value) return
  salvando.value = true
  await new Promise(r => setTimeout(r, 350))
  const dados = { quem: quem.value, tarefa: tarefaDoTimer.value, inicio: inicioCalc.value, fim: fimCalc.value, nota: nota.value.trim(), faturavel: faturavel.value }
  if (props.lancamento) {
    ts.atualizar(props.lancamento.id, dados)
    useToast().add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.salvo })
  }
  else {
    ts.registrar(dados)
    texto.value = ''
    nota.value = ''
    horarioTocado.value = false
    data.value = paraInputData(new Date(ts.agora.value))
  }
  salvando.value = false
  emit('salvo')
}

const formatoHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { hour: '2-digit', minute: '2-digit' }))
const idCampo = useId()
</script>

<template>
  <form class="flex flex-col gap-2.5" @submit.prevent="salvar">
    <p v-if="lancamento" class="text-xs font-semibold uppercase tracking-wide text-muted">
      {{ t.form.editando }}
    </p>

    <!-- Pessoa: só para quem pode lançar por outra pessoa -->
    <UFormField v-if="ts.podePorOutros.value" :label="t.form.pessoa" size="sm">
      <USelectMenu v-model="quem" :items="opcoesDePessoa" value-key="value" size="sm" class="w-full" :search-input="false" />
    </UFormField>

    <!-- Duração ou ▶ -->
    <div class="flex flex-col gap-2">
      <div v-if="rodandoAqui && meuTimer" class="flex animate-[entrada_.2s_ease-out] items-center gap-2 rounded-md border border-primary/40 bg-primary/5 px-2.5 py-1.5">
        <span class="size-2 shrink-0 animate-[pulso-suave_1.6s_ease-in-out_infinite] rounded-full bg-primary" aria-hidden="true" />
        <span class="font-mono text-sm font-semibold tabular-nums text-primary">{{ relogio(ts.decorrido(meuTimer)) }}</span>
        <span class="min-w-0 flex-1 truncate text-xs text-muted">{{ ts.nomeDaTarefa(meuTimer.tarefa) }}</span>
        <UButton icon="i-lucide-square" color="primary" size="xs" :label="t.form.pararTimer" @click="alternarTimer" />
      </div>
      <UFieldGroup size="sm" class="w-full">
        <UInput
          :id="idCampo"
          v-model="texto"
          :placeholder="t.form.duracaoPlaceholder"
          :color="erro ? 'error' : 'primary'"
          :highlight="!!erro"
          class="flex-1"
          autocomplete="off"
          :aria-describedby="`${idCampo}-leitura`"
          @update:model-value="aoDigitar"
        />
        <UTooltip v-if="!lancamento && !rodandoAqui && !foraDeHoje" :text="t.form.iniciarTimer" :disabled="!timerPermitido">
          <UButton
            icon="i-lucide-play"
            color="primary"
            variant="soft"
            :aria-label="t.form.iniciarTimer"
            :disabled="!timerPermitido || !!texto.trim()"
            @click="alternarTimer"
          />
        </UTooltip>
      </UFieldGroup>
      <p :id="`${idCampo}-leitura`" class="mt-1 min-h-4 text-xs" aria-live="polite">
        <span v-if="erro" class="text-error">{{ erro }}</span>
        <span v-else-if="acima24" class="flex items-center gap-1 text-warning"><UIcon name="i-lucide-triangle-alert" class="size-3.5" />{{ t.form.mais24 }}</span>
        <span v-else-if="previa" class="text-muted">{{ previa }}</span>
      </p>
    </div>

    <!-- Tarefa: só no timer do topo -->
    <UFormField v-if="noTopo || lancamento" :label="t.form.tarefa" size="sm">
      <USelectMenu
        v-model="tarefaSel"
        v-model:open="seletorDeTarefa"
        v-model:search-term="buscaTarefa"
        :items="opcoesDeTarefa"
        value-key="value"
        size="sm"
        class="w-full"
        :search-input="{ placeholder: t.form.buscarTarefa }"
        :disabled="tarefa !== undefined && !lancamento"
      >
        <!-- PROPOSTA (rodada 9): o mesmo rodapé do campo de relacionamento do produto -->
        <template #content-bottom>
          <div class="flex border-t border-default p-1.5">
            <UButton icon="i-lucide-plus" :label="t.timesheet.novaTarefa" color="success" size="xs" @click="abrirCriacaoDeTarefa" />
          </div>
        </template>
      </USelectMenu>
    </UFormField>
    <NovaTarefa v-model:open="criandoTarefa" :nome-inicial="buscaTarefa" :quem="quem" @criada="tarefaCriada" />

    <!-- Quando -->
    <div class="grid grid-cols-[1fr_auto_auto] items-end gap-1.5">
      <UFormField :label="t.form.data" size="sm">
        <UInput v-model="data" type="date" size="sm" class="w-full" @update:model-value="horarioTocado && sincronizarTexto()" />
      </UFormField>
      <UFormField :label="t.form.inicio" size="sm">
        <UInput v-model="inicioTxt" type="time" size="sm" class="w-24" />
      </UFormField>
      <UFormField :label="t.form.fim" size="sm">
        <UInput v-model="fimTxt" type="time" size="sm" class="w-24" />
      </UFormField>
    </div>

    <!-- Fase 2: sobreposição avisa, não bloqueia -->
    <UAlert
      v-if="sobrepostos.length"
      icon="i-lucide-calendar-range"
      color="warning"
      variant="subtle"
      size="sm"
      :description="t.form.sobreposicao(sobrepostos.map(l => `${formatoHora.format(l.inicio)}-${formatoHora.format(l.fim)}`).join(', '))"
      :ui="{ description: 'text-xs' }"
      class="animate-[entrada_.2s_ease-out]"
    />

    <UTextarea v-model="nota" :placeholder="t.form.notaPlaceholder" :rows="2" autoresize size="sm" :aria-label="t.form.nota" />

    <div class="flex items-center gap-2">
      <USwitch v-model="faturavel" :label="t.form.faturavel" size="sm" />
      <span class="flex-1" />
      <UButton v-if="lancamento" :label="t.geral.cancelar" color="neutral" variant="ghost" size="sm" @click="emit('cancelar')" />
      <UButton type="submit" :label="lancamento ? t.form.salvarAlteracoes : t.geral.salvar" size="sm" :disabled="!podeSalvar" :loading="salvando" />
    </div>
  </form>
</template>
