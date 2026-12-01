<script setup lang="ts">
/**
 * PROPOSTA: o campo "Tempo registrado" da tarefa rápida (cópia do campo Track
 * Time do ClickUp, explorado em 30/11/2026). Três estados:
 *   ▶ Iniciar ⌄    nenhum tempo e nenhum timer meu aqui
 *   ▶ 46m          tem tempo; o número abre os lançamentos
 *   ■ 0:00:23      o meu timer está rodando nesta tarefa
 *
 * O ▶ inicia o timer de quem clica (e para o que estiver rodando em outra
 * tarefa, com aviso e Desfazer). O número abre o painel: total da tarefa,
 * formulário e lançamentos em acordeão por pessoa, com a origem de cada um.
 * Sem vínculo com a tarefa (e sem ser owner), o campo mostra os lançamentos e
 * não deixa registrar.
 */
import type { Lancamento, TarefaRapida } from './mocks'
import { iniciais } from './mocks'
import { EU, useTimesheet } from './estado'
import { duracao, relogio } from './tempo'
import FormularioDeTempo from './_FormularioDeTempo.vue'

const props = defineProps<{
  tarefa: TarefaRapida
  /** Célula de tabela: menor e sem rótulo "Iniciar". */
  compacto?: boolean
}>()

const ts = useTimesheet()
const { t } = ts
const aberto = ref(false)

const id = computed(() => props.tarefa.id)
const meu = computed(() => ts.timerDe(EU))
const rodandoAqui = computed(() => meu.value?.tarefa === id.value)
const total = computed(() => ts.totalDaTarefa(id.value))
const pode = computed(() => ts.podeRegistrarNa(props.tarefa))
const concluida = computed(() => props.tarefa.status === 'completed')

function alternar() {
  if (!pode.value) return
  if (rodandoAqui.value) ts.parar(EU)
  else ts.iniciar(id.value, { faturavel: false })
}

/* ---------- lançamentos por pessoa ---------- */
const grupos = computed(() => {
  const mapa = new Map<number, Lancamento[]>()
  for (const l of ts.lancamentosDaTarefa(id.value)) mapa.set(l.quem, [...(mapa.get(l.quem) ?? []), l])
  for (const x of ts.timers.value.filter(y => y.tarefa === id.value)) if (!mapa.has(x.quem)) mapa.set(x.quem, [])
  return [...mapa.entries()]
    .map(([quem, ls]) => ({
      quem,
      nome: ts.pessoaPorId(quem)?.nome ?? '',
      lancamentos: [...ls].sort((a, b) => b.inicio.getTime() - a.inicio.getTime()),
      timer: ts.timers.value.find(x => x.quem === quem && x.tarefa === id.value) ?? null,
    }))
    .map(g => ({ ...g, minutos: g.lancamentos.reduce((a, l) => a + ts.minutos(l), 0) + (g.timer ? ts.decorrido(g.timer) / 60000 : 0) }))
    .sort((a, b) => (a.quem === EU ? -1 : b.quem === EU ? 1 : b.minutos - a.minutos))
})
/* Ajuste (redatora, 01/12/2026): com lançamentos de 2 ou mais pessoas, todos os grupos abrem fechados; com 1 pessoa só, o grupo abre aberto. */
const abertos = ref<number[]>([])
const quantos = computed(() => ts.lancamentosDaTarefa(id.value).length)

const editando = ref<Lancamento | null>(null)
watch(aberto, (v) => {
  if (v) abertos.value = grupos.value.length === 1 ? [grupos.value[0]!.quem] : []
  else editando.value = null
})

function acoes(l: Lancamento) {
  return [[
    { label: t.value.geral.editar, icon: 'i-lucide-pencil', onSelect: () => (editando.value = l) },
    { label: t.value.geral.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => ts.excluir(l.id) },
  ]]
}

const formatoDia = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: 'short' }))
const formatoHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { hour: '2-digit', minute: '2-digit' }))
const tamanho = computed(() => (props.compacto ? 'xs' : 'sm'))
</script>

