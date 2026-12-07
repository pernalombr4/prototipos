<script setup lang="ts">
/**
 * Cópia do develop via protótipo `nos-de-dados-do-spaceflow` (`_AjudaDoCampo.vue`), em 2026-12-05.
 * NADA AQUI É PROPOSTA.
 *
 * O "?" ao lado do rótulo do campo, com a explicação no tooltip (o mesmo desenho do "Nome do Nó" do develop).
 * É um botão, para o tooltip abrir pelo teclado (Tab) e no toque, e o leitor de tela lê o texto da ajuda.
 */
defineProps<{ texto: string }>()
</script>

<template>
  <UTooltip :text="texto" :content="{ side: 'top' }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
    <UButton icon="i-lucide-circle-help" color="neutral" variant="link" size="xs" class="cursor-help p-0 text-muted" :aria-label="texto" />
  </UTooltip>
</template>
