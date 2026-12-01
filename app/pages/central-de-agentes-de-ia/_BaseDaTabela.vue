<script setup lang="ts">
/**
 * Nada aqui é proposta: cópia da base das tabelas de itens e de tarefas do
 * develop (en-space, `EntityRendererPaginator`, lido em 2026-12-01 pela skill
 * investigar-codigo): faixa elevada com a borda de cima e de baixo, "Mostrando
 * 1 a 12 de 12 resultados" à esquerda, itens por página (25, 50, 100, 500) e as
 * páginas com primeira, anterior, próxima e última à direita.
 *
 * É ela que conta os registros da tabela; por isso as barras da Central não
 * levam mais o total.
 */
import type { Textos } from './textos'

/* `embutida`: dentro de painel (cadastro do agente), sem encostar nas bordas da tela. */
const props = defineProps<{ t: Textos, total: number, embutida?: boolean }>()
const pagina = defineModel<number>('pagina', { default: 1 })
const porPagina = defineModel<number>('porPagina', { default: 25 })

const tb = computed(() => props.t.tabela)
const opcoes = computed(() => [25, 50, 100, 500].map(n => ({ value: n, label: tb.value.porPagina(n) })))
const inicio = computed(() => (pagina.value - 1) * porPagina.value + 1)
const fim = computed(() => Math.min(pagina.value * porPagina.value, props.total))
</script>

<template>
  <div
    class="mt-2 flex shrink-0 flex-wrap items-center justify-between gap-3 border-default bg-elevated py-3"
    :class="embutida ? 'rounded-lg border px-3' : '-mx-4 border-y px-3 sm:-mx-6 sm:px-6'"
  >
    <p class="text-sm text-muted">
      {{ total ? tb.mostrando(inicio, fim, total) : tb.nenhum }}
    </p>
    <div class="flex items-center gap-3">
      <USelectMenu v-model="porPagina" :items="opcoes" value-key="value" :search-input="false" class="w-36" :aria-label="tb.rotuloPorPagina" />
      <UPagination
        v-model:page="pagina"
        :total="total"
        :items-per-page="porPagina"
        show-edges
        color="neutral"
        variant="outline"
        active-color="primary"
        active-variant="solid"
      />
    </div>
  </div>
</template>
