<script setup lang="ts">
/**
 * A barra das listas do ENSPACE (TablesPartsDataToolbar, en-space develop e0aa6c771, lida em 2026-12-11), a mesma de
 * Credenciais, Logs e Assinaturas: faixa com linha embaixo; à esquerda a busca, a seleção e o funil riscado; à
 * direita colunas visíveis, a engrenagem com as ações de configuração (como Ações em lote e Lixeira na tabela de
 * itens), as ações da tela e a de criar; a segunda linha leva os filtros rápidos e recolhe pela seta.
 * PROPOSTA: a busca abre a busca da base (paleta), no lugar do campo que filtra a tabela.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Textos } from './textos'

defineProps<{ t: Textos, rotuloBusca?: string, rotuloCriar?: string, temFiltro?: boolean, menu?: DropdownMenuItem[][] }>()
const emit = defineEmits<{ buscar: [], criar: [], limparFiltros: [] }>()
const slots = useSlots()
const recolhida = ref(false)
const menuAberto = ref(false)
</script>

<template>
  <div class="shrink-0">
    <div class="flex flex-wrap items-center gap-1.5 border-b border-default px-3 py-2 sm:px-4">
      <div class="flex flex-wrap items-center gap-2">
        <UButton
          v-if="rotuloBusca"
          :label="rotuloBusca"
          icon="i-lucide-search"
          color="neutral"
          variant="soft"
          size="sm"
          class="w-48 font-normal text-muted"
          :ui="{ trailing: 'ms-auto' }"
          data-tour="busca"
          @click="emit('buscar')"
        >
          <template #trailing>
            <UKbd value="/" size="sm" variant="subtle" />
          </template>
        </UButton>
        <slot name="esquerda" />
        <UTooltip v-if="temFiltro" :text="t.lista.limparFiltros">
          <UButton color="neutral" variant="ghost" size="sm" icon="i-lucide-filter-x" class="text-error" :aria-label="t.lista.limparFiltros" @click="emit('limparFiltros')" />
        </UTooltip>
      </div>
      <div class="ml-auto flex flex-wrap items-center gap-2">
        <UButton icon="i-lucide-columns-3" color="neutral" variant="ghost" size="sm" :aria-label="t.lista.colunasVisiveis" />
        <UDropdownMenu v-if="menu?.[0]?.length" v-model:open="menuAberto" :items="menu" :content="{ align: 'end' }">
          <UTooltip :text="t.lista.maisOpcoes">
            <UButton
              icon="i-lucide-settings"
              color="neutral"
              :variant="menuAberto ? 'soft' : 'ghost'"
              size="sm"
              class="text-dimmed"
              :ui="{ leadingIcon: `transition-transform duration-200 ${menuAberto ? 'rotate-90' : 'rotate-0'}` }"
              :aria-label="t.lista.maisOpcoes"
            />
          </UTooltip>
        </UDropdownMenu>
        <slot />
        <UButton v-if="rotuloCriar" :label="rotuloCriar" icon="i-lucide-plus" size="sm" data-tour="criar" class="transition-transform hover:-translate-y-0.5" @click="emit('criar')" />
        <UTooltip v-if="slots.filtros" :text="recolhida ? t.lista.expandirFiltros : t.lista.recolherFiltros">
          <UButton color="neutral" variant="ghost" size="sm" :icon="recolhida ? 'i-lucide-chevron-down' : 'i-lucide-chevron-up'" :aria-label="recolhida ? t.lista.expandirFiltros : t.lista.recolherFiltros" @click="recolhida = !recolhida" />
        </UTooltip>
      </div>
    </div>
    <Transition enter-active-class="transition-all duration-150 ease-out" enter-from-class="max-h-0 opacity-0" enter-to-class="max-h-20 opacity-100" leave-active-class="transition-all duration-150" leave-from-class="max-h-20 opacity-100" leave-to-class="max-h-0 opacity-0">
      <div v-if="slots.filtros && !recolhida" class="flex flex-wrap items-center gap-2 overflow-hidden border-b border-default px-3 py-1.5 sm:px-4">
        <slot name="filtros" />
      </div>
    </Transition>
  </div>
</template>
