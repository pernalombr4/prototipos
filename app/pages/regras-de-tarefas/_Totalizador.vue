<script setup lang="ts">
/**
 * PROPOSTA (épico 1). O totalizador no pé da raia do kanban de tarefas.
 *
 * Não é invenção: é o totalizador que o kanban antigo de itens já tem (campo
 * numérico + soma, contagem, média, mínimo ou máximo, 1 por coluna, guardado
 * na visualização), trazido para o kanban das tarefas, que tinha a mesma
 * peça e a perdeu em 31/03/2026. Na tarefa, o campo numérico é Pontos.
 * A moeda do original fica fora: pontos não são dinheiro.
 *
 * Conta o que está carregado na raia, com os filtros da tela, como o original.
 *
 * Começa desligado: quem tem a permissão Configurar das Tarefas Rápidas liga pelo botão "Totalizador" da
 * barra. Só essa pessoa vê a engrenagem; quem não configura vê o total, e nada na coluna desligada.
 */
import type { TarefaRapida } from './mocksPontos'
import type { Textos } from './textosPontos'
import type { ConfigDoTotalizador } from './quadro'
import { totalizadorPadrao } from './quadro'

const props = defineProps<{ t: Textos, tarefas: TarefaRapida[], raia: string, idioma: string, podeConfigurar?: boolean }>()
const config = defineModel<ConfigDoTotalizador>({ required: true })

function valor(c: ConfigDoTotalizador): number | null {
  if (c.operacao === 'count') return props.tarefas.length
  const v = props.tarefas.map(x => x.points)
  if (!v.length) return null
  if (c.operacao === 'sum') return v.reduce((a, b) => a + b, 0)
  if (c.operacao === 'average') return v.reduce((a, b) => a + b, 0) / v.length
  if (c.operacao === 'min') return Math.min(...v)
  return Math.max(...v)
}
function formatar(c: ConfigDoTotalizador) {
  const n = valor(c)
  return n === null ? '--' : n.toLocaleString(props.idioma, { minimumFractionDigits: c.casas, maximumFractionDigits: c.casas })
}
function rotulo(c: ConfigDoTotalizador) {
  return c.rotulo.trim() || `${props.t.totalizador.operacoes[c.operacao]} - ${props.t.camposDaTarefa.pontos}`
}

const aberto = ref(false)
const rascunho = ref<ConfigDoTotalizador>(totalizadorPadrao())
watch(aberto, (v) => { if (v) rascunho.value = { ...config.value } })
const operacoes = computed(() => (['sum', 'count', 'average', 'min', 'max'] as const).map(o => ({ label: props.t.totalizador.operacoes[o], value: o })))
const campos = computed(() => [{ label: props.t.camposDaTarefa.pontos, value: 'points' as const }])
function salvar() {
  config.value = { ...rascunho.value }
  aberto.value = false
}
function redefinir() {
  rascunho.value = totalizadorPadrao()
}
</script>

<template>
  <div v-if="config.ligado || podeConfigurar" class="border-t border-default/60 px-2 py-1.5">
    <div v-if="config.ligado" class="flex items-center gap-2">
      <span v-if="config.mostrarRotulo" class="min-w-0 flex-1 truncate text-xs text-toned">{{ rotulo(config) }}</span>
      <span
        class="text-sm font-semibold tabular-nums text-highlighted"
        :class="config.mostrarRotulo ? '' : 'flex-1'"
        role="status"
        :aria-label="t.totalizador.lido(raia, rotulo(config), formatar(config))"
      >{{ formatar(config) }}</span>
      <UTooltip v-if="podeConfigurar" :text="t.totalizador.configurar">
        <UButton icon="i-lucide-settings-2" color="neutral" variant="ghost" size="xs" :aria-label="t.totalizador.configurarDa(raia)" @click="aberto = true" />
      </UTooltip>
    </div>
    <div v-else class="flex justify-center">
      <UButton :label="t.totalizador.configurar" icon="i-lucide-chart-column" color="neutral" variant="ghost" size="xs" @click="aberto = true" />
    </div>

    <UModal v-model:open="aberto" :title="t.totalizador.titulo" :description="t.totalizador.daRaia(raia)" :ui="{ content: 'max-w-md' }">
      <template #body>
        <div class="space-y-4">
          <USwitch v-model="rascunho.ligado" :label="t.totalizador.habilitar" />
          <template v-if="rascunho.ligado">
            <UFormField :label="t.totalizador.campo">
              <USelect v-model="rascunho.campo" :items="campos" class="w-full" />
            </UFormField>
            <UFormField :label="t.totalizador.operacao">
              <USelect v-model="rascunho.operacao" :items="operacoes" class="w-full" />
            </UFormField>
            <UFormField :label="t.totalizador.casas">
              <UInputNumber v-model="rascunho.casas" :min="0" :max="6" class="w-full" />
            </UFormField>
            <USwitch v-model="rascunho.mostrarRotulo" :label="t.totalizador.mostrarRotulo" />
            <UFormField v-if="rascunho.mostrarRotulo" :label="t.totalizador.rotuloPersonalizado">
              <UInput v-model="rascunho.rotulo" :placeholder="rotulo({ ...rascunho, rotulo: '' })" class="w-full" />
            </UFormField>
            <div class="flex items-center justify-between rounded-lg bg-elevated px-3 py-2">
              <span class="text-xs text-muted">{{ t.totalizador.previa }}<template v-if="rascunho.mostrarRotulo">: {{ rotulo(rascunho) }}</template></span>
              <span class="font-semibold tabular-nums text-highlighted">{{ formatar(rascunho) }}</span>
            </div>
          </template>
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-between">
          <UButton :label="t.totalizador.redefinir" icon="i-lucide-rotate-ccw" color="neutral" variant="ghost" @click="redefinir" />
          <UButton :label="t.salvar" @click="salvar" />
        </div>
      </template>
    </UModal>
  </div>
</template>
