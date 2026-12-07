<script setup lang="ts">
/**
 * PROPOSTA (rodada 9): o que a variável dá nos primeiros itens da categoria, para quem configura ver a regra
 * funcionando antes de salvar. Vale para o modelo e para a chancela por variável.
 */
defineProps<{
  titulo: string
  linhas: { ref: string, valor: string, achou: boolean }[]
  /** Texto quando o valor não é o nome de nenhum modelo ou chancela. */
  naoAchou: string
}>()
</script>

<template>
  <div class="rounded-lg border border-default bg-elevated/40 p-3">
    <p class="mb-2 flex items-center gap-2 text-xs font-medium text-toned">
      <UIcon name="i-lucide-list-checks" class="size-3.5" />{{ titulo }}
    </p>
    <ul class="space-y-1.5 text-xs">
      <li v-for="l in linhas" :key="l.ref" class="flex items-center gap-2">
        <span class="w-16 shrink-0 font-mono text-muted">{{ l.ref }}</span>
        <UIcon name="i-lucide-arrow-right" class="size-3 shrink-0 text-dimmed" />
        <span v-if="l.achou" class="flex min-w-0 items-center gap-1.5 text-default">
          <UIcon name="i-lucide-check" class="size-3.5 shrink-0 text-success" /><span class="truncate">{{ l.valor }}</span>
        </span>
        <span v-else class="flex min-w-0 items-center gap-1.5 text-warning">
          <UIcon name="i-lucide-triangle-alert" class="size-3.5 shrink-0" /><span class="truncate">{{ l.valor || '…' }} ({{ naoAchou }})</span>
        </span>
      </li>
    </ul>
  </div>
</template>
