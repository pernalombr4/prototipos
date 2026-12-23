<script setup lang="ts">
/**
 * O campo dos nós do Spaceflow, como é hoje no produto: caixa de texto que aceita digitação e a variável arrastada do
 * painel Variáveis de Entrada. A variável entra como `{{nodes...}}`; o tipo errado é recusado com o aviso do produto.
 *
 * `origem` mostra, embaixo, o nome da variável, o nó e o valor de exemplo (mapa e blocos do texto).
 */
import type { TipoDeVariavel, Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  aceita: 'arquivo' | 'lista' | 'texto' | 'imagem'
  rotulo: string
  /** Troca o valor inteiro, em vez de inserir a variável no meio do texto. */
  substituir?: boolean
  origem?: boolean
  /** Só aceita os campos desta lista (linha do mapa dentro de uma lista). */
  daLista?: string
  /** As listas das repetições em volta: os campos delas também valem. */
  lacos?: () => string[]
  placeholder?: string
  disabled?: boolean
  invalido?: boolean
}>()
const valor = defineModel<string>({ required: true })

const { achar, arrastando } = useVariaveis()
const tv = computed(() => props.t.r13.variavel)
const toast = useToast()
const raiz = ref<HTMLElement | null>(null)

const tipos: Record<typeof props.aceita, TipoDeVariavel[]> = {
  arquivo: ['File'],
  lista: ['List'],
  texto: ['String', 'Number', 'Date', 'Member'],
  imagem: ['File', 'String', 'Member'],
}
const sobre = ref(false)
const recusado = ref(false)

function motivoDaRecusa(v: Variavel): string | null {
  if (props.daLista) return v.lista === props.daLista ? null : tv.value.recusaDeFora
  if (!tipos[props.aceita].includes(v.tipo)) return { arquivo: tv.value.recusaArquivo, lista: tv.value.recusaLista, texto: tv.value.recusaTexto, imagem: tv.value.recusaTexto }[props.aceita]
  if (v.lista && !props.lacos?.().includes(v.lista)) return tv.value.recusaForaDaLista(achar(v.lista)?.variavel.nome ?? '')
  return null
}
function soltar() {
  sobre.value = false
  const v = arrastando.value
  arrastando.value = null
  if (!v || props.disabled) return
  const motivo = motivoDaRecusa(v)
  if (motivo) {
    recusado.value = true
    setTimeout(() => { recusado.value = false }, 2000)
    toast.add({ title: tv.value.recusa, description: motivo, color: 'error', icon: 'i-lucide-circle-alert' })
    return
  }
  const campo = raiz.value?.querySelector('input')
  if (props.substituir || !valor.value) valor.value = v.chave
  else if (campo && document.activeElement === campo) valor.value = valor.value.slice(0, campo.selectionStart ?? 0) + v.chave + valor.value.slice(campo.selectionEnd ?? 0)
  else valor.value = `${valor.value.trimEnd()} ${v.chave}`
  nextTick(() => campo?.focus())
}
function sair(e: DragEvent) {
  if (!raiz.value?.contains(e.relatedTarget as Node)) sobre.value = false
}

const ligada = computed(() => {
  if (!props.origem || !/^\{\{[^}]+\}\}$/.test(valor.value.trim())) return null
  const a = achar(valor.value)
  return a ? { existe: true, texto: [a.variavel.nome, a.grupo.nome, a.variavel.exemplo].filter(Boolean).join(' · ') } : { existe: false, texto: tv.value.naoExiste }
})
</script>

<template>
  <div ref="raiz" class="min-w-0" data-campo-de-variavel>
    <div class="rounded-md transition-colors duration-150" :class="recusado ? 'bg-error/20' : sobre && 'bg-primary/20'" @dragenter.prevent="sobre = !disabled" @dragover.prevent @dragleave="sair" @drop.prevent.stop="soltar">
      <UInput
        v-model="valor"
        :placeholder="placeholder ?? tv.arraste[aceita]"
        :disabled="disabled"
        :aria-label="rotulo"
        :title="valor || undefined"
        :color="invalido ? 'error' : undefined"
        :highlight="invalido"
        class="w-full"
        :ui="{ base: (sobre || recusado) ? 'bg-transparent' : '', trailing: 'pe-1' }"
      >
        <template v-if="valor && !disabled" #trailing>
          <UButton icon="i-lucide-x" size="xs" color="neutral" variant="ghost" :aria-label="`${tv.limpar}: ${rotulo}`" @click="valor = ''" />
        </template>
      </UInput>
    </div>
    <p v-if="ligada" class="mt-1 truncate text-xs" :class="ligada.existe ? 'text-muted' : 'text-error'" :title="ligada.texto">{{ ligada.texto }}</p>
  </div>
</template>
