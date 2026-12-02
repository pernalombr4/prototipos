<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): os números e os gráficos das execuções, num lugar só.
 *
 * Correção da redatora em 2026-12-02: o Desempenho do agente mostrava dados
 * que não existiam em Execuções (conversas, pessoas, avaliação, divisão
 * inventada por modelo e por ferramenta). Agora a aba Execuções e o
 * Desempenho usam este mesmo painel: Execuções com todas as execuções, o
 * Desempenho só com as do agente. Tudo sai da lista de execuções; nada é
 * calculado à parte.
 *
 * `numeros` alimenta os cartões (período escolhido); `graficos` alimenta os
 * gráficos (período e filtros da tabela, em Execuções). No Desempenho, as 2
 * listas são a mesma, e o gráfico "Por agente" some, porque só há um agente.
 */
import type { Textos } from './textos'
import type { EstadoDaExecucao, Execucao } from './mocks'
import { modeloPorId } from './catalogo'
import { creditosDaExecucao, useAgentes, useEscopo } from './estado'

const props = defineProps<{
  t: Textos
  numeros: Execucao[]
  graficos: Execucao[]
  doAgente?: boolean
  /** O estado que a tabela está filtrando, para marcar o cartão. */
  estadoAtivo?: EstadoDaExecucao | null
}>()
const emit = defineEmits<{ estado: [EstadoDaExecucao], agente: [string] }>()

const agentes = useAgentes()
const idioma = useIdioma()
const mostra = useEscopo()
const ex = computed(() => props.t.execucoes)
const fmt = (n: number) => n.toLocaleString(idioma.value)

const ESTADOS: EstadoDaExecucao[] = ['concluida', 'aguardando', 'cancelada', 'erro']
const CORES_DO_ESTADO: Record<EstadoDaExecucao, string> = {
  concluida: 'var(--ui-success)',
  aguardando: 'var(--ui-warning)',
  cancelada: 'var(--ui-text-dimmed)',
  erro: 'var(--ui-error)',
}
const nomeDoAgente = (s: string) => agentes.value.find(a => a.slug === s)?.name ?? s
const corDoAgente = (s: string) => agentes.value.find(a => a.slug === s)?.cor ?? '#60a5fa'

/* ───────────── Cartões ───────────── */

