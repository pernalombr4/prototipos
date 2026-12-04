<script setup lang="ts">
/**
 * A listagem da categoria, fundo da visualização "Item em painel lateral".
 *
 * ⚠️ NADA AQUI É PROPOSTA, salvo o que está marcado. Copiado de
 * pasta-de-apontamentos (`_ListaDaCategoria.vue`), que copiou o develop em
 * 12/11/2026 (`/workspaces/teste-ux/types/leve`): a aba de visualização Itens,
 * a busca, Criado em e Todo o período, os ícones da barra (Exportar, Colunas,
 * Filtros, Configurações) e Novo registro, a tabela com seleção, Ações e
 * Referência, e o rodapé com "Mostrando" e "100 por página". A tabela é o
 * `EnTable` do SDK, como em campos-do-item-por-formulario (develop, 25/11/2026),
 * com a coluna Ações em 1º lugar e o ⋮ vertical. Clicar numa linha abre o item
 * na gaveta da direita.
 *
 * PROPOSTA (rodada 12):
 * - RF926: a coluna "Tempo registrado", que o construtor de colunas (ícone
 *   Colunas) oferece como campo de sistema, como "Criado em";
 * - RF927: a ordenação pela coluna, no cabeçalho, como as outras;
 * - RF928: no ícone Filtros, o filtro "Tempo registrado" com "Maior que",
 *   "Menor que" e "Entre", em horas; o filtro ativo aparece na barra, com o X.
 */
import type { EnTableColumn, EnTableColumnVisibility, EnTableSort } from '@be-enlighten/enspace-sdk-ui/base'
import type { Categoria, ItemDoWorkspace } from './mocks'
import type { Textos } from './textos'
import { duracao } from './tempo'

const props = defineProps<{
  t: Textos
  categoria: Categoria
  itens: ItemDoWorkspace[]
  /** Minutos registrados de cada item (RN992). */
  tempoDe: (id: number) => number
  selecionado?: number | null
}>()
const emit = defineEmits<{ abrir: [id: number] }>()
const idioma = useIdioma()

type Linha = Record<string, unknown> & { id: number, reference: string, nome: string, tempo: number, criadoEm: number }

/* ---------- colunas e construtor de colunas (RF926) ---------- */
const visiveis = ref<EnTableColumnVisibility>({ criadoEm: false })
const colunasDeDados = computed(() => [
  { key: 'reference', label: props.t.item.lista.referencia },
  { key: 'nome', label: props.t.item.lista.nome },
  ...props.categoria.campos.map(c => ({ key: c.chave, label: c.rotulo })),
  { key: 'criadoEm', label: props.t.item.lista.criadoEm },
  // PROPOSTA (RF926): o campo de sistema "Tempo registrado"
  { key: 'tempo', label: props.t.item.tempo.rotulo, align: 'right' as const },
])
const colunas = computed<EnTableColumn[]>(() => [
  { key: 'acoes', label: props.t.item.lista.acoes },
  ...colunasDeDados.value.map(c => ({ ...c, sortable: true })),
])
const itensDasColunas = computed(() => [[
  { type: 'label' as const, label: props.t.item.lista.colunasTitulo },
  ...colunasDeDados.value.filter(c => c.key !== 'reference').map(c => ({
    label: c.label,
    type: 'checkbox' as const,
    checked: visiveis.value[c.key] !== false,
    onUpdateChecked: (v: boolean) => (visiveis.value = { ...visiveis.value, [c.key]: v }),
    onSelect: (e: Event) => e.preventDefault(),
  })),
]])

