<script setup lang="ts">
/**
 * A visualização em tabela das Tarefas Rápidas, com o `EnTable` do SDK.
 *
 * PROPOSTA (épico 1): a coluna "Pontos", com ordenação e o selo com a
 * explicação. Hoje o campo Pontos nem aparece na lista de campos da
 * visualização. As outras colunas são as que a visualização oferece hoje.
 */
import type { EnTableColumn, EnTableSort } from '@be-enlighten/enspace-sdk-ui/base'
import type { Idioma } from '~/composables/useIdioma'
import type { TarefaRapida } from './mocksPontos'
import type { Textos } from './textosPontos'
import { HOJE, membros } from './mocksPontos'
import { formatarData } from './rotulos'
import SeloDePontos from './_SeloDePontos.vue'

const props = defineProps<{ t: Textos, idioma: Idioma, tarefas: TarefaRapida[], comRegras: boolean, semPontos?: boolean }>()
const emit = defineEmits<{ abrir: [tarefa: TarefaRapida] }>()

const ordem = ref<EnTableSort | null>(props.semPontos ? { key: 'created_at', direction: 'desc' } : { key: 'points', direction: 'desc' })

const colunas = computed<EnTableColumn[]>(() => [
  { key: 'name', label: props.t.camposDaTarefa.nome, sortable: true },
  { key: 'status', label: props.t.camposDaTarefa.status, sortable: true },
  { key: 'assigned_to', label: props.t.camposDaTarefa.responsavel },
  { key: 'priority', label: props.t.camposDaTarefa.prioridade, sortable: true },
  ...(props.semPontos ? [] : [{ key: 'points', label: props.t.camposDaTarefa.pontos, sortable: true, align: 'right' as const }]),
  { key: 'due_date', label: props.t.camposDaTarefa.vencimento, sortable: true },
  { key: 'created_at', label: props.t.criadoEm, sortable: true },
])

const pesoDaPrioridade = { low: 0, normal: 1, high: 2, urgent: 3 }
const linhas = computed(() => {
  const o = ordem.value
  if (!o) return props.tarefas
  const k = o.key as keyof TarefaRapida
  return [...props.tarefas].sort((a, b) => {
    const va = k === 'priority' ? pesoDaPrioridade[a.priority] : a[k]
    const vb = k === 'priority' ? pesoDaPrioridade[b.priority] : b[k]
    if (va === vb) return 0
    if (va === null || va === undefined) return 1
    if (vb === null || vb === undefined) return -1
    const r = typeof va === 'number' && typeof vb === 'number' ? va - vb : String(va).localeCompare(String(vb))
    return o.direction === 'asc' ? r : -r
  })
})

const corDaPrioridade = { low: 'info', normal: 'neutral', high: 'warning', urgent: 'error' } as const
const corDaSituacao = { pending: 'info', working: 'warning', blocked: 'error', completed: 'success' } as const
const membro = (id: number | null) => membros.find(m => m.id === id)
</script>

<template>
  <EnTable
    :columns="colunas"
    :rows="linhas"
    :sort="ordem"
    :locale="idioma"
    @sort-change="(s: EnTableSort | null) => ordem = s"
    @row-click="(r: unknown) => emit('abrir', r as TarefaRapida)"
  >
    <template #cell-name="{ row }">
      <span class="font-medium text-highlighted">{{ (row as TarefaRapida).name }}</span>
    </template>
    <template #cell-status="{ row }">
      <UBadge :label="t.situacoes[(row as TarefaRapida).status]" :color="corDaSituacao[(row as TarefaRapida).status]" variant="subtle" size="sm" />
    </template>
    <template #cell-assigned_to="{ row }">
      <span v-if="membro((row as TarefaRapida).assigned_to)" class="flex items-center gap-1.5">
        <UAvatar :text="membro((row as TarefaRapida).assigned_to)!.iniciais" size="2xs" />
        {{ membro((row as TarefaRapida).assigned_to)!.nome }}
      </span>
      <span v-else class="text-dimmed">-</span>
    </template>
    <template #cell-priority="{ row }">
      <UBadge :label="t.prioridades[(row as TarefaRapida).priority]" :color="corDaPrioridade[(row as TarefaRapida).priority]" variant="soft" size="sm" icon="i-lucide-gauge" />
    </template>
    <template #cell-points="{ row }">
      <SeloDePontos :t="t" :tarefa="row as TarefaRapida" :com-regras="comRegras" />
    </template>
    <template #cell-due_date="{ row }">
      <span :class="(row as TarefaRapida).status !== 'completed' && (row as TarefaRapida).due_date && (row as TarefaRapida).due_date! < HOJE ? 'text-error' : ''">
        {{ formatarData((row as TarefaRapida).due_date, idioma) || '-' }}
      </span>
    </template>
    <template #cell-created_at="{ row }">
      {{ formatarData((row as TarefaRapida).created_at, idioma, true) }}
    </template>
  </EnTable>
</template>
