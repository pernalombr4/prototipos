<script setup lang="ts">
/**
 * A tabela do en-admin (components/tables/DataTable.vue, develop, 2026-12-02). Nada aqui é proposta.
 *
 * Barra de cima: busca com bolinha vermelha quando tem texto, campo de data e período, e o botão
 * "Colunas" com as colunas visíveis. Tabela: UTable com cabeçalho fixo, bordas e linhas como no
 * admin. Rodapé: "Mostrando 1 - n de n resultado(s)", linhas por página e paginação.
 *
 * Maquete: o campo de data e o período não filtram; a paginação mostra 1 página.
 */
import type { TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import { cascata } from './apoio'

const props = withDefaults(defineProps<{
  t: Textos
  columns: TableColumn<any>[]
  data: any[]
  loading?: boolean
  buscaPh?: string
  mostrarBusca?: boolean
  mostrarData?: boolean
  mostrarRodape?: boolean
  vazio?: string
  /** Dentro de aba: sem altura fixa e sem a barra cheia. */
  dentroDeAba?: boolean
}>(), { loading: false, mostrarBusca: true, mostrarData: true, mostrarRodape: true, dentroDeAba: false })

const emit = defineEmits<{ select: [row: any], contexto: [row: any] }>()
const busca = defineModel<string>('busca', { default: '' })
const ordem = defineModel<{ id: string, desc: boolean }[]>('ordem', { default: () => [] })

const visiveis = ref<Record<string, boolean>>({})
const opcoesDeColuna = computed(() => props.columns
  .map(c => ({ id: String((c as any).id ?? (c as any).accessorKey), rotulo: (c.meta as any)?.rotulo as string | undefined }))
  .filter(c => c.rotulo))

const total = computed(() => props.data.length)
const porPagina = ref(25)
</script>

<template>
  <div class="space-y-4">
    <div
      v-if="mostrarBusca || mostrarData || !dentroDeAba || $slots['barra-esquerda']"
      class="flex min-h-12 items-center justify-between gap-3 border-b border-default px-4 py-2"
      :class="dentroDeAba ? 'border-b-0 px-0' : ''"
    >
      <div class="flex flex-wrap items-center gap-3">
        <UChip v-if="mostrarBusca" color="error" size="sm" :show="!!busca.length">
          <UInput v-model="busca" size="sm" icon="i-lucide-search" :placeholder="buscaPh" class="w-48" variant="soft" />
        </UChip>
        <template v-if="mostrarData">
          <UButton :label="t.tabela.campoData" icon="i-lucide-calendar" size="xs" color="neutral" variant="ghost" />
          <UButton :label="t.tabela.periodo" icon="i-lucide-arrow-right-left" size="xs" color="neutral" variant="ghost" />
        </template>
        <slot name="barra-esquerda" />
      </div>
      <div class="flex items-center gap-3">
        <slot name="barra-direita" />
        <UPopover v-if="!dentroDeAba && opcoesDeColuna.length">
          <UButton color="neutral" variant="ghost" size="sm" icon="i-lucide-columns-2" :label="t.tabela.colunas" />
          <template #content>
            <div class="w-56 space-y-3 p-3">
              <p class="text-xs font-medium uppercase tracking-wide text-muted">
                {{ t.tabela.colunasVisiveis }}
              </p>
              <div class="max-h-64 space-y-2 overflow-y-auto">
                <UCheckbox
                  v-for="c in opcoesDeColuna"
                  :key="c.id"
                  :label="c.rotulo"
                  :model-value="visiveis[c.id] !== false"
                  @update:model-value="(v) => { if (typeof v === 'boolean') visiveis[c.id] = v }"
                />
              </div>
            </div>
          </template>
        </UPopover>
      </div>
    </div>

    <div :class="dentroDeAba ? '' : 'px-4'">
      <UTable
        v-model:column-visibility="visiveis"
        v-model:sorting="ordem"
        :columns="columns"
        :data="data"
        :loading="loading"
        :empty="vazio ?? t.tabela.semResultados"
        sticky
        :class="dentroDeAba ? '' : 'h-[calc(100dvh-17rem)]'"
        :ui="{
          base: 'table-fixed border-separate border-spacing-0 pr-2',
          thead: '[&>tr]:bg-elevated/30 backdrop-blur-xs [&>tr]:after:content-none',
          tbody: `[&>tr]:last:[&>td]:border-b-0 ${loading ? '' : cascata}`,
          th: 'py-2 first:rounded-l-lg last:rounded-r-lg border-y border-default first:border-l last:border-r',
          td: 'border-b border-default',
          tr: 'transition-colors data-[selectable=true]:hover:bg-elevated/50 cursor-pointer',
          separator: 'h-0',
        }"
        @select="(_e: Event, row: any) => emit('select', row.original)"
        @contextmenu="(_e: Event, row: any) => emit('contexto', row.original)"
      >
        <template v-for="(_, nome) in $slots" #[nome]="escopo">
          <slot :name="nome" v-bind="escopo ?? {}" />
        </template>
      </UTable>
    </div>

    <div
      v-if="mostrarRodape"
      class="flex flex-wrap items-center justify-between gap-3 border-t border-default bg-elevated/60 px-4 py-3"
    >
      <div class="text-sm text-muted">
        {{ total > 0 ? t.tabela.paginacao(1, total, total) : t.tabela.semResultados }}
      </div>
      <div class="flex items-center gap-3">
        <USelect v-model="porPagina" :items="[{ label: t.tabela.porPagina, value: 25 }]" class="w-36" size="sm" />
        <UPagination :page="1" :total="total" :items-per-page="porPagina" size="sm" />
      </div>
    </div>
  </div>
</template>
