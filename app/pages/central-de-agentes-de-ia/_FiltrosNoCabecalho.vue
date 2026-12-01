<script setup lang="ts">
/**
 * Põe o funil de filtro (_FiltroDaColuna.vue) no cabeçalho de cada coluna da
 * EnTable que vem no slot.
 *
 * Desvio declarado (DECISOES, rodada 7): a EnTable do SDK recebe o rótulo da
 * coluna só como texto e não tem slot de cabeçalho. O produto, nas tabelas de
 * itens e de tarefas, desenha o cabeçalho com o filtro dentro. Para não trocar
 * a tabela do SDK, o funil entra no cabeçalho por Teleport: acha-se o th pelo
 * rótulo e o filtro vai para um span ao lado do texto. Um MutationObserver põe
 * o span de volta se a EnTable redesenhar o cabeçalho.
 */
import type { Textos } from './textos'
import FiltroDaColuna from './_FiltroDaColuna.vue'
import type { DefDeFiltro, ValoresDosFiltros } from './filtroDaColuna'

const props = defineProps<{ t: Textos, defs: DefDeFiltro<never>[] }>()
const valores = defineModel<ValoresDosFiltros>({ required: true })

const raiz = ref<HTMLElement | null>(null)
const alvos = shallowRef<Record<string, HTMLElement>>({})

function ancorar() {
  const el = raiz.value
  if (!el) return
  const novos: Record<string, HTMLElement> = {}
  el.querySelectorAll<HTMLElement>('thead th').forEach((th) => {
    const casca = th.querySelector<HTMLElement>(':scope > div')
    if (!casca) return
    const existente = casca.querySelector<HTMLElement>(':scope > [data-filtro-coluna]')
    const rotulo = (casca.firstElementChild?.matches('button') ? casca.firstElementChild.textContent : casca.textContent)?.trim() ?? ''
    const def = props.defs.find(d => d.label === rotulo || (existente && d.key === existente.dataset.filtroColuna))
    if (!def) return
    let alvo = existente
    if (!alvo || alvo.dataset.filtroColuna !== def.key) {
      alvo?.remove()
      alvo = document.createElement('span')
      alvo.dataset.filtroColuna = def.key
      alvo.className = 'inline-flex shrink-0 items-center'
      casca.appendChild(alvo)
    }
    novos[def.key] = alvo
  })
  const atual = alvos.value
  const mudou = Object.keys(novos).length !== Object.keys(atual).length || Object.entries(novos).some(([k, v]) => atual[k] !== v)
  if (mudou) alvos.value = novos
}

let observador: MutationObserver | null = null
onMounted(() => {
  nextTick(ancorar)
  observador = new MutationObserver(() => ancorar())
  if (raiz.value) observador.observe(raiz.value, { childList: true, subtree: true })
})
onBeforeUnmount(() => observador?.disconnect())
watch(() => props.defs.map(d => d.label).join('|'), () => nextTick(ancorar))

function atualizar(key: string, v: ValoresDosFiltros[string] | undefined) {
  const copia = { ...valores.value }
  if (v) copia[key] = v
  else delete copia[key]
  valores.value = copia
}
</script>

<template>
  <div ref="raiz">
    <slot />
    <template v-for="d in defs" :key="d.key">
      <Teleport v-if="alvos[d.key]" :to="alvos[d.key]">
        <FiltroDaColuna :t="t" :def="d" :model-value="valores[d.key]" @update:model-value="v => atualizar(d.key, v)" />
      </Teleport>
    </template>
  </div>
</template>
