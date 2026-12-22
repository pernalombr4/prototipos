<script setup lang="ts">
/** PROPOSTA (rodada 13): 1 linha de texto com variáveis do fluxo, que aparecem pelo nome, e o botão de inserir. */
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import InserirVariavel from './_InserirVariavel.vue'
import type { Variavel } from './variaveis'

defineProps<{ t: Textos, rotulo: string, invalido?: boolean, placeholder?: string }>()
const nome = defineModel<string>({ required: true })

const { grupos, achar, arrastando } = useVariaveis()
const campo = ref<HTMLElement | null>(null)

/** O texto vira partes: o que a pessoa digita e as variáveis, que aparecem pelo nome. */
const partes = computed(() => nome.value.split(/(\{\{\s*nodes\.[^}]+\}\})/).filter(Boolean).map(p => ({ texto: p, variavel: /^\{\{/.test(p) ? achar(p)?.variavel.nome ?? p : null })))

function lerDoCampo() {
  const texto = [...(campo.value?.childNodes ?? [])].map(n => (n as HTMLElement).dataset?.chave ?? n.textContent ?? '').join('')
  escrevendo = true
  nome.value = texto.replace(/\u00a0/g, ' ').replace(/\n/g, '')
}
let escrevendo = false
function desenhar() {
  const el = campo.value
  if (!el) return
  el.replaceChildren(...partes.value.map((p) => {
    if (!p.variavel) return document.createTextNode(p.texto)
    const s = document.createElement('span')
    s.className = 'variavel-no-texto'
    s.contentEditable = 'false'
    s.dataset.chave = p.texto
    s.title = p.texto
    s.textContent = p.variavel
    return s
  }))
}
onMounted(desenhar)
watch([nome, grupos], () => {
  if (escrevendo) escrevendo = false
  else desenhar()
}, { flush: 'post' })

function inserir(v: Variavel) {
  if (['File', 'Item', 'List'].includes(v.tipo)) return
  nome.value = `${nome.value.trimEnd()} ${v.chave}`.trim()
}
function soltar() {
  const v = arrastando.value
  arrastando.value = null
  if (v) inserir(v)
}
const cabe = computed(() => !!arrastando.value && !['File', 'Item', 'List'].includes(arrastando.value.tipo))
</script>

<template>
  <div class="flex items-start gap-2">
    <div
      class="relative flex min-h-8 min-w-0 flex-1 items-center rounded-md bg-default px-2.5 py-1.5 text-sm ring ring-inset transition-shadow focus-within:ring-2 focus-within:ring-primary"
      :class="[invalido ? 'ring-error' : cabe ? 'bg-primary/5 ring-primary/50' : 'ring-accented']"
      @dragover.prevent
      @drop.prevent.stop="soltar"
    >
      <span v-if="!nome" class="pointer-events-none absolute text-dimmed">{{ placeholder }}</span>
      <div ref="campo" contenteditable="true" role="textbox" :aria-label="rotulo" class="min-h-5 w-full whitespace-pre-wrap break-words leading-6 outline-none" @input="lerDoCampo" @keydown.enter.prevent />
    </div>
    <InserirVariavel :t="t" class="mt-0.5" @escolher="inserir" />
  </div>
</template>
