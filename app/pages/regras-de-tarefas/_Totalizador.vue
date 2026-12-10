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
  <footer v-if="calculos.length" class="space-y-1 rounded-b-xl border-t border-default/70 bg-default/60 px-3 py-2 backdrop-blur-sm">
    <div v-for="p in linhas" :key="p.chave" class="flex items-center gap-2">
      <span class="min-w-0 flex-1 text-xs leading-tight text-toned">{{ p.rotulo }}</span>
      <UTooltip :text="p.dica" :content="{ side: 'top' }">
        <span
          class="text-sm font-semibold tabular-nums text-highlighted [animation:entrada_.25s_ease-out_both]"
          tabindex="0"
          role="status"
          :aria-label="tt.totais.lido(raia, p.rotulo, p.texto)"
        >{{ p.texto }}</span>
      </UTooltip>
    </div>
  </footer>
</template>
