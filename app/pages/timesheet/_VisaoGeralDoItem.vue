<script setup lang="ts">
/**
 * A pasta Visão Geral do item: o formulário da categoria.
 *
 * ⚠️ NADA AQUI É PROPOSTA. Copiado de pasta-de-apontamentos
 * (`_VisaoGeralDoItem.vue`), que copiou o develop em 11/11/2026 (Visão Geral
 * do item no workspace de exploração): rótulo em negrito em cima, campo na
 * largura toda. Os campos e os valores são do mock da categoria. O contador da
 * lista de tarefas, que era a proposta daquele protótipo, não entra aqui.
 */
import type { ItemDoWorkspace } from './mocks'
import type { Textos } from './textos'
import { categoriaPorId } from './itens'

const props = defineProps<{ t: Textos, item: ItemDoWorkspace }>()
const campos = computed(() => [
  { rotulo: props.t.item.pastas.nome, valor: props.item.nome },
  ...(categoriaPorId(props.item.categoria)?.campos ?? []).map(c => ({ rotulo: c.rotulo, valor: props.item.campos[c.chave] ?? '' })),
])
</script>

<template>
  <div class="flex flex-col gap-6 px-6 py-5">
    <div v-for="c in campos" :key="c.rotulo" class="flex flex-col gap-2">
      <p class="text-sm font-semibold text-highlighted">{{ c.rotulo }}</p>
      <UInput :model-value="c.valor" class="w-full" />
    </div>
  </div>
</template>
