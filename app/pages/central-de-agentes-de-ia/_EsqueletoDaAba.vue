<script setup lang="ts">
/**
 * PROPOSTA: o estado "carregando" de cada aba, no formato do que vai chegar
 * (pedido da redatora em 2026-12-01: os estados da tela são inicial, cheio,
 * vazio, sem permissão). A barra da lista e os blocos ficam no mesmo lugar do
 * estado cheio, para a tela não pular quando os dados chegam.
 *
 * - Agentes e Manuais: cards;
 * - Conhecimento e Execuções: linhas da tabela;
 * - Políticas: o banner, as sub-abas e a árvore.
 */
const props = defineProps<{ aba: string, rotulo: string }>()

const forma = computed(() => ({
  agentes: 'cartoes',
  playbooks: 'cartoes',
  conhecimento: 'tabela',
  execucoes: 'tabela',
  politicas: 'formulario',
} as Record<string, 'cartoes' | 'tabela' | 'formulario'>)[props.aba] ?? 'tabela')
</script>

<template>
  <div role="status" aria-busy="true" :aria-label="rotulo">
    <span class="sr-only">{{ rotulo }}</span>

    <!-- A barra da lista, com a mesma altura da real -->
    <div v-if="forma !== 'formulario'" class="-mx-4 mb-5 flex items-center gap-1.5 border-b border-default px-3 py-2 sm:-mx-6 sm:px-4">
      <USkeleton class="h-8 w-48" />
      <USkeleton class="h-8 w-28" />
      <USkeleton class="h-8 w-24" />
      <USkeleton v-if="forma === 'cartoes'" class="ml-auto h-8 w-32" />
    </div>

    <!-- Cards: Agentes e Manuais -->
    <div v-if="forma === 'cartoes'" class="space-y-3">
      <USkeleton class="h-4 w-36" />
      <div class="grid grid-cols-[repeat(auto-fill,minmax(19rem,1fr))] gap-4">
        <div v-for="i in 6" :key="i" class="flex flex-col gap-3 rounded-lg border border-default p-4" :style="{ opacity: 1 - i * 0.1 }">
          <div class="flex items-start gap-3">
            <USkeleton class="size-10 shrink-0 rounded-full" />
            <div class="flex-1 space-y-2">
              <USkeleton class="h-4 w-2/3" />
              <USkeleton class="h-3 w-full" />
              <USkeleton class="h-3 w-4/5" />
            </div>
          </div>
          <div class="flex gap-1.5">
            <USkeleton class="h-5 w-16 rounded-full" />
            <USkeleton class="h-5 w-24 rounded-full" />
          </div>
          <div class="flex gap-3 border-t border-default pt-3">
            <USkeleton class="h-3 w-20" />
            <USkeleton class="h-3 w-16" />
          </div>
        </div>
      </div>
    </div>

    <!-- Tabela: Conhecimento e Execuções -->
    <div v-else-if="forma === 'tabela'" class="overflow-hidden rounded-lg border border-default">
      <div class="flex items-center gap-4 border-b border-default bg-elevated/50 px-4 py-3">
        <USkeleton class="h-3 w-8" />
        <USkeleton class="h-3 w-24" />
        <USkeleton class="h-3 w-32" />
        <USkeleton class="h-3 w-20" />
        <USkeleton class="ml-auto h-3 w-16" />
      </div>
      <div v-for="i in 8" :key="i" class="flex items-center gap-4 border-b border-default px-4 py-3.5 last:border-b-0" :style="{ opacity: 1 - i * 0.08 }">
        <USkeleton class="size-6 rounded" />
        <USkeleton class="h-3 w-24" />
        <div class="flex w-56 items-center gap-2">
          <USkeleton class="size-6 shrink-0 rounded-full" />
          <USkeleton class="h-3 flex-1" />
        </div>
        <USkeleton class="h-5 w-20 rounded-full" />
        <USkeleton class="ml-auto h-3 w-12" />
      </div>
    </div>

    <!-- Formulário: Políticas -->
    <div v-else class="space-y-6 pt-4">
      <USkeleton class="h-20 w-full rounded-lg" />
      <div class="flex gap-2">
        <USkeleton class="h-8 w-24 rounded-md" />
        <USkeleton class="h-8 w-28 rounded-md" />
        <USkeleton class="h-8 w-24 rounded-md" />
      </div>
      <div class="max-w-xl space-y-2">
        <USkeleton class="h-4 w-48" />
        <USkeleton class="h-9 w-80" />
      </div>
      <div class="overflow-hidden rounded-lg border border-default">
        <div v-for="i in 5" :key="i" class="flex items-center gap-3 border-b border-default px-4 py-3 last:border-b-0" :style="{ opacity: 1 - i * 0.12 }">
          <USkeleton class="size-4 rounded" />
          <USkeleton class="size-5 rounded" />
          <USkeleton class="h-3 w-40" />
          <USkeleton class="ml-auto h-3 w-24" />
        </div>
      </div>
    </div>
  </div>
</template>
