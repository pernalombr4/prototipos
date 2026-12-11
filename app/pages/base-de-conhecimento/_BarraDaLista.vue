<script setup lang="ts">
/**
 * NADA AQUI É PROPOSTA. A barra das listas de Configurações, copiada da barra que Credenciais e Logs usam no develop
 * (en-space, develop, 2026-12-09): faixa com linha embaixo; à esquerda a busca (suave, estreita, com o ponto vermelho
 * e o X quando há texto) e o funil riscado quando há filtro; à direita colunas visíveis, a ação de criar e a seta que
 * recolhe a linha de filtros.
 * Acréscimo deste protótipo: o slot `busca`, ao lado do campo, para o alternador Palavra e Significado (proposta).
 */
import type { Textos } from './textos'

defineProps<{ t: Textos, placeholder: string, rotuloCriar?: string, temFiltro?: boolean }>()
const busca = defineModel<string>('busca', { default: '' })
const emit = defineEmits<{ criar: [], limparFiltros: [] }>()
const recolhida = ref(false)
</script>

<template>
  <div class="shrink-0">
    <div class="flex flex-wrap items-center gap-1.5 border-b border-default px-3 py-2 sm:px-4">
      <div class="flex flex-wrap items-center gap-2">
        <UChip color="error" size="sm" :show="!!busca.length">
          <UInput v-model="busca" size="sm" icon="i-lucide-search" :placeholder="placeholder" variant="soft" class="w-64" :ui="{ trailing: 'pe-1' }">
            <template v-if="busca.length" #trailing>
              <UButton color="neutral" variant="link" size="xs" icon="i-lucide-circle-x" :aria-label="t.lista.limparBusca" @click="busca = ''" />
            </template>
          </UInput>
        </UChip>
        <slot name="busca" />
        <UTooltip v-if="temFiltro" :text="t.lista.limparFiltros">
          <UButton color="neutral" variant="ghost" size="sm" icon="i-lucide-filter-x" class="text-error" :aria-label="t.lista.limparFiltros" @click="emit('limparFiltros')" />
        </UTooltip>
      </div>
      <div class="ml-auto flex flex-wrap items-center gap-2">
        <UButton icon="i-lucide-columns-3" color="neutral" variant="ghost" size="sm" :aria-label="t.lista.colunasVisiveis" />
        <slot />
        <UButton v-if="rotuloCriar" :label="rotuloCriar" icon="i-lucide-plus" size="sm" data-tour="criar" class="transition-transform hover:-translate-y-0.5" @click="emit('criar')" />
        <UTooltip :text="recolhida ? t.lista.expandirFiltros : t.lista.recolherFiltros">
          <UButton color="neutral" variant="ghost" size="sm" :icon="recolhida ? 'i-lucide-chevron-down' : 'i-lucide-chevron-up'" :aria-label="recolhida ? t.lista.expandirFiltros : t.lista.recolherFiltros" @click="recolhida = !recolhida" />
        </UTooltip>
      </div>
    </div>
  </div>
</template>
