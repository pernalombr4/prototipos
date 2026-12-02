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
 */
import type { Textos } from './textos'
import type { Agente, EstadoDaExecucao, Execucao } from './mocks'
import FiltrosDoPainel from './_FiltrosDoPainel.vue'
import PainelDeExecucoes from './_PainelDeExecucoes.vue'
import { creditosDaExecucao, dimensoesDasExecucoes, execucoesDoAgente, filtrarPeloPainel, noPeriodoDoPainel, PERIODO_DO_PAINEL, textoDoPeriodo, useAgentes, useTela, type PeriodoDoPainel } from './estado'

const props = defineProps<{ t: Textos, a: Agente, /** Dentro de uma seção de Recursos ou Atividade: o título fica no cabeçalho da seção. */ secao?: boolean }>()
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
const ultimas = computed(() => doPainel.value.slice(0, 5))
const textoDoIntervalo = computed(() => textoDoPeriodo(periodo.value, idioma.value, ex.value.intervalo))

const iconeDaOrigem = { chat: 'i-lucide-message-square', spaceflow: 'i-lucide-workflow' } as const
const corDoEstado: Record<EstadoDaExecucao, 'success' | 'neutral' | 'error'> = { concluida: 'success', cancelada: 'neutral', erro: 'error' }
const quando = (iso: string) => new Date(iso.replace(' ', 'T')).toLocaleString(idioma.value, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
const confirmadas = (e: Execucao) => e.acoes.filter(x => x.resultado === 'confirmada').length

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
      <div class="min-w-0">
        <h3 v-if="!secao" class="text-base font-semibold text-highlighted">{{ d.titulo }}</h3>
        <p class="text-sm text-muted">{{ d.ajuda }}</p>
      </div>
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

        <!-- As últimas linhas da tabela de Execuções deste agente; clicar abre o resumo lá. -->
        <section>
          <div class="mb-2 flex items-center justify-between gap-2">
            <h4 class="text-sm font-semibold text-highlighted">{{ d.ultimas }}</h4>
            <UButton v-if="doPainel.length > ultimas.length" :label="d.verTodas(doPainel.length)" color="neutral" variant="link" size="sm" trailing-icon="i-lucide-arrow-right" @click="irParaExecucoes()" />
          </div>
          <ul class="divide-y divide-default overflow-hidden rounded-lg border border-default">
            <li v-for="e in ultimas" :key="e.id">
              <button type="button" class="grid w-full grid-cols-[7.5rem_minmax(0,1fr)_auto_4rem] items-center gap-3 px-3 py-2 text-left transition hover:bg-elevated/50 focus-visible:outline-2 focus-visible:outline-primary" @click="irParaExecucoes(e.id)">
                <span class="whitespace-nowrap text-xs tabular-nums text-muted">{{ quando(e.inicio) }}</span>
                <span class="flex min-w-0 items-center gap-2">
                  <UIcon :name="iconeDaOrigem[e.origem]" class="size-4 shrink-0 text-muted" />
                  <span class="truncate text-sm text-toned">{{ ex.resumo(e.acoes.length, confirmadas(e)) }}</span>
                </span>
                <UBadge :label="ex.estados[e.estado]" :color="corDoEstado[e.estado]" variant="soft" size="sm" class="whitespace-nowrap" />
                <span class="text-right text-sm tabular-nums">{{ creditosDaExecucao(e) }}</span>
              </button>
            </li>
          </ul>
        </section>
      </template>
    </template>
  </div>
</template>
