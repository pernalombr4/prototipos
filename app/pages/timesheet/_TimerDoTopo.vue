<script setup lang="ts">
/**
 * PROPOSTA: o timer global da barra do topo (cópia do ClickUp, 30/11/2026).
 *
 * - Parado: um botão de cronômetro. Clicar abre "Registrar tempo".
 * - Rodando: o chip mostra só o relógio, como no ClickUp, e um ■ que para sem
 *   abrir nada. Rodada 10 (pedido da redatora em 2026-11-30): o nome da tarefa
 *   saiu do chip, que crescia demais. O hover mostra a tarefa e o tempo de hoje
 *   (acréscimo do ENSPACE: no ClickUp, isso é pedido de cliente, sem entrega
 *   confirmada); o clique abre o painel com tudo.
 * - O painel: formulário (com ou sem tarefa), os lançamentos de hoje com ▶
 *   para retomar e a lixeira; na fase 2, o aviso de timer esquecido e o link
 *   para o timesheet; na fase 3, a meta do dia pela jornada.
 *
 * O timer é 1 por pessoa e vive no servidor: o mesmo relógio aparece aqui, no
 * campo da tarefa e no cartão, em qualquer aba ou aparelho.
 */
import { EU, useTimesheet } from './estado'
import { dataDe, duracao, mesmoDia, paraInputData, relogio } from './tempo'
import FormularioDeTempo from './_FormularioDeTempo.vue'

const emit = defineEmits<{ abrirTimesheet: [] }>()

const ts = useTimesheet()
const { t } = ts
const aberto = ts.painelDoTimer

const meu = computed(() => ts.timerDe(EU))
const nomeDoTimer = computed(() => (meu.value ? ts.nomeDaTarefa(meu.value.tarefa) : ''))

/* ---------- hoje ---------- */
const hoje = computed(() => new Date(ts.minutoAgora.value))
const deHoje = computed(() => ts.lancamentos.value
  .filter(l => l.quem === EU && mesmoDia(l.inicio, hoje.value))
  .sort((a, b) => b.inicio.getTime() - a.inicio.getTime()))
const minutosHoje = computed(() => ts.minutosNoDia(EU, hoje.value) + (meu.value ? ts.decorrido(meu.value) / 60000 : 0))
const metaHoje = computed(() => ts.jornadaNoDia(EU, hoje.value))
const formatoHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { hour: '2-digit', minute: '2-digit' }))

/* ---------- fase 2: timer esquecido (rodando há mais de 8 horas) ---------- */
const esquecido = computed(() => ts.faseAte('fase2') && !!meu.value && ts.decorrido(meu.value) > 8 * 3600000)
const ignorado = ref(false)
const ajustando = ref(false)
const fimAjustado = ref('18:00')
watch(esquecido, (v) => { if (!v) { ignorado.value = false; ajustando.value = false } })
function abrirAjuste() {
  if (!meu.value) return
  // Sugestão: o fim do dia em que o timer começou.
  fimAjustado.value = '18:00'
  ajustando.value = true
}
function aplicarAjuste() {
  if (!meu.value) return
  const fim = dataDe(paraInputData(meu.value.inicio), fimAjustado.value)
  const l = ts.pararEm(fim > meu.value.inicio ? fim : new Date(meu.value.inicio.getTime() + 60000))
  if (l) useToast().add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.timerParado(duracao(ts.minutos(l)), ts.nomeDaTarefa(l.tarefa)) })
  ajustando.value = false
}
function descartarTimer() {
  ts.descartar(EU)
  useToast().add({ icon: 'i-lucide-timer-off', title: t.value.timer.descartado })
}

function retomar(id: number) {
  const l = ts.lancamentos.value.find(x => x.id === id)
  if (!l) return
  ts.iniciar(l.tarefa, { nota: l.nota, faturavel: l.faturavel })
}
</script>

