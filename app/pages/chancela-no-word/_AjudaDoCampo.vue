<script setup lang="ts">
/**
 * O "?" ao lado do rótulo do campo, com a explicação no tooltip (o mesmo desenho do "Nome do Nó" do develop).
 * A ajuda diz o que o campo é; a instrução, embaixo do campo, diz como preencher (rodada 6).
 */
defineProps<{ texto: string }>()
</script>

<template>
  <UTooltip :text="texto" :content="{ side: 'top' }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
    <UIcon name="i-lucide-circle-help" class="size-4 cursor-help text-muted" :aria-label="texto" />
  </UTooltip>
</template>
