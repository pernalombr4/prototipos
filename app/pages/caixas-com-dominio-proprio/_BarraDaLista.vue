<script setup lang="ts">
/**
 * A barra das listas novas de Configurações, copiada de Integrações › Credenciais cadastradas no develop
 * (2026-12-09): busca à esquerda, botão de colunas visíveis e a ação de criar à direita. NADA AQUI É PROPOSTA.
 */
import type { Textos } from './textos'

defineProps<{ t: Textos, placeholder: string, rotuloCriar?: string }>()
const busca = defineModel<string>('busca', { default: '' })
const emit = defineEmits<{ criar: [] }>()
</script>

<template>
  <div class="flex items-center gap-2">
    <UInput v-model="busca" icon="i-lucide-search" :placeholder="placeholder" size="sm" variant="ghost" class="w-72" />
    <span class="ml-auto" />
    <UButton icon="i-lucide-columns-3" color="neutral" variant="ghost" size="sm" :aria-label="t.lista.colunasVisiveis" />
    <slot />
    <UButton v-if="rotuloCriar" :label="rotuloCriar" icon="i-lucide-plus" size="sm" data-tour="criar" class="transition-transform hover:-translate-y-0.5" @click="emit('criar')" />
  </div>
</template>
