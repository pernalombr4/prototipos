<script setup lang="ts">
/**
 * A visualização em tabela das Tarefas Rápidas, com o `EnTable` do SDK e a seleção de linhas.
 *
 * CÓPIA: a tabela com seleção que o produto já tem (a barra mostra "N registros selecionados" e
 * "Excluir selecionados"). A seleção mora na tela, para a barra de cima ler.
 */
import type { EnTableColumn, EnTableSort } from '@be-enlighten/enspace-sdk-ui/base'
import type { Idioma } from '~/composables/useIdioma'
import type { Tarefa } from './mocks'
import type { Textos } from './textos'
import { atrasada, corDaPrioridade, corDaSituacao, formatarData, pessoa } from './apoio'

const props = defineProps<{ t: Textos, idioma: Idioma, tarefas: Tarefa[], realce: Set<number> }>()
const selecionadas = defineModel<Tarefa[]>('selecionadas', { required: true })

const ordem = ref<EnTableSort | null>({ key: 'created_at', direction: 'desc' })

const colunas = computed<EnTableColumn[]>(() => [
  { key: 'name', label: props.t.tarefas.campos.nome, sortable: true },
  { key: 'status', label: props.t.tarefas.campos.status, sortable: true },
  { key: 'assigned_to', label: props.t.tarefas.campos.responsavel, sortable: true },
  { key: 'priority', label: props.t.tarefas.campos.prioridade, sortable: true },
  { key: 'due_date', label: props.t.tarefas.campos.vencimento, sortable: true },
  { key: 'created_at', label: props.t.tarefas.campos.criadoEm, sortable: true },
])

const peso = { low: 0, normal: 1, high: 2, urgent: 3 }
const linhas = computed(() => {
  const o = ordem.value
  if (!o) return props.tarefas
  const valor = (x: Tarefa) => {
    if (o.key === 'priority') return peso[x.priority]
    if (o.key === 'assigned_to') return pessoa(x.assigned_to)?.nome ?? null
    const v = x[o.key as keyof Tarefa]
    return v instanceof Date ? v.getTime() : v
  }
  return [...props.tarefas].sort((a, b) => {
    const va = valor(a)
    const vb = valor(b)
    if (va === vb) return 0
    if (va === null || va === undefined) return 1
    if (vb === null || vb === undefined) return -1
    const r = typeof va === 'number' && typeof vb === 'number' ? va - vb : String(va).localeCompare(String(vb))
    return o.direction === 'asc' ? r : -r
  })
})
const linha = (r: unknown) => r as Tarefa
</script>

<template>
  <EnTable
    v-model:selected="selecionadas"
    :columns="colunas"
    :rows="linhas"
    :sort="ordem"
    :locale="idioma"
    selectable
    @sort-change="(s: EnTableSort | null) => ordem = s"
  >
    <template #cell-name="{ row }">
      <span class="block max-w-[26rem] truncate font-medium text-highlighted" :title="linha(row).name">{{ linha(row).name }}</span>
    </template>
    <template #cell-status="{ row }">
      <UBadge :label="t.tarefas.situacoes[linha(row).status]" :color="corDaSituacao[linha(row).status]" variant="subtle" size="sm" />
    </template>
    <template #cell-assigned_to="{ row }">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 -translate-x-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <span
          v-if="pessoa(linha(row).assigned_to)"
          :key="linha(row).assigned_to ?? 0"
          class="flex items-center gap-1.5 rounded-md px-1 transition-colors duration-700"
          :class="realce.has(linha(row).id) ? 'bg-primary/10 text-highlighted' : ''"
        >
          <UAvatar :text="pessoa(linha(row).assigned_to)!.iniciais" size="2xs" />
          <span class="max-w-40 truncate">{{ pessoa(linha(row).assigned_to)!.nome }}</span>
        </span>
        <span v-else key="0" class="text-dimmed">{{ t.tarefas.semResponsavel }}</span>
      </Transition>
    </template>
    <template #cell-priority="{ row }">
      <UBadge :label="t.tarefas.prioridades[linha(row).priority]" :color="corDaPrioridade[linha(row).priority]" variant="soft" size="sm" icon="i-lucide-gauge" />
    </template>
    <template #cell-due_date="{ row }">
      <span :class="atrasada(linha(row)) ? 'text-error' : ''">{{ formatarData(linha(row).due_date, idioma) || '-' }}</span>
    </template>
    <template #cell-created_at="{ row }">
      {{ formatarData(linha(row).created_at, idioma, true) }}
    </template>
  </EnTable>
</template>
