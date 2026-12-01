<script setup lang="ts">
/**
 * Nada aqui é proposta: cópia do filtro de período da barra das tabelas de
 * itens e de tarefas do develop (en-space, `TablesPartsDateRangeFilter` e
 * `SharedDateRangePicker`, lidos em 2026-12-01 pela skill investigar-codigo):
 * botão ghost pequeno, cinza, com o período escrito e o ponto vermelho quando
 * há filtro. O produto abre os períodos prontos ao lado de um calendário; o
 * protótipo traz só os períodos prontos (o calendário não muda a discussão).
 */
import type { Textos } from './textos'
import type { Periodo } from './estado'

const props = defineProps<{ t: Textos }>()
const periodo = defineModel<Periodo>({ default: 'todo' })
const aberto = ref(false)
const tb = computed(() => props.t.tabela)
const opcoes: Periodo[] = ['todo', 'd7', 'd14', 'd30', 'm3', 'm6', 'ano']
function escolher(p: Periodo) {
  periodo.value = p
  aberto.value = false
}
</script>

<template>
  <UPopover v-model:open="aberto" :content="{ align: 'start' }">
    <UButton color="neutral" variant="ghost" size="sm" icon="i-lucide-arrow-left-right" class="cursor-pointer text-dimmed data-[state=open]:bg-elevated" :aria-label="tb.rotuloPeriodo">
      <UChip size="sm" color="error" :show="periodo !== 'todo'" :ui="{ base: '-top-1.75 -right-2.5' }">
        <span class="truncate text-dimmed">{{ tb.periodo[periodo] }}</span>
      </UChip>
    </UButton>
    <template #content>
      <div class="flex flex-col p-1">
        <UButton
          v-for="p in opcoes"
          :key="p"
          :label="tb.periodo[p]"
          color="neutral"
          :variant="periodo === p ? 'soft' : 'ghost'"
          size="sm"
          class="justify-start"
          @click="escolher(p)"
        />
      </div>
    </template>
  </UPopover>
</template>
