<script setup lang="ts">
/**
 * ANDAIME (rodada 27): o contorno pontilhado e a etiqueta do que é novo fora do canvas, com o visual da marca dos nós. Só orienta a
 * leitura do protótipo: não vai para o produto, e o botão "Marcar o que é novo" a desliga. O elemento marcado precisa de `relative`.
 */
defineProps<{ rotulo: string, /** Sem o texto, só o contorno: o menu recolhido. */ semRotulo?: boolean, /** Onde a etiqueta fica no contorno. */ lugar?: string, icone?: string }>()
</script>

<template>
  <span class="pointer-events-none absolute z-10 m-0 rounded-lg border-2 border-dashed border-info" data-marca>
    <span v-if="!semRotulo" class="absolute flex items-center gap-1 whitespace-nowrap rounded-md bg-info px-1.5 py-0.5 text-[10px] font-semibold uppercase leading-tight tracking-wide text-inverted shadow-sm" :class="lugar ?? 'right-1 top-1/2 -translate-y-1/2'">
      <UIcon :name="icone ?? 'i-lucide-arrow-left'" class="size-3" />{{ rotulo }}
    </span>
  </span>
</template>
