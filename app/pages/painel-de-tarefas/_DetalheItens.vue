<script setup lang="ts">
/**
 * O "Ver todos" de Tarefas por item: a tabela com cada item que tem tarefa no
 * recorte, no desenho do detalhe de Tarefas por responsável. Abre na lateral,
 * com busca pelo título ou pela referência, porque o workspace tem centenas
 * de itens (regra 34).
 *
 * A coluna Ações vem primeiro, com o menu ⋮ (padrão das tabelas do
 * protótipo): ver as tarefas do item, filtrar o painel inteiro pelo item e
 * abrir o item. Clicar na linha abre as tarefas do item.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { EnTableColumn, EnTableSort } from '@be-enlighten/enspace-sdk-ui/base'
import type { LinhaDeItem } from './metricas'
import type { Textos } from './textos'
import Sentinela from './_Sentinela.vue'
import { duracao, numero, porcentagem } from './formatar'

const props = defineProps<{
  t: Textos
  linhas: LinhaDeItem[]
}>()

const aberto = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{
  abrir: [chave: string]
  filtrar: [item: number]
  abrirItem: []
}>()

const busca = ref('')
const ordem = ref<EnTableSort>({ key: 'vencidas', direction: 'desc' })

const colunas = computed<EnTableColumn[]>(() => [
  { key: 'acoes', label: props.t.itens.acoes },
  { key: 'nome', label: props.t.itens.item, sortable: true },
  { key: 'categoria', label: props.t.itens.categoria, sortable: true },
  { key: 'pendentes', label: props.t.resp.pendentes, sortable: true, align: 'right' },
  { key: 'emAndamento', label: props.t.resp.emAndamento, sortable: true, align: 'right' },
  { key: 'vencidas', label: props.t.resp.vencidas, sortable: true, align: 'right' },
  { key: 'concluidas', label: props.t.resp.concluidas, sortable: true, align: 'right' },
  { key: 'noPrazoPct', label: props.t.resp.noPrazo, sortable: true, align: 'right' },
  { key: 'tempoMedio', label: props.t.resp.tempo, sortable: true, align: 'right' },
])

const filtradas = computed(() => {
  const q = busca.value.trim().toLocaleLowerCase(props.t.locale)
  if (!q) return props.linhas
  return props.linhas.filter(l =>
    l.nome.toLocaleLowerCase(props.t.locale).includes(q)
    || (l.referencia ?? '').toLocaleLowerCase(props.t.locale).includes(q),
  )
})

const ordenadas = computed(() => {
  const { key, direction } = ordem.value
  const sinal = direction === 'asc' ? 1 : -1
  return [...filtradas.value]
    .sort((a, b) => {
      const va = a[key as keyof LinhaDeItem]
      const vb = b[key as keyof LinhaDeItem]
      if (va === vb) return a.nome.localeCompare(b.nome)
      if (va === null) return 1
      if (vb === null) return -1
      return (typeof va === 'string' ? va.localeCompare(vb as string) : (va as number) - (vb as number)) * sinal
    })
    .map(l => ({ ...l }) as Record<string, unknown> & LinhaDeItem)
})

const LOTE = 30
const visiveis = ref(LOTE)
watch([() => props.linhas, ordem, busca], () => { visiveis.value = LOTE })

const larguras = ref<Record<string, number>>({ acoes: 64, nome: 320, categoria: 180, pendentes: 110, emAndamento: 130, vencidas: 100, concluidas: 110, noPrazoPct: 96, tempoMedio: 120 })

function acoes(l: LinhaDeItem): DropdownMenuItem[] {
  return [
    { label: props.t.itens.verTarefas, icon: 'i-lucide-list', onSelect: () => emit('abrir', l.chave) },
    ...(l.item === null
      ? []
      : [
          { label: props.t.itens.filtrarPainel, icon: 'i-lucide-filter', onSelect: () => emit('filtrar', l.item!) },
          { label: props.t.itens.abrirItem, icon: 'i-lucide-external-link', onSelect: () => emit('abrirItem') },
        ]),
  ]
}
</script>

<template>
  <USlideover v-model:open="aberto" :title="t.paineis.itens.titulo" :description="t.itens.detalhe" :ui="{ content: 'max-w-5xl' }">
    <template #content="{ close }">
      <div class="flex min-h-0 flex-1 flex-col pt-3">
        <div class="flex items-center justify-between gap-2 px-4 pb-1">
          <p class="truncate text-sm font-semibold text-highlighted">
            {{ t.paineis.itens.titulo }}
            <span class="ml-1 font-normal text-muted">{{ t.itens.contagem(filtradas.length) }}</span>
          </p>
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" class="-mr-2" :aria-label="t.gaveta.fechar" @click="close()" />
        </div>
        <div class="px-4 pb-3">
          <UInput
            v-model="busca"
            icon="i-lucide-search"
            :placeholder="t.filtros.buscarItem"
            :aria-label="t.itens.buscar"
            size="sm"
            class="w-full max-w-80"
          />
        </div>

        <UScrollArea data-rolagem class="min-h-0 flex-1 border-t border-default">
          <EnTable
            class="animate-[entrada_0.25s_ease-out_both]"
            :columns="colunas"
            :rows="ordenadas.slice(0, visiveis)"
            :sort="ordem"
            resizable
            v-model:column-sizing="larguras"
            :empty-state="{ icon: 'i-lucide-file-search', title: t.itens.vazio }"
            @sort-change="ordem = $event"
            @row-click="emit('abrir', ($event as LinhaDeItem).chave)"
          >
            <template #cell-acoes="{ row }">
              <UDropdownMenu :items="acoes(row as LinhaDeItem)" :content="{ align: 'start' }">
                <UButton
                  icon="i-lucide-ellipsis-vertical"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  :aria-label="`${t.itens.acoes}: ${(row as LinhaDeItem).nome}`"
                  @click.stop
                />
              </UDropdownMenu>
            </template>
            <template #cell-nome="{ row }">
              <span class="flex min-w-0 items-center gap-2.5">
                <span class="flex size-6 shrink-0 items-center justify-center rounded-md bg-elevated">
                  <UIcon :name="(row as LinhaDeItem).item === null ? 'i-lucide-file-x' : 'i-lucide-file-text'" class="size-3.5 text-muted" />
                </span>
                <span class="min-w-0">
                  <span class="block max-w-72 truncate text-highlighted">{{ (row as LinhaDeItem).nome }}</span>
                  <span v-if="(row as LinhaDeItem).referencia" class="block max-w-72 truncate font-mono text-xs text-muted">{{ (row as LinhaDeItem).referencia }}</span>
                </span>
              </span>
            </template>
            <template #cell-categoria="{ value }">
              <span v-if="value" class="block max-w-44 truncate text-sm text-toned">{{ value }}</span>
              <span v-else class="text-dimmed">-</span>
            </template>
            <template #cell-pendentes="{ value }">
              <span class="tabular-nums">{{ numero(value as number, t) }}</span>
            </template>
            <template #cell-emAndamento="{ value }">
              <span class="tabular-nums">{{ numero(value as number, t) }}</span>
            </template>
            <template #cell-vencidas="{ value }">
              <span class="tabular-nums" :class="(value as number) > 0 ? 'font-medium text-error-700 dark:text-error-300' : 'text-muted'">{{ numero(value as number, t) }}</span>
            </template>
            <template #cell-concluidas="{ value }">
              <span class="tabular-nums">{{ numero(value as number, t) }}</span>
            </template>
            <template #cell-noPrazoPct="{ value }">
              <span
                class="tabular-nums"
                :class="value === null ? 'text-muted' : (value as number) < 0.7 ? 'font-medium text-error-700 dark:text-error-300' : (value as number) < 0.85 ? 'text-warning-700 dark:text-warning-300' : 'text-success-700 dark:text-success-300'"
              >{{ porcentagem(value as number | null, t) }}</span>
            </template>
            <template #cell-tempoMedio="{ value }">
              <span class="tabular-nums text-toned">{{ duracao(value as number | null, t) }}</span>
            </template>
          </EnTable>
          <Sentinela v-if="ordenadas.length" :t="t" :tem-mais="visiveis < ordenadas.length" :total="ordenadas.length" @mais="visiveis += LOTE" />
        </UScrollArea>

        <p class="flex gap-2 border-t border-default px-4 py-2 text-xs text-muted">
          <UIcon name="i-lucide-info" class="mt-0.5 size-3.5 shrink-0" />
          <span class="line-clamp-2">{{ t.itens.aviso }}</span>
        </p>
      </div>
    </template>
  </USlideover>
</template>
