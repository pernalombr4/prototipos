<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): Instalados e Descobrir, em Skills, Manuais de revisão,
 * Plugins e Conectores.
 *
 * Pedido da redatora em 2026-12-02: "copie o comportamento dos plugins do
 * claude". No Claude, Customize > Plugins abre o que está instalado, e a aba
 * Discover mostra o catálogo oficial, de onde cada plugin entra com "Add". Nada
 * vem instalado. Aqui, o catálogo é o que o ENSPACE oferece.
 */
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, instalados: number, descobrir: number }>()
const visao = defineModel<'instalados' | 'descobrir'>({ required: true })
const pl = computed(() => props.t.plugins)
const itens = computed(() => (['instalados', 'descobrir'] as const).map(v => ({
  value: v,
  label: pl.value.visoes[v]!,
  icon: v === 'instalados' ? 'i-lucide-circle-check' : 'i-lucide-compass',
  badge: { label: String(v === 'instalados' ? props.instalados : props.descobrir), color: 'neutral' as const, variant: 'subtle' as const },
  ajuda: pl.value.visoesAjuda[v]!,
})))
</script>

<template>
  <UTabs v-model="visao" :items="itens" :content="false" variant="pill" color="neutral" size="xs" class="w-fit">
    <template #default="{ item }">
      <UTooltip :text="item.ajuda" :content="{ side: 'bottom', sideOffset: 8 }" :ui="{ content: 'max-w-xs h-auto whitespace-normal py-1.5', text: 'whitespace-normal' }">
        <span>{{ item.label }}</span>
      </UTooltip>
    </template>
  </UTabs>
</template>
