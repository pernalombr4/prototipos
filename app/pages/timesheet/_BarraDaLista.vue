<script setup lang="ts">
/**
 * A barra das listas do ENSPACE, a mesma da Central de agentes de IA
 * (central-de-agentes-de-ia/_BarraDaLista.vue, copiada de develop em 2026-12-01:
 * Relatórios, Logs de auditoria e Credenciais). Uma faixa com a borda de baixo,
 * logo abaixo das abas, sem título: à esquerda, o período e os filtros
 * discretos (ghost, sm, text-dimmed); à direita, os ícones e o botão principal
 * pequeno e cheio. Nada aqui é proposta: é a barra do produto, que as 3 abas do
 * timesheet passam a usar (pedido da redatora em 2026-12-01).
 *
 * Medido em develop: faixa `py-2 gap-1.5 border-b border-default`; filtro
 * `UButton` ghost, sm, `text-dimmed`; botão principal `UButton` sm.
 */
defineProps<{ rotulo: string }>()
</script>

<template>
  <div role="toolbar" :aria-label="rotulo" class="shrink-0 border-b border-default">
    <!-- ajuste (2026-12-01): na tela larga, o bloco da direita fica sempre na 1ª linha; quem quebra é o grupo dos filtros -->
    <div class="mx-auto flex w-full max-w-[120rem] flex-wrap items-center justify-between gap-1.5 px-3 py-2 sm:px-5 lg:flex-nowrap lg:px-7">
      <div class="flex min-w-0 flex-wrap items-center gap-1.5 lg:flex-1">
        <slot />
      </div>
      <div class="flex shrink-0 flex-wrap items-center gap-1.5">
        <slot name="direita" />
      </div>
    </div>
  </div>
</template>
