<script setup lang="ts">
/**
 * PROPOSTA. O selo de pontos da tarefa, com a explicação no tooltip.
 *
 * Épico 1: o número. Épico 2: o tooltip diz como o número saiu, a partir da
 * memória gravada na criação ("11 pontos: base 1, Tier: VIP 3 +3, ...").
 * Sem as regras (andaime), o tooltip diz só o total.
 */
import type { TarefaRapida } from './mocksPontos'
import type { Textos } from './textosPontos'
import { explicacao } from './rotulos'

const props = defineProps<{
  t: Textos
  tarefa: Pick<TarefaRapida, 'points' | 'pontuacao'>
  comRegras: boolean
  tamanho?: 'sm' | 'md'
}>()

const texto = computed(() => props.comRegras ? explicacao(props.tarefa, props.t) : props.t.pontos(props.tarefa.points))
</script>

<template>
  <UTooltip :text="texto" :content="{ side: 'top' }" :ui="{ content: 'max-w-80 h-auto whitespace-normal py-1.5', text: 'whitespace-normal' }">
    <UBadge
      :size="tamanho ?? 'sm'"
      color="neutral"
      variant="outline"
      icon="i-lucide-star"
      :label="String(tarefa.points)"
      class="relative z-10 cursor-help tabular-nums"
      tabindex="0"
      :aria-label="texto"
    />
  </UTooltip>
</template>
