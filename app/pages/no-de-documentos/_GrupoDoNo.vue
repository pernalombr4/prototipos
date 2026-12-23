<script setup lang="ts">
/** O campo do tipo grupo dos nós, como no develop: o rótulo em cima e os campos de 12 colunas dentro de um cartão. */
import AjudaDoCampo from './_AjudaDoCampo.vue'

defineProps<{ campo: { label: string, ajuda?: string } }>()
</script>

<template>
  <div class="col-span-12" role="group" :aria-label="campo.label">
    <div class="mb-1 flex items-center justify-between gap-2">
      <span class="text-sm font-semibold text-default">{{ campo.label }}</span>
      <AjudaDoCampo v-if="campo.ajuda" :texto="campo.ajuda" />
    </div>
    <UCard variant="outline" class="overflow-clip">
      <div class="grid grid-cols-12 gap-x-2 gap-y-5">
        <slot />
      </div>
    </UCard>
  </div>
</template>
