<script setup lang="ts">
/**
 * PROPOSTA. Escolher o arquivo que o nó HTTP envia: um campo de arquivo do item ou a saída de arquivo de outro nó.
 *
 * Só aparecem variáveis de arquivo (as que o produto marca com dataType File, como `signed_document`). O valor guardado
 * é o caminho da variável, como nos anexos do nó E-mail.
 */
import { variaveisDeArquivo } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, ariaLabel?: string }>()
const valor = defineModel<string | null>({ default: null })

const iconeDo = (mime: string) => mime.startsWith('image/') ? 'i-lucide-file-image' : mime === 'application/pdf' ? 'i-lucide-file-text' : 'i-lucide-file'

const itens = computed(() => (['item', 'nos'] as const).flatMap(g => [
  { type: 'label' as const, label: props.t.proposta.grupos[g] },
  ...variaveisDeArquivo.filter(v => v.grupo === g).map(v => ({ chave: v.chave, label: v.rotulo, icon: iconeDo(v.exemplo.mime) })),
]))
</script>

<template>
  <USelectMenu
    v-model="valor"
    :items="itens"
    value-key="chave"
    :placeholder="t.proposta.escolherArquivo"
    :search-input="{ placeholder: t.modal.buscar }"
    :aria-label="ariaLabel ?? t.proposta.escolherArquivo"
    class="w-full"
    :content="{ align: 'end' }"
    :ui="{ content: 'min-w-80' }"
  >
    <template #empty>{{ t.proposta.semArquivos }}</template>
  </USelectMenu>
</template>
