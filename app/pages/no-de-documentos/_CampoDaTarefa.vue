<script setup lang="ts">
/** O campo dos modais de tarefa do Spaceflow, como no develop: o "!" vermelho do obrigatório antes do rótulo e o "?" à direita. */
import AjudaDoCampo from './_AjudaDoCampo.vue'

defineProps<{ campo: { label: string, ajuda: string, instrucao?: string }, obrigatorio?: boolean, erro?: string }>()
</script>

<template>
  <UFormField :help="campo.instrucao || undefined" :error="erro" :data-erro="!!erro">
    <template #label>
      <span class="flex items-center gap-1.5">
        <span v-if="obrigatorio" class="flex size-4 items-center justify-center rounded bg-error/15 text-xs font-bold text-error" aria-hidden="true">!</span>
        {{ campo.label }}
      </span>
    </template>
    <template #hint><AjudaDoCampo :texto="campo.ajuda" /></template>
    <slot />
  </UFormField>
</template>