<template>
  <UPopover v-model:open="aberto" :content="{ align: 'end', sideOffset: 6, collisionPadding: 8 }" :ui="{ content: 'flex w-[25rem] max-w-[calc(100vw-1rem)] flex-col overflow-hidden' }">
    <!-- Rodando: relógio + ■ (a tarefa fica no hover e no painel) -->
    <!-- Um só gatilho nos 2 estados: o painel continua aberto quando o timer começa ou para -->
    <div class="flex items-center">
      <template v-if="meu">
      <UTooltip :disabled="aberto" :content="{ side: 'bottom', align: 'end' }" :ui="{ content: 'h-auto max-w-72 flex-col items-start gap-0.5 py-1.5' }">
        <UButton
          color="primary"
          variant="soft"
          size="xs"
          class="rounded-r-none"
          :aria-label="`${t.timer.rodandoEm(nomeDoTimer)}: ${relogio(ts.decorrido(meu))}`"
        >
          <span class="size-1.5 shrink-0 animate-[pulso-suave_1.6s_ease-in-out_infinite] rounded-full bg-primary" aria-hidden="true" />
          <span class="font-mono font-semibold tabular-nums">{{ relogio(ts.decorrido(meu)) }}</span>
        </UButton>
        <!-- PROPOSTA (rodada 10): no hover, a tarefa e o tempo de hoje -->
        <template #content>
          <span class="block max-w-full truncate font-medium text-highlighted">{{ nomeDoTimer }}</span>
          <span class="block tabular-nums text-muted">{{ ts.faseAte('fase3') && metaHoje ? t.timer.hojeDe(duracao(minutosHoje), duracao(metaHoje)) : t.timer.hoje(duracao(minutosHoje)) }}</span>
        </template>
      </UTooltip>
      <UTooltip :text="t.timer.parar">
        <UButton
          icon="i-lucide-square"
          color="primary"
          variant="solid"
          size="xs"
          class="rounded-l-none"
          :aria-label="t.timer.parar"
          @click.stop="ts.parar(EU)"
        />
      </UTooltip>
      </template>
      <!-- Parado -->
      <UTooltip v-else :text="t.timer.rotulo">
        <UButton icon="i-lucide-timer" color="neutral" variant="ghost" size="xs" :aria-label="t.timer.rotulo" />
      </UTooltip>
    </div>

    <template #content>
      <div class="flex max-h-[min(var(--reka-popover-content-available-height,80vh),44rem)] flex-col overflow-y-auto">
        <div class="flex items-center gap-2 border-b border-default px-4 py-3">
          <UIcon name="i-lucide-timer" class="size-4 text-primary" />
          <p class="flex-1 text-sm font-semibold text-highlighted">{{ t.timer.rotulo }}</p>
          <span class="text-xs tabular-nums text-muted">
            {{ ts.faseAte('fase3') && metaHoje ? t.timer.hojeDe(duracao(minutosHoje), duracao(metaHoje)) : t.timer.hoje(duracao(minutosHoje)) }}
          </span>
        </div>
        <!-- Fase 3: a meta do dia sai da jornada de trabalho -->
        <UProgress
          v-if="ts.faseAte('fase3') && metaHoje"
          :model-value="Math.min(100, (minutosHoje / metaHoje) * 100)"
          size="2xs"
          :color="minutosHoje > metaHoje ? 'warning' : 'primary'"
          class="px-4 pt-2"
        />

        <div class="flex flex-col gap-3 p-4">
          <!-- Fase 2: timer esquecido -->
          <UAlert
            v-if="esquecido && !ignorado"
            icon="i-lucide-alarm-clock"
            color="warning"
            variant="subtle"
            :title="t.timer.esquecidoTitulo(duracao(ts.decorrido(meu!) / 60000))"
            :description="t.timer.esquecidoDescricao"
            class="animate-[entrada_.25s_ease-out]"
            :ui="{ title: 'text-sm', description: 'text-xs' }"
          >
            <template #actions>
              <div v-if="ajustando" class="flex w-full items-end gap-2">
                <UFormField :label="t.timer.fimEm" size="xs">
                  <UInput v-model="fimAjustado" type="time" size="xs" class="w-24" />
                </UFormField>
                <UButton :label="t.timesheet.aplicar" size="xs" @click="aplicarAjuste" />
                <UButton :label="t.geral.cancelar" color="neutral" variant="ghost" size="xs" @click="ajustando = false" />
              </div>
              <template v-else>
                <UButton :label="t.timer.ajustarFim" icon="i-lucide-clock-arrow-down" color="warning" size="xs" @click="abrirAjuste" />
                <UButton :label="t.timer.manter" color="neutral" variant="outline" size="xs" @click="ignorado = true" />
                <UButton :label="t.timer.descartar" color="neutral" variant="ghost" size="xs" @click="descartarTimer" />
              </template>
            </template>
          </UAlert>

          <UAlert v-if="!ts.podeRegistrarAlgo.value" icon="i-lucide-lock" color="neutral" variant="subtle" :description="t.timer.semPermissao" :ui="{ description: 'text-xs' }" />
          <FormularioDeTempo v-else />
        </div>

        <USeparator />
        <div class="px-4 py-3">
          <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{{ t.timer.lancamentosDeHoje }}</p>
          <p v-if="!deHoje.length" class="py-2 text-sm text-muted">{{ t.timer.nenhumHoje }}</p>
          <ul v-else class="flex flex-col">
            <li
              v-for="(l, i) in deHoje"
              :key="l.id"
              class="group flex animate-[entrada_.2s_ease-out_both] items-center gap-2 rounded-md px-1.5 py-1 transition-colors hover:bg-elevated"
              :style="{ animationDelay: `${i * 30}ms` }"
            >
              <UTooltip :text="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]">
                <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-keyboard'" class="size-3.5 shrink-0 text-muted" />
              </UTooltip>
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm" :class="l.tarefa ? 'text-highlighted' : 'italic text-muted'">{{ ts.nomeDaTarefa(l.tarefa) }}</span>
                <span class="block text-xs tabular-nums text-muted">{{ formatoHora.format(l.inicio) }}-{{ formatoHora.format(l.fim) }}<template v-if="l.nota"> · {{ l.nota }}</template></span>
              </span>
              <UIcon v-if="l.faturavel" name="i-lucide-circle-dollar-sign" class="size-3.5 shrink-0 text-success" :aria-label="t.form.faturavel" />
              <span class="w-14 shrink-0 text-right text-sm font-medium tabular-nums text-highlighted">{{ duracao(ts.minutos(l)) }}</span>
              <UTooltip :text="t.timer.retomar">
                <UButton icon="i-lucide-play" color="neutral" variant="ghost" size="xs" :aria-label="`${t.timer.retomar}: ${ts.nomeDaTarefa(l.tarefa)}`" :disabled="!ts.podeRegistrarNa(ts.tarefaPorId(l.tarefa))" @click="retomar(l.id)" />
              </UTooltip>
              <UTooltip :text="t.geral.excluir">
                <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="xs" :aria-label="`${t.geral.excluir}: ${ts.nomeDaTarefa(l.tarefa)}`" :disabled="!ts.podeEditar(l)" @click="ts.excluir(l.id)" />
              </UTooltip>
            </li>
          </ul>
        </div>

        <!-- Fase 2: a página do timesheet -->
        <div v-if="ts.faseAte('fase2')" class="border-t border-default px-4 py-2.5">
          <UButton
            :label="t.timer.abrirTimesheet"
            icon="i-lucide-calendar-range"
            trailing-icon="i-lucide-arrow-right"
            color="neutral"
            variant="outline"
            size="sm"
            block
            @click="aberto = false; emit('abrirTimesheet')"
          />
        </div>
      </div>
    </template>
  </UPopover>
</template>
