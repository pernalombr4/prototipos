<script setup lang="ts">
/**
 * Nada aqui é proposta: cópia do bloco de selecionados da barra da tabela de
 * itens do develop (en-space, `EntityItemsViewManyTable`, lido em 2026-12-01):
 * faixa cinza com "2 Selecionados" em verde, divisória e a ação em lote.
 *
 * PROPOSTA (rodada 7): o slot padrão troca a ação em lote, para a Central
 * levar Ativar, Desativar, Definir dono e Excluir.
 */
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, n: number }>()
const emit = defineEmits<{ remover: [] }>()
const tb = computed(() => props.t.tabela)
</script>

<template>
  <div class="flex items-center justify-center rounded-md bg-muted p-1 animate-[entrada_200ms_ease-out_both]">
    <span class="text-nowrap rounded-md px-1 text-xs font-medium text-success">{{ tb.selecionados(n) }}</span>
    <USeparator orientation="vertical" class="h-5 px-2" />
    <slot>
      <UButton :label="tb.removerSelecionados" icon="i-lucide-trash-2" color="error" variant="soft" size="sm" class="mx-1" @click="emit('remover')" />
    </slot>
  </div>
</template>
