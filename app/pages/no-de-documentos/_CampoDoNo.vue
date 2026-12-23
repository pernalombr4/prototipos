<script setup lang="ts">
/**
 * O campo dos formulários dos nós, como no develop: o "!" vermelho do obrigatório antes do rótulo, o "?" à direita, a
 * instrução embaixo e a largura inteira ou de metade da linha (`meia`).
 */
import AjudaDoCampo from './_AjudaDoCampo.vue'

defineProps<{ campo: { label: string, ajuda?: string, instrucao?: string }, obrigatorio?: boolean, erro?: string, meia?: boolean }>()
</script>

<template>
  <UFormField
    :help="campo.instrucao || undefined"
    :error="erro"
    :data-erro="!!erro"
    class="col-span-12 min-w-0"
    :class="meia && 'sm:col-span-6'"
    :ui="{ label: 'font-semibold', labelWrapper: 'gap-2', help: 'mt-1 text-xs', error: 'mt-1 text-xs', hint: 'flex shrink-0 items-center gap-2 self-start' }"
  >
    <template #label>
      <span class="flex items-start gap-1.5">
        <span v-if="obrigatorio" class="mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-xs bg-error text-[10px] font-bold leading-none text-inverted" aria-hidden="true">!</span>
        {{ campo.label }}
      </span>
    </template>
    <template #hint>
      <slot name="acoes" />
      <AjudaDoCampo v-if="campo.ajuda" :texto="campo.ajuda" />
    </template>
    <slot />
  </UFormField>
</template>
