<script setup lang="ts">
/** O seletor dos formulários dos nós, como no develop: busca, limpar e a variável arrastada, que entra como a opção escolhida. */
import type { Aceita, Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import AreaDeSoltar from './_AreaDeSoltar.vue'

type Valor = string | number
const props = defineProps<{ t: Textos, items: { value: Valor, label: string, icon?: string, description?: string }[], aceita: Aceita, rotulo: string, multiple?: boolean, semVariavel?: boolean, placeholder?: string, invalido?: boolean }>()
const valor = defineModel<Valor | Valor[] | null>({ required: true })

const { achar } = useVariaveis()
const escolhidos = computed(() => [valor.value ?? []].flat())
const opcoes = computed(() => [
  ...props.items,
  ...escolhidos.value.filter(v => !props.items.some(i => i.value === v)).map(v => ({ value: v, label: achar(String(v))?.variavel.nome ?? String(v), icon: 'i-lucide-braces' })),
])
function receber(v: Variavel) {
  valor.value = props.multiple ? [...new Set([...escolhidos.value, v.chave])] : v.chave
}
</script>

<template>
  <AreaDeSoltar v-slot="{ destaque }" :t="t" :aceita="aceita" :disabled="semVariavel" @soltar="receber">
    <USelectMenu
      :model-value="(multiple ? escolhidos : valor || undefined) as any"
      :items="opcoes"
      value-key="value"
      :multiple="multiple"
      clear
      :placeholder="placeholder ?? t.r13.aprovacao.hoje.selecione"
      :color="invalido ? 'error' : undefined"
      :highlight="invalido"
      :aria-label="rotulo"
      class="w-full"
      :ui="{ base: destaque ? 'bg-transparent' : '' }"
      @update:model-value="(v: any) => valor = v ?? (multiple ? [] : null)"
    />
  </AreaDeSoltar>
</template>
