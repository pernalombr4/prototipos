<script setup lang="ts">
/**
 * PROPOSTA (rodada 13): o botão que insere uma variável num texto (nome do arquivo, texto do documento, conteúdo da
 * tarefa), para quem não quer arrastar do painel.
 */
import { useVariaveis } from './variaveis'
import type { Variavel } from './variaveis'
import type { Textos } from './textos'

defineProps<{ t: Textos, soIcone?: boolean }>()
const emit = defineEmits<{ escolher: [v: Variavel] }>()
const { grupos, achar } = useVariaveis()
// Solta o botão do UFormField em volta: sem isto, ele herda o contorno de erro do campo.
useFormField()

const opcoes = computed(() => grupos.value
  .map(g => ({ g, lista: g.variaveis.filter(v => ['String', 'Number', 'Date', 'Member'].includes(v.tipo)) }))
  .filter(x => x.lista.length)
  .map(x => [{ type: 'label' as const, label: x.g.nome }, ...x.lista.map(v => ({ value: v.chave, label: v.nome, icon: v.icone, description: v.exemplo || undefined, no: x.g.nome }))]))

function escolher(chave: string) {
  const v = achar(chave)?.variavel
  if (v) emit('escolher', v)
}
</script>

<template>
  <USelectMenu
    :model-value="(undefined as any)"
    :items="opcoes as any"
    value-key="value"
    :filter-fields="['label', 'description', 'no']"
    :search-input="{ placeholder: t.r13.variavel.buscar }"
    :aria-label="t.r13.variavel.inserir"
    :title="t.r13.variavel.inserir"
    icon="i-lucide-braces"
    size="xs"
    variant="subtle"
    :trailing-icon="soIcone ? '' : undefined"
    :ui="{ base: soIcone ? 'w-7 px-0' : '', content: 'w-80 max-h-80', placeholder: 'text-default', value: 'text-default' }"
    :content="{ align: 'end' }"
    @update:model-value="(v: any) => escolher(v)"
  >
    <span v-if="!soIcone" class="text-default">{{ t.r13.variavel.inserir }}</span>
    <span v-else class="sr-only">{{ t.r13.variavel.inserir }}</span>
    <template #empty>{{ t.r13.variavel.nenhuma }}</template>
  </USelectMenu>
</template>
