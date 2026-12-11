<script setup lang="ts">
defineProps<{ texto: string }>()
</script>

<template>
  <UTooltip :text="texto" :content="{ side: 'top' }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
    <UIcon name="i-lucide-circle-help" class="size-4 text-muted" tabindex="0" :aria-label="texto" />
  </UTooltip>
</template>