const filtraveis = computed(() => {
  const n = ex.value.numeros
  const base = props.numeros
  return [
    { chave: 'erro' as const, rotulo: n.erros, ajuda: n.errosAjuda, valor: base.filter(x => x.estado === 'erro').length, icone: 'i-lucide-circle-x', cor: 'text-error', mostra: true },
    { chave: 'aguardando' as const, rotulo: n.aguardando, ajuda: n.aguardandoAjuda, valor: base.filter(x => x.estado === 'aguardando').length, icone: 'i-lucide-shield-check', cor: 'text-warning', mostra: mostra('confirmacao') },
  ].filter(x => x.mostra)
})
const creditos = computed(() => props.numeros.reduce((s, e) => s + creditosDaExecucao(e), 0))
const colunasDosCartoes = computed(() => filtraveis.value.length === 2 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3')

/* ───────────── Gráficos ───────────── */

const porDia = computed(() => {
  const datas = props.graficos.map(x => x.inicio.slice(0, 10)).sort()
  if (!datas.length) return []
  const conta = new Map<string, number>()
  datas.forEach(d => conta.set(d, (conta.get(d) ?? 0) + 1))
  const dias: { dia: string, total: number }[] = []
  for (let d = new Date(`${datas[0]}T12:00:00`); d <= new Date(`${datas.at(-1)}T12:00:00`); d.setDate(d.getDate() + 1)) {
    const k = d.toISOString().slice(0, 10)
    dias.push({ dia: d.toLocaleDateString(idioma.value, { day: '2-digit', month: '2-digit' }), total: conta.get(k) ?? 0 })
  }
  return dias
})
const porAgente = computed(() => {
  const grupos = new Map<string, Execucao[]>()
  props.graficos.forEach(x => grupos.set(x.agente, [...(grupos.get(x.agente) ?? []), x]))
  return [...grupos.entries()]
    .map(([slug, lista]) => ({
      key: slug,
      label: nomeDoAgente(slug),
      value: lista.length,
      color: corDoAgente(slug),
      segments: ESTADOS.map(e => ({ key: e, value: lista.filter(x => x.estado === e).length, color: CORES_DO_ESTADO[e], label: ex.value.estados[e] })).filter(x => x.value),
    }))
    .sort((a, b) => b.value - a.value)
})
/* Créditos de cada modelo, do que mais consome ao que menos (pedido da redatora em 2026-12-01). */
const porModelo = computed(() => {
  const grupos = new Map<string, { creditos: number, execucoes: number }>()
  props.graficos.forEach((x) => {
    const g = grupos.get(x.modelo) ?? { creditos: 0, execucoes: 0 }
    grupos.set(x.modelo, { creditos: g.creditos + creditosDaExecucao(x), execucoes: g.execucoes + 1 })
  })
  return [...grupos.entries()]
    .map(([id, g]) => ({ key: id, label: `${modeloPorId(id)?.name ?? id} · ${ex.value.graficos.execucoesDoModelo(g.execucoes)}`, value: g.creditos, color: 'var(--ui-primary)' }))
    .sort((a, b) => b.value - a.value)
})
/* Quantas vezes cada ferramenta aparece nas ações das execuções, da mais usada à menos usada. */
const porFerramenta = computed(() => {
  const conta = new Map<string, number>()
  props.graficos.forEach(x => x.acoes.forEach(a => conta.set(a.ferramenta, (conta.get(a.ferramenta) ?? 0) + 1)))
  return [...conta.entries()]
    .map(([slug, n]) => ({ key: slug, label: props.t.ferramentas.nomes[slug] ?? slug, value: n, color: 'var(--ui-text-muted)' }))
    .sort((a, b) => b.value - a.value)
})
const legendaDosEstados = computed(() => ESTADOS.map(e => ({ key: e, label: ex.value.estados[e]!, color: CORES_DO_ESTADO[e] })))
</script>

<template>
  <div>
    <!-- Cartões: total, erros e aguardando (filtram o Estado), créditos. Dividem a largura toda. -->
    <div v-if="numeros.length" role="group" :aria-label="ex.rotuloNumeros" class="mb-4 grid grid-cols-1 gap-3" :class="colunasDosCartoes">
      <div class="rounded-lg border border-default bg-default p-3 animate-[entrada_300ms_ease-out_both]">
        <span class="flex items-center gap-1.5 text-xs font-medium text-muted"><UIcon name="i-lucide-activity" class="size-3.5 text-primary" />{{ ex.numeros.total }}</span>
        <span class="mt-1 block text-2xl font-semibold tabular-nums text-highlighted">{{ fmt(numeros.length) }}</span>
        <span class="block text-xs text-dimmed">{{ ex.numeros.totalAjuda }}</span>
      </div>
      <button
        v-for="(x, i) in filtraveis"
        :key="x.chave"
        type="button"
        :aria-pressed="estadoAtivo === x.chave"
        class="flex flex-col items-stretch justify-start rounded-lg border p-3 text-left transition animate-[entrada_300ms_ease-out_both] hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-primary"
        :class="estadoAtivo === x.chave ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-default bg-default'"
        :style="{ animationDelay: `${(i + 1) * 40}ms` }"
        @click="emit('estado', x.chave)"
      >
        <span class="flex items-center gap-1.5 text-xs font-medium text-muted"><UIcon :name="x.icone" class="size-3.5" :class="x.valor ? x.cor : 'text-dimmed'" />{{ x.rotulo }}</span>
        <span class="mt-1 block text-2xl font-semibold tabular-nums text-highlighted">{{ fmt(x.valor) }}</span>
        <span class="block text-xs text-dimmed">{{ x.ajuda }}</span>
      </button>
      <div class="rounded-lg border border-default bg-default p-3 animate-[entrada_300ms_ease-out_both]" :style="{ animationDelay: `${(filtraveis.length + 1) * 40}ms` }">
        <span class="flex items-center gap-1.5 text-xs font-medium text-muted"><UIcon name="i-lucide-coins" class="size-3.5 text-primary" />{{ ex.numeros.creditos }}</span>
        <span class="mt-1 block text-2xl font-semibold tabular-nums text-highlighted">{{ fmt(creditos) }}</span>
        <span class="block text-xs text-dimmed">{{ ex.numeros.creditosAjuda }}</span>
      </div>
    </div>

    <!--
      1 visualização por painel, todos da mesma altura; a lista rola dentro do
      painel. Em Execuções: por dia, por agente, por modelo e ferramentas, em
      2 por linha. No Desempenho: por dia na largura toda, por modelo e
      ferramentas embaixo.
    -->
    <div v-if="graficos.length" class="mb-5 grid gap-4 lg:grid-cols-2">
      <section class="flex h-[21rem] flex-col rounded-lg border border-default p-4" :class="doAgente ? 'lg:col-span-2' : ''">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porDia }}</h3>
        <p class="text-xs text-muted">{{ doAgente ? ex.graficos.porDiaAjudaDoAgente : ex.graficos.porDiaAjuda }}</p>
        <EnChartBar :data="porDia" x="dia" y="total" :label="ex.graficos.serie" :height="250" :locale="idioma" :aria-label="ex.graficos.porDia" class="mt-3" />
      </section>
      <section v-if="!doAgente" class="flex h-[21rem] flex-col rounded-lg border border-default p-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porAgente }}</h3>
        <p class="mb-3 text-xs text-muted">{{ ex.graficos.porAgenteAjuda(porAgente.length) }}</p>
        <div class="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <EnChartBarList :items="porAgente" :limit="porAgente.length" :segments-legend="legendaDosEstados" :locale="idioma" interactive @select="(item: { key: string }) => emit('agente', item.key)" />
        </div>
      </section>
      <section class="flex h-[21rem] flex-col rounded-lg border border-default p-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porModelo }}</h3>
        <p class="mb-3 text-xs text-muted">{{ ex.graficos.porModeloAjuda(porModelo.length) }}</p>
        <div class="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <EnChartBarList :items="porModelo" :limit="porModelo.length" :locale="idioma" />
        </div>
      </section>
      <section class="flex h-[21rem] flex-col rounded-lg border border-default p-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porFerramenta }}</h3>
        <p class="mb-3 text-xs text-muted">{{ ex.graficos.porFerramentaAjuda(porFerramenta.length) }}</p>
        <div class="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <EnChartBarList :items="porFerramenta" :limit="porFerramenta.length" :locale="idioma" />
        </div>
      </section>
    </div>
  </div>
</template>
