<script setup lang="ts" generic="L extends { id: number }">
/**
 * NADA AQUI É PROPOSTA. A tabela das listas do develop (en-space, develop, 2026-12-09): `UTable` com o cabeçalho de
 * cada coluna em ícone de ordenar, rótulo e funil do filtro (`_FiltroDaColuna.vue`), Ações em 1º, o estado vazio e o
 * clique na linha, que abre a gaveta do objeto.
 * O `EnTable` do SDK não tem filtro por coluna nem slot de cabeçalho, por isso a lista usa o `UTable`, como o produto.
 * A coluna de seleção (`selecao`) copia a caixa de marcar da tabela de itens, que liga a barra de ação em lote.
 * Ordenar e filtrar acontecem aqui, sobre as linhas recebidas; `valor` diz o que cada coluna compara.
 */
import type { TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import FiltroDaColuna from './_FiltroDaColuna.vue'
import type { FiltroDeData, FiltroDeTexto, ValorDoFiltro } from './_FiltroDaColuna.vue'

export interface ColunaPadrao {
  key: string
  label: string
  ajuda?: string
  ordenavel?: boolean
  filtro?: 'texto' | 'opcoes' | 'data'
  opcoes?: { valor: string, rotulo: string }[]
}

const props = defineProps<{
  t: Textos
  colunas: ColunaPadrao[]
  linhas: L[]
  valor: (linha: L, key: string) => string | number | Date | string[]
  carregando?: boolean
  vazio: string
  selecao?: boolean
  rotuloDaLinha?: (linha: L) => string
}>()
const selecionadas = defineModel<number[]>('selecionadas', { default: () => [] })
const emit = defineEmits<{ filtradas: [total: number], linha: [linha: L] }>()

const ordem = ref<{ key: string, dir: 'asc' | 'desc' } | null>(null)
const filtros = defineModel<Record<string, ValorDoFiltro | undefined>>('filtros', { default: () => ({}) })

function ordenar(key: string) {
  const o = ordem.value
  ordem.value = !o || o.key !== key ? { key, dir: 'asc' } : o.dir === 'asc' ? { key, dir: 'desc' } : null
}

const dia = (d: Date) => d.toISOString().slice(0, 10)

function passa(linha: L, c: ColunaPadrao): boolean {
  const f = filtros.value[c.key]
  if (!f) return true
  const v = props.valor(linha, c.key)
  if (Array.isArray(f)) return Array.isArray(v) ? v.some(x => f.includes(x)) : f.includes(String(v))
  if (c.filtro === 'data') {
    const { de, ate } = f as FiltroDeData
    const d = dia(v as Date)
    return (!de || d >= de) && (!ate || d <= ate)
  }
  const { op, valor } = f as FiltroDeTexto
  const s = String(v).toLowerCase()
  const q = valor.trim().toLowerCase()
  return op === 'igual' ? s === q : op === 'contem' ? s.includes(q) : !s.includes(q)
}

const visiveis = computed(() => {
  const r = props.linhas.filter(l => props.colunas.every(c => passa(l, c)))
  const o = ordem.value
  if (!o) return r
  const s = o.dir === 'asc' ? 1 : -1
  return [...r].sort((a, b) => {
    const x = props.valor(a, o.key)
    const y = props.valor(b, o.key)
    return (x instanceof Date && y instanceof Date ? x.getTime() - y.getTime() : String(x).localeCompare(String(y), props.t.locale)) * s
  })
})
watch(() => visiveis.value.length, n => emit('filtradas', n), { immediate: true })

const colunasDoUTable = computed<TableColumn<L>[]>(() => [
  ...(props.selecao ? [{ id: 'sel' }] : []),
  ...props.colunas.map(c => ({ id: c.key, accessorKey: c.key })),
])

const todasMarcadas = computed(() => visiveis.value.length > 0 && visiveis.value.every(l => selecionadas.value.includes(l.id)))
const algumaMarcada = computed(() => visiveis.value.some(l => selecionadas.value.includes(l.id)))
function marcarTodas(v: boolean | 'indeterminate') {
  const ids = visiveis.value.map(l => l.id)
  selecionadas.value = v === true ? [...new Set([...selecionadas.value, ...ids])] : selecionadas.value.filter(id => !ids.includes(id))
}
function marcar(id: number, v: boolean | 'indeterminate') {
  selecionadas.value = v === true ? [...selecionadas.value, id] : selecionadas.value.filter(x => x !== id)
}

const LARGURAS = ['w-32', 'w-20', 'w-40', 'w-16', 'w-24']
const esqueleto = Array.from({ length: 8 }, (_, i) => ({ id: -1 - i })) as unknown as L[]

const iconeDaOrdem = (key: string) => ordem.value?.key !== key ? 'i-lucide-arrow-up-down' : ordem.value.dir === 'asc' ? 'i-lucide-arrow-up-narrow-wide' : 'i-lucide-arrow-down-wide-narrow'
</script>

<template>
  <div class="overflow-hidden rounded-md border border-default">
    <UTable
      :data="carregando ? esqueleto : visiveis"
      :columns="colunasDoUTable"
      :aria-busy="carregando || undefined"
      :on-select="(_e: Event, row: { original: L }) => carregando || emit('linha', row.original)"
      :ui="{ th: 'py-2.5 text-xs font-medium text-muted bg-elevated/40', td: 'py-2 text-sm', tr: 'data-[selectable=true]:cursor-pointer' }"
    >
      <template v-if="selecao" #sel-header>
        <UCheckbox :model-value="todasMarcadas ? true : algumaMarcada ? 'indeterminate' : false" :aria-label="t.lista.selecionarTodas" @update:model-value="marcarTodas" />
      </template>
      <template v-if="selecao" #sel-cell="{ row }">
        <USkeleton v-if="carregando" class="size-4 rounded" />
        <UCheckbox v-else :model-value="selecionadas.includes(row.original.id)" :aria-label="t.lista.selecionar(rotuloDaLinha?.(row.original) ?? String(row.original.id))" @click.stop @update:model-value="v => marcar(row.original.id, v)" />
      </template>
      <template v-for="c in colunas" :key="`h-${c.key}`" #[`${c.key}-header`]>
        <div class="flex w-full items-center justify-start gap-1">
          <button v-if="c.ordenavel" type="button" :aria-label="`${t.filtro.ordenar} ${c.label}`" class="flex" @click="ordenar(c.key)">
            <UIcon :name="iconeDaOrdem(c.key)" class="size-3.5 cursor-pointer transition" :class="ordem?.key === c.key ? 'text-primary' : 'text-dimmed hover:text-primary'" />
          </button>
          <span>{{ c.label }}</span>
          <UPopover v-if="c.ajuda" mode="hover" :open-delay="150" :content="{ side: 'top', align: 'start' }">
            <UButton icon="i-lucide-info" color="neutral" variant="link" size="xs" class="p-0 text-dimmed hover:text-default" :aria-label="t.lista.sobreColuna(c.label)" />
            <template #content>
              <p class="max-w-xs p-3 text-xs font-normal normal-case text-default">{{ c.ajuda }}</p>
            </template>
          </UPopover>
          <FiltroDaColuna v-if="c.filtro" :model-value="filtros[c.key]" @update:model-value="v => filtros = { ...filtros, [c.key]: v }" :t="t" :rotulo="c.label" :tipo="c.filtro" :opcoes="c.opcoes" class="ml-2" />
        </div>
      </template>
      <template v-for="(c, ci) in colunas" :key="`c-${c.key}`" #[`${c.key}-cell`]="{ row }">
        <USkeleton v-if="carregando" class="h-4" :class="c.key === 'acoes' ? 'w-4' : LARGURAS[(ci + row.index) % LARGURAS.length]" />
        <slot v-else :name="`cell-${c.key}`" :row="row.original" />
      </template>
      <template #empty>
        <div class="flex flex-col items-center gap-2 py-8 text-sm text-muted">
          <UIcon name="i-lucide-search-x" class="size-6" />
          {{ vazio }}
        </div>
      </template>
    </UTable>
  </div>
</template>
