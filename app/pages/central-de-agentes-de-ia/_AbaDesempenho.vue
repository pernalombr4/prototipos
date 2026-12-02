<script setup lang="ts">
/**
 * PROPOSTA: o Desempenho do agente é a aba Execuções filtrada por ele.
 *
 * Correção da redatora em 2026-12-02: a aba mostrava conversas, pessoas,
 * avaliação, confirmações pedidas e uma divisão inventada por modelo e por
 * ferramenta, dados que a aba Execuções não tem. Agora ela só mostra o que já
 * existe em Execuções, com as execuções deste agente: os mesmos cartões, os
 * mesmos gráficos (_PainelDeExecucoes.vue) e as últimas linhas da tabela.
 *
 * Correção da redatora em 2026-12-02 (2ª): o mesmo padrão do Painel de tarefas
 * do develop. Período do SDK e "Filtro" (origem, modelo, estado; o agente já é
 * este). Cartão e gráfico abrem a lista lateral das execuções daquele número;
 * a linha leva ao resumo da execução, em Execuções.
 *
 * Correção da redatora em 2026-12-02 (3ª): é o conteúdo da aba Atividade,
 * direto, sem seção; o Histórico virou aba própria.
 *
 * Correção da redatora em 2026-12-02 (4ª): no lugar das 5 últimas execuções,
 * a tabela "Todas as execuções" de Execuções (_TabelaDeExecucoes.vue), com as
 * mesmas colunas, só com as execuções deste agente.
 */
import type { Textos } from './textos'
import type { Agente } from './mocks'
import FiltrosDoPainel from './_FiltrosDoPainel.vue'
import PainelDeExecucoes from './_PainelDeExecucoes.vue'
import TabelaDeExecucoes from './_TabelaDeExecucoes.vue'
import { dimensoesDasExecucoes, execucoesDoAgente, filtrarPeloPainel, noPeriodoDoPainel, PERIODO_DO_PAINEL, textoDoPeriodo, useAgentes, useTela, type PeriodoDoPainel } from './estado'

const props = defineProps<{ t: Textos, a: Agente }>()
const tela = useTela()
const agentes = useAgentes()
const idioma = useIdioma()
const d = computed(() => props.t.desempenho)
const ex = computed(() => props.t.execucoes)

const periodo = ref<PeriodoDoPainel>(PERIODO_DO_PAINEL)
const filtros = ref<Record<string, string[]>>({})
const todas = computed(() => tela.value.dados === 'vazio' ? [] : execucoesDoAgente(props.a.slug))
const doPeriodo = computed(() => todas.value.filter(e => noPeriodoDoPainel(e.inicio, periodo.value)))
const dimensoes = computed(() => dimensoesDasExecucoes(doPeriodo.value, props.t, agentes.value, ['agente']))
const doPainel = computed(() => filtrarPeloPainel(doPeriodo.value, filtros.value))
const textoDoIntervalo = computed(() => textoDoPeriodo(periodo.value, idioma.value, ex.value.intervalo))

/* "Ver execuções" leva a Execuções com o filtro Agente deste agente; uma linha abre também o resumo dela. */
function irParaExecucoes(execucao?: number) {
  tela.value.editorAberto = false
  tela.value.filtroExecucoes = props.a.slug
  tela.value.execucaoAberta = execucao ?? null
  tela.value.aba = 'execucoes'
}
</script>

<template>
  <div class="space-y-5">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <!-- A aba Atividade já dá o nome; como no Histórico, o topo é só a ajuda. -->
      <p class="min-w-0 text-sm text-muted">{{ d.ajuda }}</p>
      <UButton :label="d.verExecucoes" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" size="sm" @click="irParaExecucoes()" />
    </div>

    <UEmpty v-if="!todas.length" icon="i-lucide-activity" :title="d.semDados" variant="naked" class="py-12" />

    <template v-else>
      <!-- A barra do Painel de tarefas: Filtro à esquerda, período à direita. -->
      <div class="flex flex-wrap items-center justify-between gap-2">
        <FiltrosDoPainel v-model="filtros" :t="t" :dimensoes="dimensoes" />
        <div class="flex items-center gap-2">
          <span class="hidden text-xs text-muted sm:inline">{{ textoDoIntervalo }}</span>
          <EnDashboardPeriodPicker v-model="periodo" size="sm" :locale="idioma" />
        </div>
      </div>

      <UEmpty v-if="!doPainel.length" icon="i-lucide-calendar-x" :title="d.semNoPeriodo" variant="naked" class="py-12" />

      <template v-else>
        <PainelDeExecucoes :t="t" :lista="doPainel" do-agente @abrir="irParaExecucoes" />

        <!-- A tabela de Execuções, a mesma, só com as execuções deste agente; a linha abre o resumo lá. -->
        <TabelaDeExecucoes :t="t" :lista="doPainel" @abrir="irParaExecucoes" />
      </template>
    </template>
  </div>
</template>
