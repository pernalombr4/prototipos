<script setup lang="ts">
/**
 * PROPOSTA (rodada 2): o conhecimento do workspace, que todos os agentes
 * consultam. Aba do topo, ao lado de Agentes. Cada agente desliga o uso no
 * próprio cadastro (Editor > Conhecimento).
 *
 * Rodada 6 (correção da redatora em 2026-12-01): o aviso de que os documentos
 * valem para todos os agentes fica no topo, antes do envio; a barra perde a
 * contagem (o rodapé da tabela já conta) e o número de agentes que usam; as
 * notas de baixo da tabela saem.
 *
 * Não é a "Knowledge Base" do menu do membro, que em develop é a busca de
 * perguntas e respostas (evidencias/develop-12-knowledge-base.jpg).
 */
import type { Textos } from './textos'
import TabelaDeDocumentos from './_TabelaDeDocumentos.vue'
import NovoDocumento from './_NovoDocumento.vue'
import BarraDaLista from './_BarraDaLista.vue'
import PeriodoDaLista from './_PeriodoDaLista.vue'
import SelecionadosDaLista from './_SelecionadosDaLista.vue'
import { EU, type ArquivoDeReferencia } from './mocks'
import { noPeriodo, useArquivos, useTela, type Periodo } from './estado'

const props = defineProps<{ t: Textos }>()
const arquivos = useArquivos()
const toast = useToast()
const k = computed(() => props.t.conhecimento)
const w = computed(() => props.t.conhecimentoDoWorkspace)

const busca = ref('')
const periodo = ref<Periodo>('todo')
const tela = useTela()
const doWorkspace = computed(() => tela.value.dados === 'vazio' ? [] : arquivos.value.filter(d => d.escopo === 'workspace'))
const filtrados = computed(() => {
  const b = busca.value.trim().toLowerCase()
  return doWorkspace.value.filter(d => (!b || d.nome.toLowerCase().includes(b)) && noPeriodo(d.enviadoEm, periodo.value))
})
const selecionados = ref<ArquivoDeReferencia[]>([])

const exemplo: ArquivoDeReferencia = {
  id: 'w9', nome: 'Código de conduta.pdf', tipo: 'pdf', escopo: 'workspace', fixado: false, tamanho: 220, paginas: 18, tokens: 14, enviadoEm: '2026-11-16', enviadoPor: EU, versao: 1,
}
function criado(d: ArquivoDeReferencia) {
  arquivos.value.push(d)
}
function remover(id: string) {
  const d = arquivos.value.find(x => x.id === id)!
  arquivos.value = arquivos.value.filter(x => x.id !== id)
  toast.add({ title: k.value.removido(d.nome), icon: 'i-lucide-trash-2', color: 'neutral' })
}
function removerSelecionados() {
  const n = selecionados.value.length
  arquivos.value = arquivos.value.filter(x => !selecionados.value.includes(x))
  selecionados.value = []
  toast.add({ title: k.value.removidos(n), icon: 'i-lucide-trash-2', color: 'neutral' })
}
</script>

<template>
  <div>
    <BarraDaLista :rotulo="w.titulo">
      <UInput v-model="busca" :placeholder="w.buscar" icon="i-lucide-search" size="sm" variant="soft" class="w-48" :aria-label="w.buscar" :disabled="!doWorkspace.length" />
      <PeriodoDaLista v-model="periodo" :t="t" />
      <SelecionadosDaLista v-if="selecionados.length" :t="t" :n="selecionados.length" @remover="removerSelecionados" />
    </BarraDaLista>

    <div class="space-y-5">
      <UAlert color="info" variant="subtle" icon="i-lucide-info" :description="w.texto" />
      <NovoDocumento :t="t" escopo="workspace" :exemplo="exemplo" @criado="criado" />

      <template v-if="doWorkspace.length">
        <TabelaDeDocumentos v-if="filtrados.length" v-model:selecionados="selecionados" :t="t" :docs="filtrados" @remover="remover" />
        <p v-else class="rounded-lg bg-elevated/50 px-4 py-6 text-center text-sm text-muted">{{ w.nenhum }}</p>
      </template>
      <p v-else class="rounded-lg bg-elevated/50 px-4 py-10 text-center text-sm text-muted">{{ w.vazio }}</p>
    </div>
  </div>
</template>
