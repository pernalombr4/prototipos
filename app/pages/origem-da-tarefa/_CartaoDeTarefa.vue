<script setup lang="ts">
/**
 * O cartão do quadro de Tarefas Rápidas.
 *
 * Cópia do develop em 03/12/2026: cartão de altura fixa com nome e menu ⋮ no
 * topo, descrição, avatar do responsável, selo da prioridade e, no pé, os selos
 * de criação, de vencimento e de atraso.
 *
 * Proposta: o selo do fluxo, ao lado do selo da prioridade, no lugar onde o
 * cartão já mostra selos. Só nas tarefas criadas por fluxo; a criada à mão
 * continua como hoje.
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import type { Textos } from './textos'
import { preencher } from './textos'
import type { Origem } from './origem'
import { dataHora } from './origem'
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
const corDaPrioridade = { low: 'info', normal: 'neutral', high: 'warning', urgent: 'error' } as const

const descricao = computed(() => (props.tarefa.description ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
const atrasada = computed(() => props.tarefa.status !== 'completed' && !!props.tarefa.due_date && (props.tarefa.due_date as Date) < agora)
const fluxo = computed(() => props.origem?.tipo === 'fluxo' ? props.origem : null)
</script>

<template>
  <div class="group my-1.5 box-border w-full cursor-pointer px-2" :style="`animation: entrada .3s ease-out ${atraso}ms both`">
    <UCard
      variant="subtle"
      class="h-48 overflow-hidden bg-elevated/60 backdrop-blur-xs transition-all duration-200 hover:shadow-md"
      :ui="{
        root: 'flex h-full flex-col divide-y-0',
        header: 'shrink-0 px-2 py-1',
        body: 'flex min-h-0 flex-1 flex-col overflow-hidden px-2 py-1 sm:px-2 sm:py-1',
        footer: 'shrink-0 border-t border-default/60 px-2 py-1 sm:px-2',
      }"
      role="button"
      tabindex="0"
      :aria-label="tarefa.name"
      @click="$emit('abrir')"
      @keydown.enter="$emit('abrir')"
    >
      <template #header>
        <div class="flex items-center gap-1.5">
          <span class="min-w-0 flex-1 truncate text-sm font-semibold">{{ tarefa.name }}</span>
          <UButton icon="i-lucide-ellipsis-vertical" size="xs" variant="ghost" color="neutral" class="opacity-40 group-hover:opacity-100" tabindex="-1" aria-hidden="true" @click.stop />
        </div>
      </template>

      <div class="flex min-h-0 flex-1 flex-col">
        <p class="line-clamp-3 min-h-0 flex-1 text-xs text-muted">
          {{ descricao }}
        </p>
        <div class="flex min-w-0 shrink-0 flex-col gap-1.5 pt-1.5">
          <UAvatar :text="pessoas[tarefa.assigned_to as number]?.iniciais" size="xs" :ui="{ root: 'bg-accented' }" />
          <div class="flex min-w-0 flex-wrap gap-1">
            <UBadge :label="t.prioridade[prioridade]" icon="i-lucide-gauge" :color="corDaPrioridade[prioridade]" variant="soft" size="sm" class="opacity-80" />

            <!-- PROPOSTA: de onde veio, entre os selos do cartão -->
            <UTooltip v-if="!comoEHoje && fluxo" :text="preencher(t.quadro.criadaPeloFluxo, { fluxo: fluxo.fluxoNome })">
              <UBadge
                icon="i-lucide-workflow"
                color="neutral"
                variant="soft"
                size="sm"
                class="min-w-0 max-w-full gap-1"
                :class="fluxo.fluxoApagado ? 'opacity-60' : ''"
              >
                <span class="truncate" aria-hidden="true">{{ fluxo.fluxoNome }}</span>
                <span class="sr-only">{{ preencher(t.quadro.criadaPeloFluxo, { fluxo: fluxo.fluxoNome }) }}</span>
              </UBadge>
            </UTooltip>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="flex min-w-0 flex-wrap items-center justify-between gap-1.5">
          <UBadge color="neutral" variant="subtle" size="xs" class="shrink-0 gap-1 font-normal">
            <UIcon name="i-lucide-calendar" class="size-3.5 shrink-0 opacity-80" />
            <span class="tabular-nums">{{ dataHora(tarefa.created_at as Date, idioma) }}</span>
          </UBadge>
          <div v-if="tarefa.due_date" class="flex min-w-0 flex-wrap items-center gap-1.5">
            <UBadge :color="atrasada ? 'error' : 'neutral'" variant="subtle" size="xs" class="shrink-0 gap-1 font-normal">
              <UIcon name="i-lucide-clock" class="size-3.5 shrink-0 opacity-80" />
              <span class="tabular-nums">{{ dataHora(tarefa.due_date as Date, idioma) }}</span>
            </UBadge>
            <UBadge v-if="atrasada" :label="t.painel.atrasada" color="error" variant="subtle" size="xs" />
          </div>
        </div>
      </template>
    </UCard>
  </div>
</template>
