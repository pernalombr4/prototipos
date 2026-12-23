<script setup lang="ts">
/**
 * O que os campos dos nós fazem hoje com a variável arrastada do painel: o fundo muda de cor enquanto ela passa por cima, e
 * o tipo errado é recusado com o aviso do produto.
 */
import type { Aceita, ListaRecusada, TipoDeVariavel, Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  aceita: Aceita
  /** Só aceita os campos desta lista (linha do mapa dentro de uma lista). */
  daLista?: string
  /** As listas das repetições em volta: os campos delas também valem. */
  lacos?: () => string[]
  listaRecusada?: ListaRecusada
  disabled?: boolean
}>()
const emit = defineEmits<{ soltar: [v: Variavel] }>()

const { achar, arrastando } = useVariaveis()
const tv = computed(() => props.t.r13.variavel)
const toast = useToast()
const raiz = ref<HTMLElement | null>(null)
const sobre = ref(false)
const recusado = ref(false)

const tipos: Record<Aceita, TipoDeVariavel[]> = {
  arquivo: ['File'],
  lista: ['List'],
  texto: ['String', 'Number', 'Date', 'Member'],
  numero: ['Number'],
  data: ['Date'],
  item: ['Item'],
  membro: ['String', 'Member'],
}

function motivoDaRecusa(v: Variavel): string | null {
  if (props.daLista) return v.lista === props.daLista ? null : tv.value.recusaDeFora
  if (!tipos[props.aceita].includes(v.tipo)) return tv.value.recusas[props.aceita]
  if (v.lista && !props.lacos?.().includes(v.lista)) return tv.value[props.lacos ? 'recusaForaDaLista' : 'recusaCampoDeLista'](achar(v.lista)?.variavel.nome ?? '')
  return null
}
function soltar(e: DragEvent) {
  sobre.value = false
  const v = arrastando.value
  if (!v) return
  e.preventDefault()
  e.stopPropagation()
  arrastando.value = null
  if (props.disabled) return
  const motivo = motivoDaRecusa(v)
  if (!motivo) return emit('soltar', v)
  const lista = v.tipo === 'List' ? v : v.lista ? achar(v.lista)?.variavel : undefined
  recusado.value = true
  setTimeout(() => { recusado.value = false }, 2000)
  toast.add({ title: tv.value.recusa, description: motivo, ...(lista && props.listaRecusada?.(lista)), color: 'error', icon: 'i-lucide-circle-alert' })
}
function sair(e: DragEvent) {
  if (!raiz.value?.contains(e.relatedTarget as Node)) sobre.value = false
}
</script>

<template>
  <div
    ref="raiz"
    class="rounded-md transition-colors duration-150"
    :class="recusado ? 'bg-error/20' : sobre && 'bg-primary/20'"
    @dragenter.prevent="sobre = !disabled && !!arrastando"
    @dragover.prevent
    @dragleave="sair"
    @drop.capture="soltar"
  >
    <slot :destaque="sobre || recusado" />
  </div>
</template>