/* ---------- busca e filtro de tempo (RF928) ---------- */
const busca = ref('')
type Operador = 'maior' | 'menor' | 'entre'
const operador = ref<Operador>('maior')
const valorA = ref<number | undefined>(10)
const valorB = ref<number | undefined>()
const filtroAberto = ref(false)
const filtroTempo = ref<{ op: Operador, a: number, b: number } | null>(null)
const operadores = computed(() => (['maior', 'menor', 'entre'] as const).map(v => ({ value: v, label: props.t.item.filtroTempo[v] })))
const podeAplicar = computed(() => valorA.value !== undefined && valorA.value >= 0 && (operador.value !== 'entre' || (valorB.value !== undefined && valorB.value >= valorA.value)))
function aplicarFiltro() {
  if (!podeAplicar.value) return
  filtroTempo.value = { op: operador.value, a: valorA.value!, b: valorB.value ?? 0 }
  filtroAberto.value = false
}
function limparFiltro() {
  filtroTempo.value = null
  filtroAberto.value = false
}
const passaNoTempo = (min: number) => {
  const f = filtroTempo.value
  if (!f) return true
  const h = min / 60
  return f.op === 'maior' ? h > f.a : f.op === 'menor' ? h < f.a : h >= f.a && h <= f.b
}

/* ---------- linhas e ordenação (RF927) ---------- */
const ordem = ref<EnTableSort | null>(null)
const linhas = computed<Linha[]>(() => {
  const termo = busca.value.trim().toLocaleLowerCase()
  const ls = props.itens
    .map(i => ({ id: i.id, reference: i.reference, nome: i.nome, ...i.campos, criadoEm: i.criadoEm.getTime(), tempo: props.tempoDe(i.id) }) as Linha)
    .filter(l => (!termo || `${l.reference} ${l.nome}`.toLocaleLowerCase().includes(termo)) && passaNoTempo(l.tempo))
  const o = ordem.value
  if (!o) return ls
  const dir = o.direction === 'asc' ? 1 : -1
  return [...ls].sort((a, b) => {
    const x = a[o.key]
    const y = b[o.key]
    return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''))) * dir
  })
})
const formatoData = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric' }))
</script>

