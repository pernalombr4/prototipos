<script setup lang="ts">
/**
 * A barra das listas do ENSPACE, copiada de develop em 2026-12-01 (Relatórios,
 * Logs de auditoria e Credenciais, /workspaces/teste-ux/...): uma faixa com a
 * borda de baixo, sem título (a trilha e a aba já dizem onde se está). À
 * esquerda, a busca suave de 192 px e os filtros discretos; à direita, os
 * ícones e o botão principal pequeno. Nada aqui é proposta: é a barra do
 * produto, que as abas da Central passam a usar (pedido da redatora na rodada 4).
 *
 * Medido em develop: faixa `px-3 sm:px-4 py-2 gap-1.5 border-b border-default`;
 * busca `UInput` soft, sm, `w-48`; filtro `UButton` ghost, sm, `text-dimmed`;
 * botão principal `UButton` sm.
 */
defineProps<{ rotulo: string }>()
</script>

<template>
  <div
    role="toolbar"
    :aria-label="rotulo"
    class="-mx-4 mb-5 flex shrink-0 flex-wrap items-center justify-between gap-1.5 border-b border-default px-3 py-2 sm:-mx-6 sm:px-4"
  >
    <div class="flex min-w-0 flex-wrap items-center gap-1.5">
      <slot />
    </div>
    <div class="flex shrink-0 flex-wrap items-center gap-1.5">
      <slot name="direita" />
    </div>
  </div>
</template>
