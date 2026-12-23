<script setup lang="ts">
/**
 * O campo de variáveis de arquivo dos nós, como o "Anexos" do nó E-mail e o "Documento" do nó Assinatura no develop: cada
 * variável arrastada vira uma etiqueta, na ordem em que entrou. Só aceita variável; texto digitado é recusado.
 */
import type { Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import AreaDeSoltar from './_AreaDeSoltar.vue'

const props = defineProps<{ t: Textos, rotulo: string, max?: number, invalido?: boolean }>()
const chaves = defineModel<string[]>({ required: true })

const { achar } = useVariaveis()
const tv = computed(() => props.t.r13.variavel)
const toast = useToast()

function receber(v: Variavel) {
  if (props.max === 1) chaves.value = [v.chave]
  else if (!chaves.value.includes(v.chave)) chaves.value = [...chaves.value, v.chave]
}
function atualizar(novas: string[]) {
  const validas = novas.filter(x => /^\{\{[^}]+\}\}$/.test(x.trim()))
  if (validas.length < novas.length) toast.add({ title: tv.value.recusa, description: tv.value.recusas.arquivo, color: 'error', icon: 'i-lucide-circle-alert' })
  chaves.value = props.max ? validas.slice(-props.max) : validas
}
function nomeDe(chave: string) {
  const a = achar(chave)
  return a ? [a.variavel.nome, a.grupo.nome, a.variavel.exemplo].filter(Boolean).join(' · ') : tv.value.naoExiste
}
</script>

<template>
  <AreaDeSoltar v-slot="{ destaque }" :t="t" aceita="arquivo" data-variaveis-de-arquivo @soltar="receber">
    <UInputTags
      :model-value="chaves"
      :aria-label="rotulo"
      add-on-paste
      add-on-blur
      :duplicate="false"
      delete-icon="i-lucide-x"
      :color="invalido ? 'error' : undefined"
      :highlight="invalido"
      class="w-full"
      :ui="{ root: ['pe-7', destaque ? 'bg-transparent' : ''].join(' '), item: 'min-w-0 max-w-full', itemText: 'truncate' }"
      @update:model-value="(v: any) => atualizar(v)"
    >
      <template #item-text="{ item }">
        <span :title="nomeDe(String(item))" :class="!achar(String(item)) && 'text-error'">{{ item }}</span>
      </template>
      <span v-if="chaves.length" class="pointer-events-none absolute right-2.5 top-1.5 text-sm tabular-nums text-muted">{{ chaves.length }}</span>
    </UInputTags>
  </AreaDeSoltar>
</template>
