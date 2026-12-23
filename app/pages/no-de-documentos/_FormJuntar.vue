<script setup lang="ts">
/** PROPOSTA (rodada 13): o corpo do nó Juntar documentos. Arquivos de quaisquer nós anteriores, na ordem do campo, em 1 PDF. */
import type { CampoComErro } from './documento'
import type { Juncao } from './nos'
import type { Textos } from './textos'
import SecoesDoNo from './_SecoesDoNo.vue'
import CampoDoNo from './_CampoDoNo.vue'
import VariaveisDeArquivo from './_VariaveisDeArquivo.vue'
import NomeDoArquivo from './_NomeDoArquivo.vue'

const props = defineProps<{ t: Textos, erros: CampoComErro[] }>()
const c = defineModel<Juncao>({ required: true })

const j = computed(() => props.t.r13.juntar)
const secoes = computed(() => [
  { value: 'documentos' as const, label: j.value.secoes.documentos, icon: 'i-lucide-files' },
  { value: 'arquivo' as const, label: j.value.secoes.arquivo, icon: 'i-lucide-file-output' },
])
const comErro = computed(() => [props.erros.includes('arquivos') && 'documentos' as const, props.erros.includes('nome') && 'arquivo' as const].filter(x => !!x))
</script>

<template>
  <SecoesDoNo :secoes="secoes" :padrao="['documentos', 'arquivo']" :com-erro="comErro">
    <template #documentos>
      <CampoDoNo :campo="j" :erro="erros.includes('arquivos') ? t.r13.erros.arquivos : undefined" obrigatorio>
        <VariaveisDeArquivo v-model="c.files" :t="t" :rotulo="j.label" :invalido="erros.includes('arquivos')" />
      </CampoDoNo>
    </template>
    <template #arquivo>
      <NomeDoArquivo v-model="c.file_name" :t="t" :instrucao="t.r13.gerar.nomeInstrucao" :erro="erros.includes('nome') ? t.r13.erros.nome : undefined" obrigatorio />
    </template>
  </SecoesDoNo>
</template>
