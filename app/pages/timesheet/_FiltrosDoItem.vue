<script setup lang="ts">
/**
 * PROPOSTA (fase 4, rodada 12, RF946 a RF948 e RF950): os filtros do item na
 * barra da página Timesheet, no estilo dos filtros discretos da rodada 10
 * (ícone, valor e seta, em cinza; o filtro em uso fica em destaque):
 * - Categoria: 1 ou mais categorias do workspace e "Sem item";
 * - com 1 categoria só, 1 filtro por campo de opção, de pessoa e de
 *   relacionamento dela, com os valores atuais dos itens (S1 dos requisitos);
 * - Item: busca por nome ou referência, entre os itens das categorias escolhidas;
 * - "Limpar filtros", quando há algum em uso.
 * O estado é do módulo `itens.ts`: o "Ver no timesheet" do item já chega com o
 * filtro de item.
 */
import { categorias } from './mocks'
import { useTimesheet } from './estado'
import { itemPorId, SEM_ITEM, useItens } from './itens'

const { t } = useTimesheet()
const it = useItens()

const itensCategoria = computed(() => [[
  ...categorias.map(c => ({
    label: c.nome, icon: c.icone, type: 'checkbox' as const, checked: it.filtroCategorias.value.includes(c.id),
    onUpdateChecked: (v: boolean) => it.alternarCategoria(c.id, v), onSelect: (e: Event) => e.preventDefault(),
  })),
], [{
  label: t.value.item.filtros.semItem, icon: 'i-lucide-circle-off', type: 'checkbox' as const, checked: it.filtroCategorias.value.includes(SEM_ITEM),
  onUpdateChecked: (v: boolean) => it.alternarCategoria(SEM_ITEM, v), onSelect: (e: Event) => e.preventDefault(),
}]])
const nomeDaCategoria = (id: string) => (id === SEM_ITEM ? t.value.item.filtros.semItem : categorias.find(c => c.id === id)?.nome ?? id)
const rotuloCategoria = computed(() => {
  const n = it.filtroCategorias.value.length
  return n === 1 ? nomeDaCategoria(it.filtroCategorias.value[0]!) : n ? `${t.value.item.filtros.categoria} (${n})` : t.value.item.filtros.categoria
})

/* os campos da categoria (RF947) */
const campos = computed(() => {
  const cat = it.categoriaDosCampos.value
  if (!cat) return []
  return cat.campos.map((c) => {
    const escolhidos = it.filtroCampos.value[c.chave] ?? []
    return {
      chave: c.chave,
      rotulo: escolhidos.length === 1 ? escolhidos[0]! : escolhidos.length ? `${c.rotulo} (${escolhidos.length})` : c.rotulo,
      titulo: c.rotulo,
      ativo: escolhidos.length > 0,
      icone: c.tipo === 'pessoa' ? 'i-lucide-user' : c.tipo === 'relacionamento' ? 'i-lucide-link' : 'i-lucide-list',
      itens: [[
        { type: 'label' as const, label: c.rotulo },
        ...it.valoresDoCampo(cat.id, c.chave).map(v => ({
          label: v, type: 'checkbox' as const, checked: escolhidos.includes(v),
          onUpdateChecked: (x: boolean) => it.alternarValor(c.chave, v, x), onSelect: (e: Event) => e.preventDefault(),
        })),
      ]],
    }
  })
})

/* o item (RF948) */
const itemAberto = ref(false)
const busca = ref('')
const opcoesDeItem = computed(() => it.itensDoFiltro.value.map(i => ({
  label: `${i.reference} ${i.nome}`,
  suffix: categorias.find(c => c.id === i.categoria)?.nome,
  icon: categorias.find(c => c.id === i.categoria)?.icone,
  onSelect: () => { it.filtroItem.value = i.id; itemAberto.value = false; busca.value = '' },
})))
const rotuloItem = computed(() => itemPorId(it.filtroItem.value)?.reference ?? t.value.item.filtros.item)
</script>

<template>
  <UDropdownMenu :items="itensCategoria" :content="{ align: 'start' }">
    <UButton
      :label="rotuloCategoria"
      icon="i-lucide-layout-grid"
      trailing-icon="i-lucide-chevron-down"
      color="neutral"
      variant="ghost"
      size="sm"
      :class="it.filtroCategorias.value.length ? 'text-highlighted' : 'text-dimmed'"
      :aria-label="`${t.item.filtros.categoria}: ${rotuloCategoria}`"
    />
  </UDropdownMenu>
  <UDropdownMenu v-for="c in campos" :key="c.chave" :items="c.itens" :content="{ align: 'start' }">
    <UButton
      :label="c.rotulo"
      :icon="c.icone"
      trailing-icon="i-lucide-chevron-down"
      color="neutral"
      variant="ghost"
      size="sm"
      class="max-w-56 animate-[entrada_.2s_ease-out]"
      :class="c.ativo ? 'text-highlighted' : 'text-dimmed'"
      :aria-label="`${c.titulo}: ${c.rotulo}`"
    />
  </UDropdownMenu>
  <UPopover v-model:open="itemAberto" :content="{ align: 'start', sideOffset: 6 }">
    <UButton
      :label="rotuloItem"
      icon="i-lucide-file-text"
      trailing-icon="i-lucide-chevron-down"
      color="neutral"
      variant="ghost"
      size="sm"
      :class="it.filtroItem.value ? 'text-highlighted' : 'text-dimmed'"
      :aria-label="`${t.item.filtros.item}: ${rotuloItem}`"
    />
    <template #content>
      <UCommandPalette
        v-model:search-term="busca"
        :groups="[{ id: 'itens', items: opcoesDeItem }]"
        :placeholder="t.item.filtros.buscarItem"
        :close="false"
        class="h-72 w-96 max-w-[calc(100vw-2rem)]"
      >
        <template #empty>
          <span class="block py-4 text-center text-sm text-muted">{{ t.item.filtros.nenhumItem }}</span>
        </template>
        <template v-if="it.filtroItem.value" #footer>
          <UButton :label="t.item.filtros.todos" icon="i-lucide-x" color="neutral" variant="outline" size="xs" @click="it.filtroItem.value = null; itemAberto = false" />
        </template>
      </UCommandPalette>
    </template>
  </UPopover>
  <UButton
    v-if="it.filtroAtivo.value"
    :label="t.item.filtros.limpar"
    icon="i-lucide-filter-x"
    color="neutral"
    variant="outline"
    size="sm"
    class="animate-[entrada_.2s_ease-out]"
    @click="it.limparFiltros"
  />
</template>
