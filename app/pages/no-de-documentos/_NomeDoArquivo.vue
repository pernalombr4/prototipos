<script setup lang="ts">
/** O nome do arquivo gerado, com as variáveis pelo nome, o botão de inserir e o exemplo pronto embaixo. */
import { preencher, useVariaveis } from './variaveis'
import type { Textos } from './textos'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import TextoComVariaveis from './_TextoComVariaveis.vue'

const props = defineProps<{ t: Textos, extensao: string, instrucao: string, erro?: string, obrigatorio?: boolean, placeholder?: string }>()
const nome = defineModel<string>({ required: true })

const { grupos } = useVariaveis()
const exemplo = computed(() => preencher(nome.value, grupos.value.flatMap(g => g.variaveis)))
</script>

<template>
  <UFormField :label="t.proposta.nome.label" :error="erro" :data-erro="!!erro" :required="obrigatorio">
    <template #hint><AjudaDoCampo :texto="t.proposta.ajudas.nome" /></template>
    <TextoComVariaveis v-model="nome" :t="t" :rotulo="t.proposta.nome.label" :invalido="!!erro" :placeholder="placeholder" />
    <template #help>
      <span>{{ instrucao }}</span>
      <span v-if="exemplo" class="mt-1 flex min-w-0 gap-1 text-xs"><span class="shrink-0">{{ t.r13.gerar.nomeExemplo }}</span><span class="truncate font-medium text-default" data-exemplo-do-nome>{{ exemplo }}.{{ extensao }}</span></span>
    </template>
  </UFormField>
</template>
