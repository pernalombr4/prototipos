<script setup lang="ts">
/** O nome do arquivo gerado: texto livre, variáveis arrastadas ou os 2. */
import type { Textos } from './textos'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import CampoDeVariavel from './_CampoDeVariavel.vue'

defineProps<{ t: Textos, instrucao: string, erro?: string, obrigatorio?: boolean }>()
const nome = defineModel<string>({ required: true })
</script>

<template>
  <UFormField :label="t.proposta.nome.label" :help="instrucao" :error="erro" :data-erro="!!erro" :required="obrigatorio">
    <template #hint><AjudaDoCampo :texto="t.proposta.ajudas.nome" /></template>
    <CampoDeVariavel v-model="nome" :t="t" aceita="texto" :rotulo="t.proposta.nome.label" :invalido="!!erro" :placeholder="t.r13.gerar.nomePlaceholder" />
  </UFormField>
</template>
