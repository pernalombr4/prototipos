<script setup lang="ts">
/** PROPOSTA (rodadas 13 e 26): o corpo do nó Juntar documentos. Arquivos enviados aqui ou recebidos do fluxo, na ordem da lista, em 1 PDF. */
import type { CampoComErro } from './documento'
import type { Juncao } from './nos'
import type { Textos } from './textos'
import SecoesDoNo from './_SecoesDoNo.vue'
import CampoDoNo from './_CampoDoNo.vue'
import EnvioDeArquivo from './_EnvioDeArquivo.vue'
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
      <CampoDoNo :campo="j" :erro="erros.includes('arquivos') ? t.r13.erros.arquivos : undefined" obrigatorio data-juntar>
        <EnvioDeArquivo v-model="c.files" :t="t" :max="20" accept=".pdf,.docx,.doc,.odt,.rtf" :descricao="t.r13.carimbar.documento.formatos" :recusada="t.r13.carimbar.documento.recusado" :invalido="erros.includes('arquivos')" com-variaveis />
      </CampoDoNo>
    </template>
    <template #arquivo>
      <NomeDoArquivo v-model="c.file_name" :t="t" :instrucao="t.r13.gerar.nomeInstrucao" :erro="erros.includes('nome') ? t.r13.erros.nome : undefined" obrigatorio />
    </template>
  </SecoesDoNo>
</template>
