<script setup lang="ts">
/**
 * PROPOSTA (épico 1). O pé da raia do kanban de tarefas, com os cálculos do quadro.
 *
 * Desde 2026-12-10 segue o protótipo totalizadores: 1 configuração para o quadro inteiro (até 3 cálculos),
 * feita no botão "Totalizador" da barra; sem engrenagem nem configuração por coluna. O número cobre todas as
 * tarefas da raia que passam no filtro e na pesquisa: no produto, a análise de tarefas (soma de pontos por
 * status) devolve o valor.
 */
import type { TarefaRapida } from './mocksPontos'
import type { CalculoDoQuadro, Campo } from '../totalizadores/mocks'
import { calcular, formatar } from '../totalizadores/totais'
import { textos as textosTotais } from '../totalizadores/textos'

const props = defineProps<{ calculos: CalculoDoQuadro[], tarefas: TarefaRapida[], raia: string, idioma: string, rotuloDosPontos: string }>()
const tt = useTextos(textosTotais)

const PONTOS: Campo = { path: 'points', label: 'pontos', tipo: 'numero', formato: 'decimal', casas: 0 }

const linhas = computed(() => props.calculos.map((k) => {
  const r = calcular(props.tarefas as unknown as Record<string, unknown>[], PONTOS, k.operacao)
  return {
    chave: k.operacao,
    rotulo: tt.value.totais.rotulo(tt.value.totais.operacoes[k.operacao], props.rotuloDosPontos),
    texto: formatar(r, PONTOS, k.operacao, props.idioma),
    dica: tt.value.totais.base(tt.value.totais.operacoes[k.operacao], r.base),
  }
}))
</script>

<template>
  <footer v-if="calculos.length" class="mx-3 space-y-1.5 border-t border-accented py-2.5">
    <div v-for="p in linhas" :key="p.chave" class="flex items-baseline gap-2">
      <UTooltip :text="p.rotulo" :content="{ side: 'top' }">
        <span class="min-w-0 flex-1 truncate text-xs text-muted">{{ p.rotulo }}</span>
      </UTooltip>
      <UTooltip :text="p.dica" :content="{ side: 'top' }">
        <span
          class="text-sm font-medium tabular-nums text-highlighted [animation:entrada_.25s_ease-out_both]"
          tabindex="0"
          role="status"
          :aria-label="tt.totais.lido(raia, p.rotulo, p.texto)"
        >{{ p.texto }}</span>
      </UTooltip>
    </div>
  </footer>
</template>