<template>
  <div :class="compacto ? 'inline-flex' : 'flex w-full'" @click.stop>
    <UPopover v-model:open="aberto" :content="{ align: 'start', sideOffset: 6, collisionPadding: 8 }" :ui="{ content: 'flex w-[26rem] max-w-[calc(100vw-1rem)] flex-col overflow-hidden' }">
      <template #anchor>
        <!-- No formulário da tarefa: campo da largura da coluna, com a mesma altura dos outros -->
        <UFieldGroup v-if="!compacto" size="sm" class="w-full">
          <UTooltip :text="pode ? (rodandoAqui ? t.timer.parar : t.timer.iniciar) : t.campo.semPermissao">
            <UButton
              :icon="rodandoAqui ? 'i-lucide-square' : 'i-lucide-play'"
              :label="rodandoAqui ? t.campo.parar : t.campo.iniciar"
              :color="rodandoAqui ? 'primary' : 'neutral'"
              :variant="rodandoAqui ? 'solid' : 'outline'"
              :aria-label="rodandoAqui ? t.timer.parar : t.timer.iniciar"
              :aria-disabled="pode ? undefined : 'true'"
              class="shrink-0"
              :class="pode ? '' : 'cursor-not-allowed opacity-60'"
              @click="alternar"
            />
          </UTooltip>
          <UButton
            color="neutral"
            variant="outline"
            trailing-icon="i-lucide-chevron-down"
            :aria-label="`${t.campo.abrirLancamentos}: ${duracao(total)}`"
            :aria-expanded="aberto"
            class="min-w-0 flex-1 tabular-nums"
            :ui="{ trailingIcon: 'text-dimmed' }"
            @click="aberto = true"
          >
            <span v-if="rodandoAqui && meu" class="font-mono font-semibold text-primary">{{ relogio(ts.decorrido(meu)) }}</span>
            <span v-else-if="total >= 0.5" class="font-semibold text-highlighted">{{ duracao(total) }}</span>
            <span v-else class="truncate font-normal text-dimmed">{{ t.campo.semTempo }}</span>
            <span class="flex-1" />
            <span v-if="quantos" class="shrink-0 text-xs font-normal text-muted">{{ t.campo.registros(quantos) }}</span>
          </UButton>
        </UFieldGroup>
        <UFieldGroup v-else :size="tamanho">
          <UTooltip :text="pode ? (rodandoAqui ? t.timer.parar : t.timer.iniciar) : t.campo.semPermissao">
            <UButton
              :icon="rodandoAqui ? 'i-lucide-square' : 'i-lucide-play'"
              :label="!compacto && !rodandoAqui && total < 0.5 ? t.campo.iniciar : undefined"
              :color="rodandoAqui ? 'primary' : 'neutral'"
              :variant="rodandoAqui ? 'solid' : 'outline'"
              :aria-label="rodandoAqui ? t.timer.parar : t.timer.iniciar"
              :aria-disabled="pode ? undefined : 'true'"
              :class="pode ? '' : 'cursor-not-allowed opacity-60'"
              @click="alternar"
            />
          </UTooltip>
          <UButton
            :color="rodandoAqui ? 'primary' : 'neutral'"
            :variant="rodandoAqui ? 'soft' : 'outline'"
            :trailing-icon="total < 0.5 && !rodandoAqui ? 'i-lucide-chevron-down' : undefined"
            :aria-label="`${t.campo.abrirLancamentos}: ${duracao(total)}`"
            :aria-expanded="aberto"
            class="tabular-nums"
            @click="aberto = true"
          >
            <span v-if="rodandoAqui && meu" class="font-mono font-semibold">{{ relogio(ts.decorrido(meu)) }}</span>
            <span v-else-if="total >= 0.5" class="font-medium">{{ duracao(total) }}</span>
          </UButton>
        </UFieldGroup>
      </template>

      <template #content>
        <div class="flex max-h-[min(var(--reka-popover-content-available-height,80vh),46rem)] flex-col overflow-y-auto">
          <div class="flex items-center gap-2 border-b border-default px-4 py-3">
            <UIcon name="i-lucide-timer" class="size-4 text-primary" />
            <p class="flex-1 text-sm font-semibold text-highlighted">{{ t.campo.rotulo }}</p>
            <span class="text-xs text-muted">{{ t.campo.totalDaTarefa }}</span>
            <span class="text-sm font-semibold tabular-nums text-highlighted">{{ duracao(total) }}</span>
          </div>

          <div class="flex flex-col gap-3 p-4">
            <UAlert
              v-if="concluida && pode"
              icon="i-lucide-circle-check"
              color="success"
              variant="subtle"
              :description="t.campo.concluidaAberta"
              :ui="{ description: 'text-xs' }"
            />
            <template v-if="pode">
              <FormularioDeTempo
                v-if="editando"
                :key="`e${editando.id}`"
                :tarefa="id"
                :lancamento="editando"
                class="animate-[entrada_.2s_ease-out]"
                @salvo="editando = null"
                @cancelar="editando = null"
              />
              <FormularioDeTempo v-else :key="`n${id}`" :tarefa="id" />
            </template>
            <UAlert v-else icon="i-lucide-lock" color="neutral" variant="subtle" :description="ts.podeRegistrarAlgo.value ? t.campo.semPermissao : t.timer.semPermissao" :ui="{ description: 'text-xs' }" />
          </div>

          <USeparator />
          <div class="px-4 py-3">
            <p class="mb-2 flex items-center text-xs font-semibold uppercase tracking-wide text-muted">
              {{ t.campo.lancamentos }}
              <span class="ml-auto font-normal normal-case tracking-normal">{{ t.campo.registros(quantos) }}</span>
            </p>
            <p v-if="!grupos.length" class="py-2 text-sm text-muted">{{ t.campo.nenhum }}</p>

            <UCollapsible
              v-for="g in grupos"
              :key="g.quem"
              :open="abertos.includes(g.quem)"
              class="border-b border-default last:border-b-0"
              @update:open="(v: boolean) => (abertos = v ? [...abertos, g.quem] : abertos.filter(x => x !== g.quem))"
            >
              <button type="button" class="flex w-full items-center gap-2 py-2 text-left">
                <UAvatar :text="iniciais(g.nome)" size="2xs" />
                <span class="min-w-0 flex-1 truncate text-sm font-medium text-highlighted">{{ g.nome }}</span>
                <span v-if="g.timer" class="size-1.5 animate-[pulso-suave_1.6s_ease-in-out_infinite] rounded-full bg-primary" :aria-label="t.timesheet.rodandoAgora" />
                <span class="text-sm font-semibold tabular-nums text-highlighted">{{ duracao(g.minutos) }}</span>
                <UIcon :name="abertos.includes(g.quem) ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="size-4 text-muted" />
              </button>
              <template #content>
                <ul class="flex flex-col pb-2">
                  <li v-if="g.timer" class="flex items-center gap-2 rounded-md bg-primary/5 px-1.5 py-1">
                    <UIcon name="i-lucide-timer" class="size-3.5 shrink-0 text-primary" />
                    <span class="flex-1 text-xs font-medium text-primary">{{ t.timesheet.rodandoAgora }}</span>
                    <span class="font-mono text-xs font-semibold tabular-nums text-primary">{{ relogio(ts.decorrido(g.timer)) }}</span>
                    <span class="w-6" />
                  </li>
                  <li
                    v-for="l in g.lancamentos"
                    :key="l.id"
                    class="flex items-center gap-2 rounded-md px-1.5 py-1 transition-colors hover:bg-elevated"
                    :class="editando?.id === l.id ? 'bg-primary/5 ring-1 ring-primary/30' : ''"
                  >
                    <UTooltip :text="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]">
                      <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-keyboard'" class="size-3.5 shrink-0 text-muted" :aria-label="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]" />
                    </UTooltip>
                    <span class="min-w-0 flex-1">
                      <span class="block text-xs tabular-nums text-toned">{{ formatoDia.format(l.inicio) }} · {{ formatoHora.format(l.inicio) }}-{{ formatoHora.format(l.fim) }}</span>
                      <span v-if="l.nota" class="block truncate text-xs text-muted">{{ l.nota }}</span>
                    </span>
                    <UIcon v-if="l.faturavel" name="i-lucide-circle-dollar-sign" class="size-3.5 shrink-0 text-success" :aria-label="t.form.faturavel" />
                    <span class="w-14 shrink-0 text-right text-sm tabular-nums text-highlighted">{{ duracao(ts.minutos(l)) }}</span>
                    <UDropdownMenu v-if="ts.podeEditar(l)" :items="acoes(l)" :content="{ align: 'end' }">
                      <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.campo.acoesDoLancamento" />
                    </UDropdownMenu>
                    <span v-else class="w-6" />
                  </li>
                </ul>
              </template>
            </UCollapsible>
          </div>
        </div>
      </template>
    </UPopover>
  </div>
</template>
