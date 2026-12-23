<script setup lang="ts">
/** O nome do arquivo gerado: texto livre, variáveis arrastadas ou os 2. */
import type { Textos } from './textos'
import CampoDoNo from './_CampoDoNo.vue'
import CampoDeVariavel from './_CampoDeVariavel.vue'

defineProps<{ t: Textos, instrucao: string, erro?: string, obrigatorio?: boolean }>()
const nome = defineModel<string>({ required: true })
</script>

<template>
  <CampoDoNo :campo="{ label: t.proposta.nome.label, ajuda: t.proposta.ajudas.nome, instrucao }" :erro="erro" :obrigatorio="obrigatorio">
    <CampoDeVariavel v-model="nome" :t="t" aceita="texto" :rotulo="t.proposta.nome.label" :invalido="!!erro" :placeholder="t.r13.gerar.nomePlaceholder" />
  </CampoDoNo>
</template>