<template>
  <div class="flex h-full min-h-0 flex-col bg-default">
    <!-- Abas de visualização -->
    <div class="flex items-center gap-1 border-b border-default px-3 py-2">
      <UButton icon="i-lucide-table" :label="t.item.lista.itens" size="sm" color="primary" variant="soft" />
      <UButton icon="i-lucide-plus" :label="t.item.lista.visualizar" size="sm" color="neutral" variant="ghost" />
    </div>

    <!-- Barra da tabela -->
    <div class="flex flex-wrap items-center gap-3 border-b border-default px-4 py-2.5">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.item.lista.pesquisar" variant="none" size="sm" class="w-56" />
      <span class="flex items-center gap-1.5 text-sm text-muted"><UIcon name="i-lucide-calendar" class="size-4" />{{ t.item.lista.criadoEm }}</span>
      <span class="flex items-center gap-1.5 text-sm text-muted"><UIcon name="i-lucide-arrow-down-up" class="size-4" />{{ t.item.lista.todoPeriodo }}</span>
      <!-- PROPOSTA (RF928): o filtro de tempo ativo, com o X -->
      <UBadge
        v-if="filtroTempo"
        :key="`${filtroTempo.op}-${filtroTempo.a}-${filtroTempo.b}`"
        color="primary"
        variant="subtle"
        class="animate-[entrada_.2s_ease-out] gap-1.5 tabular-nums"
      >
        <UIcon name="i-lucide-timer" class="size-3.5" />
        {{ t.item.filtroTempo.chip(filtroTempo.op, String(filtroTempo.a), String(filtroTempo.b)) }}
        <UButton icon="i-lucide-x" color="primary" variant="link" size="xs" class="-my-1 -mr-1 p-0" :aria-label="t.item.filtroTempo.remover" @click="limparFiltro" />
      </UBadge>
      <div class="ml-auto flex items-center gap-1">
        <UTooltip :text="t.item.lista.exportar">
          <UButton icon="i-lucide-file-down" color="neutral" variant="ghost" size="sm" :aria-label="t.item.lista.exportar" />
        </UTooltip>
        <UDropdownMenu :items="itensDasColunas" :content="{ align: 'end' }">
          <UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="sm" :aria-label="t.item.lista.colunas" />
        </UDropdownMenu>
        <UPopover v-model:open="filtroAberto" :content="{ align: 'end', sideOffset: 6 }">
          <UButton icon="i-lucide-sliders-horizontal" color="neutral" :variant="filtroTempo ? 'soft' : 'ghost'" size="sm" :aria-label="t.item.lista.filtros" />
          <template #content>
            <form class="flex w-80 flex-col gap-3 p-4" @submit.prevent="aplicarFiltro">
              <p class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
                <UIcon name="i-lucide-timer" class="size-4 text-muted" />{{ t.item.filtroTempo.titulo }}
              </p>
              <UFormField :label="t.item.filtroTempo.operador" size="sm">
                <USelect v-model="operador" :items="operadores" size="sm" class="w-full" />
              </UFormField>
              <div class="flex items-end gap-2">
                <UFormField :label="t.item.filtroTempo.horas" size="sm" class="flex-1">
                  <UInput v-model.number="valorA" type="number" min="0" step="0.5" size="sm" class="w-full" />
                </UFormField>
                <template v-if="operador === 'entre'">
                  <span class="pb-1.5 text-sm text-muted">{{ t.item.filtroTempo.e }}</span>
                  <UFormField :label="t.item.filtroTempo.horas" size="sm" class="flex-1">
                    <UInput v-model.number="valorB" type="number" min="0" step="0.5" size="sm" class="w-full" />
                  </UFormField>
                </template>
              </div>
              <div class="flex justify-end gap-2">
                <UButton :label="t.item.filtroTempo.limpar" color="neutral" variant="outline" size="sm" @click="limparFiltro" />
                <UButton type="submit" :label="t.item.filtroTempo.aplicar" icon="i-lucide-check" size="sm" :disabled="!podeAplicar" />
              </div>
            </form>
          </template>
        </UPopover>
        <UTooltip :text="t.item.lista.configurar">
          <UButton icon="i-lucide-settings" color="neutral" variant="ghost" size="sm" :aria-label="t.item.lista.configurar" />
        </UTooltip>
        <UButton icon="i-lucide-plus" :label="t.item.lista.novoRegistro" color="primary" variant="soft" size="sm" class="ml-1" />
      </div>
    </div>

    <!-- Tabela (EnTable) -->
    <div class="min-h-0 flex-1 animate-[entrada_.25s_ease-out] overflow-auto">
      <EnTable
        v-model:column-visibility="visiveis"
        :columns="colunas"
        :rows="linhas"
        :sort="ordem"
        selectable
        :locale="idioma"
        :empty-state="{ icon: 'i-lucide-search-x', title: t.item.lista.nenhum }"
        @sort-change="(o) => (ordem = o)"
        @row-click="(r) => emit('abrir', (r as Linha).id)"
      >
        <template #cell-acoes>
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.item.lista.acoesDoItem" @click.stop />
        </template>
        <template #cell-reference="{ row }">
          <UBadge
            :color="(row as Linha).id === selecionado ? 'primary' : 'info'"
            :variant="(row as Linha).id === selecionado ? 'solid' : 'subtle'"
            size="sm"
            class="font-mono text-[11px] transition-colors"
          >
            {{ (row as Linha).reference }}
          </UBadge>
        </template>
        <template #cell-criadoEm="{ row }">
          <span class="tabular-nums text-toned">{{ formatoData.format(new Date((row as Linha).criadoEm)) }}</span>
        </template>
        <template #cell-tempo="{ row }">
          <span class="block text-right tabular-nums" :class="(row as Linha).tempo ? 'font-medium text-highlighted' : 'text-muted'">
            {{ (row as Linha).tempo ? duracao((row as Linha).tempo) : '0h' }}
          </span>
        </template>
      </EnTable>
    </div>

    <!-- Rodapé -->
    <footer class="flex items-center gap-3 border-t border-default px-4 py-2.5 text-sm text-muted">
      <span>{{ t.item.lista.mostrando(linhas.length) }}</span>
      <span class="ml-auto rounded-md border border-default px-2.5 py-1">{{ t.item.lista.porPagina }}</span>
      <span class="flex size-7 items-center justify-center rounded-md bg-primary text-xs font-medium text-inverted">1</span>
    </footer>
  </div>
</template>
