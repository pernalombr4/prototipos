<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): a barra de filtros do painel de Execuções, no padrão do
 * Painel de tarefas do develop (en-sdk, `EnTasksInsightsFilterBar`, lido em
 * 2026-12-02 pela skill investigar-codigo e conferido na tela de
 * /workspaces/teste-ux/tasks/dashboard no mesmo dia).
 *
 * Como lá: "Filtro" abre a lista das dimensões; escolhida uma, abre os valores
 * com a contagem de cada um, em caixas de marcar. Cada filtro ativo vira uma
 * etiqueta "Dimensão: valor +n", que reabre os valores ao clicar e sai no X.
 * "Limpar filtros" tira todos. Os filtros valem para os cartões, os gráficos,
 * a lista que abre ao clicar num número e a tabela.
 */
import type { Textos } from './textos'

export interface ValorDoFiltro { valor: string, rotulo: string, n: number }
export interface DimensaoDoFiltro { key: string, rotulo: string, valores: ValorDoFiltro[] }

const props = defineProps<{ t: Textos, dimensoes: DimensaoDoFiltro[] }>()
const filtros = defineModel<Record<string, string[]>>({ default: () => ({}) })
const f = computed(() => props.t.execucoes.filtros)

const ativas = computed(() => props.dimensoes.filter(d => filtros.value[d.key]?.length))
const livres = computed(() => props.dimensoes.filter(d => !filtros.value[d.key]?.length))

const adicionando = ref(false)
const escolhida = ref<string | null>(null)
const editando = ref<string | null>(null)
watch(adicionando, (aberto) => { if (!aberto) escolhida.value = null })

const dimensao = (key: string | null) => props.dimensoes.find(d => d.key === key)
function alternar(key: string, valor: string) {
  const atual = filtros.value[key] ?? []
  const novo = atual.includes(valor) ? atual.filter(v => v !== valor) : [...atual, valor]
  const copia = { ...filtros.value }
  if (novo.length) copia[key] = novo
  else delete copia[key]
  filtros.value = copia
}
function remover(key: string) {
  const copia = { ...filtros.value }
  delete copia[key]
  filtros.value = copia
}
function rotuloDaEtiqueta(d: DimensaoDoFiltro) {
  const escolhidos = filtros.value[d.key] ?? []
  const primeiro = d.valores.find(v => v.valor === escolhidos[0])?.rotulo ?? escolhidos[0]
  return `${d.rotulo}: ${primeiro}${escolhidos.length > 1 ? ` ${f.value.mais(escolhidos.length - 1)}` : ''}`
}
</script>

<template>
  <div role="toolbar" :aria-label="f.rotulo" class="flex flex-wrap items-center gap-1.5">
    <!-- Etiquetas dos filtros ativos: clicar reabre os valores; o X tira o filtro. -->
    <UPopover
      v-for="d in ativas"
      :key="d.key"
      :open="editando === d.key"
      :content="{ align: 'start' }"
      @update:open="(aberto: boolean) => (editando = aberto ? d.key : null)"
    >
      <span class="inline-flex items-center rounded-full border border-default bg-elevated/60 text-sm animate-[entrada_200ms_ease-out_both]">
        <button type="button" class="max-w-72 truncate py-1 pr-1 pl-3 text-default hover:text-highlighted">{{ rotuloDaEtiqueta(d) }}</button>
        <button type="button" class="mr-1 rounded-full p-1 text-muted transition hover:bg-accented hover:text-highlighted" :aria-label="f.remover(d.rotulo)" @click.stop="remover(d.key)">
          <UIcon name="i-lucide-x" class="size-3.5" />
        </button>
      </span>
      <template #content>
        <div class="w-64 p-1.5">
          <p class="px-2 pt-1 pb-1.5 text-xs font-medium text-muted">{{ d.rotulo }}</p>
          <label v-for="v in d.valores" :key="v.valor" class="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-elevated">
            <UCheckbox :model-value="filtros[d.key]?.includes(v.valor)" @update:model-value="alternar(d.key, v.valor)" />
            <span class="min-w-0 flex-1 truncate">{{ v.rotulo }}</span>
            <span class="text-xs tabular-nums text-muted">{{ v.n }}</span>
          </label>
        </div>
      </template>
    </UPopover>

    <!-- "Filtro" em 2 passos: a dimensão, depois os valores. -->
    <UPopover v-if="livres.length" v-model:open="adicionando" :content="{ align: 'start' }">
      <UButton icon="i-lucide-list-filter" :label="f.botao" color="neutral" variant="ghost" size="sm" class="text-dimmed data-[state=open]:bg-elevated" />
      <template #content>
        <div v-if="escolhida" class="max-h-80 w-64 overflow-y-auto p-1.5">
          <p class="px-2 pt-1 pb-1.5 text-xs font-medium text-muted">{{ dimensao(escolhida)?.rotulo }}</p>
          <label v-for="v in dimensao(escolhida)?.valores" :key="v.valor" class="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-elevated">
            <UCheckbox :model-value="filtros[escolhida]?.includes(v.valor)" @update:model-value="alternar(escolhida!, v.valor)" />
            <span class="min-w-0 flex-1 truncate">{{ v.rotulo }}</span>
            <span class="text-xs tabular-nums text-muted">{{ v.n }}</span>
          </label>
        </div>
        <ul v-else role="menu" class="flex w-56 flex-col gap-0.5 p-1.5">
          <li v-for="d in livres" :key="d.key">
            <button type="button" role="menuitem" class="w-full rounded-md px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-elevated" @click="escolhida = d.key">{{ d.rotulo }}</button>
          </li>
        </ul>
      </template>
    </UPopover>

    <UButton v-if="ativas.length" :label="f.limpar" color="neutral" variant="link" size="sm" @click="filtros = {}" />
  </div>
</template>
