<script setup lang="ts">
/** PROPOSTA (rodada 13): o corpo do nó Juntar documentos. Arquivos de quaisquer nós anteriores, na ordem da lista, em 1 PDF. */
import type { CampoComErro } from './documento'
import type { Juncao } from './nos'
import type { Textos } from './textos'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import ListaDeArquivos from './_ListaDeArquivos.vue'
import NomeDoArquivo from './_NomeDoArquivo.vue'

defineProps<{ t: Textos, erros: CampoComErro[] }>()
const c = defineModel<Juncao>({ required: true })
</script>

<template>
  <div class="space-y-7">
    <section class="space-y-4">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.r13.juntar.secoes.documentos }}</h3>
      <UFormField :label="t.r13.juntar.label" :help="t.r13.juntar.instrucao" :error="erros.includes('arquivos') ? t.r13.erros.arquivos : undefined" :data-erro="erros.includes('arquivos')" required>
        <template #hint><AjudaDoCampo :texto="t.r13.juntar.ajuda" /></template>
        <ListaDeArquivos v-model="c.files" :t="t" numerada :invalido="erros.includes('arquivos')" />
      </UFormField>
    </section>
    <USeparator />
    <section class="space-y-4">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.r13.juntar.secoes.arquivo }}</h3>
      <NomeDoArquivo v-model="c.file_name" :t="t" extensao="pdf" :instrucao="t.r13.gerar.nomeInstrucao" :placeholder="t.r13.gerar.nomePlaceholder" :erro="erros.includes('nome') ? t.r13.erros.nome : undefined" obrigatorio />
    </section>
  </div>
</template>
