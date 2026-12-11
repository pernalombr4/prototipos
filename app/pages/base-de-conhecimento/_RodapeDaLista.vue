<script setup lang="ts">
/**
 * O rodapé das listas novas de Configurações, copiado de Integrações › Credenciais cadastradas no develop
 * (2026-12-09): o total à esquerda, "25 por página" e a navegação de páginas à direita. NADA AQUI É PROPOSTA.
 */
import type { Textos } from './textos'

defineProps<{ t: Textos, total: number, carregando?: boolean }>()
</script>

<template>
  <div class="flex items-center gap-2 rounded-md bg-elevated/40 px-3 py-2 text-xs text-muted">
    <USkeleton v-if="carregando" class="h-3 w-20" />
    <span v-else>{{ total ? t.lista.resultados(total) : t.lista.nenhumResultado }}</span>
    <span class="ml-auto" />
    <USelect :model-value="25" :items="[10, 25, 50, 100].map(n => ({ value: n, label: t.lista.porPagina(n) }))" size="xs" class="w-32" />
    <UButton icon="i-lucide-chevrons-left" color="neutral" variant="outline" size="xs" disabled :aria-label="t.lista.primeira" />
    <UButton icon="i-lucide-chevron-left" color="neutral" variant="outline" size="xs" disabled :aria-label="t.lista.anterior" />
    <UButton label="1" size="xs" />
    <UButton icon="i-lucide-chevron-right" color="neutral" variant="outline" size="xs" disabled :aria-label="t.lista.proxima" />
    <UButton icon="i-lucide-chevrons-right" color="neutral" variant="outline" size="xs" disabled :aria-label="t.lista.ultima" />
  </div>
</template>
