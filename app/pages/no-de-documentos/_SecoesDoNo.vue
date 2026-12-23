<script setup lang="ts" generic="S extends string">
/**
 * As seções colapsáveis do formulário do nó, como as da tarefa no develop: ícone, título, seta e linha entre elas, com os
 * campos em 12 colunas. A seção com erro abre ao salvar.
 */
import { TENTATIVAS } from './variaveis'

const props = defineProps<{ secoes: { value: S, label: string, icon: string }[], padrao: S[], comErro?: S[] }>()
defineSlots<Record<S, () => any>>()

const abertas = ref<string[]>([...props.padrao])
const itens = computed(() => props.secoes.map(s => ({ ...s, slot: s.value })))
watch(inject(TENTATIVAS, ref(0)), () => {
  abertas.value = [...new Set([...abertas.value, ...(props.comErro ?? [])])]
})
</script>

<template>
  <UAccordion
    v-model="abertas"
    type="multiple"
    :items="itens"
    :unmount-on-hide="false"
    class="-mt-3"
    :ui="{ trigger: 'text-sm font-semibold', content: 'overflow-visible data-[state=closed]:overflow-hidden' }"
  >
    <template v-for="s in secoes" :key="s.value" #[s.value]>
      <div class="grid grid-cols-12 gap-x-2 gap-y-5 px-1 pb-5" :data-secao="s.value">
        <slot :name="s.value" />
      </div>
    </template>
  </UAccordion>
</template>
