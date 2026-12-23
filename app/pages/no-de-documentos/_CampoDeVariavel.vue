<script setup lang="ts">
/**
 * O campo de texto dos nós do Spaceflow, como é hoje no produto: aceita digitação e a variável arrastada do painel
 * Variáveis de Entrada, que entra como `{{nodes...}}`.
 *
 * `origem` mostra, embaixo, o nome da variável, o nó e o valor de exemplo (mapa e blocos do texto).
 */
import type { Aceita, ListaRecusada, Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import AreaDeSoltar from './_AreaDeSoltar.vue'

const props = defineProps<{
  t: Textos
  aceita: Aceita
  rotulo: string
  /** Troca o valor inteiro, em vez de inserir a variável no meio do texto. */
  substituir?: boolean
  origem?: boolean
  daLista?: string
  lacos?: () => string[]
  listaRecusada?: ListaRecusada
  placeholder?: string
  disabled?: boolean
  invalido?: boolean
}>()
const valor = defineModel<string>({ required: true })

const { achar } = useVariaveis()
const tv = computed(() => props.t.r13.variavel)
const raiz = ref<HTMLElement | null>(null)

function receber(v: Variavel) {
  const campo = raiz.value?.querySelector('input')
  if (props.substituir || !valor.value) valor.value = v.chave
  else if (campo && document.activeElement === campo) valor.value = valor.value.slice(0, campo.selectionStart ?? 0) + v.chave + valor.value.slice(campo.selectionEnd ?? 0)
  else valor.value = `${valor.value.trimEnd()} ${v.chave}`
  nextTick(() => campo?.focus())
}

const ligada = computed(() => {
  if (!props.origem || !/^\{\{[^}]+\}\}$/.test(valor.value.trim())) return null
  const a = achar(valor.value)
  return a ? { existe: true, texto: [a.variavel.nome, a.grupo.nome, a.variavel.exemplo].filter(Boolean).join(' · ') } : { existe: false, texto: tv.value.naoExiste }
})
</script>

<template>
  <div ref="raiz" class="min-w-0" data-campo-de-variavel>
    <AreaDeSoltar v-slot="{ destaque }" :t="t" :aceita="aceita" :da-lista="daLista" :lacos="lacos" :lista-recusada="listaRecusada" :disabled="disabled" @soltar="receber">
      <UInput
        v-model="valor"
        :placeholder="placeholder ?? tv.arraste[aceita as keyof typeof tv.arraste]"
        :disabled="disabled"
        :aria-label="rotulo"
        :title="valor || undefined"
        :color="invalido ? 'error' : undefined"
        :highlight="invalido"
        class="w-full"
        :ui="{ base: destaque ? 'bg-transparent' : '', trailing: 'pe-1' }"
      >
        <template v-if="valor && !disabled" #trailing>
          <UButton icon="i-lucide-x" size="xs" color="neutral" variant="ghost" :aria-label="`${tv.limpar}: ${rotulo}`" @click="valor = ''" />
        </template>
      </UInput>
    </AreaDeSoltar>
    <p v-if="ligada" class="mt-1 truncate text-xs" :class="ligada.existe ? 'text-muted' : 'text-error'" :title="ligada.texto">{{ ligada.texto }}</p>
  </div>
</template>
