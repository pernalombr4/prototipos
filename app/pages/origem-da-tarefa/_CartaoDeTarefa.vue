<script setup lang="ts">
/**
 * O cartão do quadro de Tarefas Rápidas.
 *
 * Moldura (nome, descrição, avatar, prioridade, datas) copiada do develop.
 * Proposta: o selo do fluxo no pé do cartão, só nas tarefas criadas por fluxo.
 * A tarefa criada à mão não ganha selo: o cartão continua como hoje.
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import type { Textos } from './textos'
import { preencher } from './textos'
import type { Origem } from './origem'
import { dataCurta } from './origem'
import { hoje as agora, pessoas } from './mocks'

const props = defineProps<{
  t: Textos
  idioma: string
  tarefa: Task
  origem: Origem | null
  comoEHoje: boolean
  /** Atraso da entrada em cascata, em ms. */
  atraso: number
}>()

defineEmits<{ abrir: [] }>()

const prioridade = computed(() => props.tarefa.priority as 'low' | 'normal' | 'high' | 'urgent')
const corDaPrioridade = { low: 'neutral', normal: 'info', high: 'warning', urgent: 'error' } as const

const descricao = computed(() => (props.tarefa.description ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
const atrasada = computed(() => props.tarefa.status !== 'completed' && !!props.tarefa.due_date && (props.tarefa.due_date as Date) < agora)
const fluxo = computed(() => props.origem?.tipo === 'fluxo' ? props.origem : null)
</script>

<template>
  <button
    type="button"
    class="group w-full space-y-2 rounded-lg border border-default bg-default p-3 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-accented hover:shadow-sm focus-visible:outline-2 focus-visible:outline-primary"
    :style="`animation: entrada .3s ease-out ${atraso}ms both`"
    @click="$emit('abrir')"
  >
    <p class="line-clamp-2 text-sm font-medium text-highlighted">
      {{ tarefa.name }}
    </p>
    <p v-if="descricao" class="line-clamp-2 text-xs text-muted">
      {{ descricao }}
    </p>

    <div class="flex items-center gap-1.5">
      <UAvatar :text="pessoas[tarefa.assigned_to as number]?.iniciais" size="2xs" />
      <UBadge :label="t.prioridade[prioridade]" :color="corDaPrioridade[prioridade]" variant="subtle" size="sm" />
      <span v-if="tarefa.due_date" class="ml-auto flex items-center gap-1 text-xs" :class="atrasada ? 'text-error' : 'text-muted'">
        <UIcon name="i-lucide-clock" class="size-3" />
        {{ dataCurta(tarefa.due_date as Date, idioma) }}
      </span>
    </div>

    <!-- PROPOSTA: de onde veio, no próprio cartão -->
    <UTooltip
      v-if="!comoEHoje && fluxo"
      :text="preencher(t.quadro.criadaPeloFluxo, { fluxo: fluxo.fluxoNome })"
    >
      <span
        class="flex min-w-0 items-center gap-1.5 border-t border-default pt-2 text-xs"
        :class="fluxo.fluxoApagado ? 'text-dimmed' : 'text-muted'"
      >
        <UIcon name="i-lucide-workflow" class="size-3.5 shrink-0" />
        <span class="truncate" aria-hidden="true">{{ fluxo.fluxoNome }}</span>
        <span class="sr-only">{{ preencher(t.quadro.criadaPeloFluxo, { fluxo: fluxo.fluxoNome }) }}</span>
      </span>
    </UTooltip>
  </button>
</template>
