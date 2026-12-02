<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): os números e os gráficos das execuções, num lugar só.
 *
 * Correção da redatora em 2026-12-02: o Desempenho do agente mostrava dados
 * que não existiam em Execuções. A aba Execuções e o Desempenho usam este
 * mesmo painel: Execuções com todas as execuções, o Desempenho só com as do
 * agente. Tudo sai da lista de execuções; nada é calculado à parte.
 *
 * Correção da redatora em 2026-12-02 (2ª): o painel segue o Painel de tarefas
 * do develop (en-sdk, `EnTasksDashboard`, lido pela skill investigar-codigo e
 * conferido na tela no mesmo dia). Os cartões são o `EnStatCard` do SDK, com a
 * tendência no fundo. Clicar num cartão ou num item de gráfico NÃO filtra a
 * tabela: abre o painel lateral com as execuções que formam aquele número,
 * como o drill-down do Painel de tarefas. Clicar numa linha abre o resumo da
 * execução. Quem filtra é a barra de filtros, em cima (_FiltrosDoPainel.vue).
 *
 * Sem "Aguardando confirmação" (correção da redatora em 2026-12-02): o dado
 * não existe e seria invasivo.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Textos } from './textos'
import type { EstadoDaExecucao, Execucao, OrigemDaExecucao } from './mocks'
import AvatarDoAgente from './_AvatarDoAgente.vue'
import { modeloPorId } from './catalogo'
import { creditosDaExecucao, useAgentes } from './estado'

const props = defineProps<{
  t: Textos
  /** As execuções do período e dos filtros. */
  lista: Execucao[]
  doAgente?: boolean
}>()
const emit = defineEmits<{ abrir: [id: number] }>()

const agentes = useAgentes()
const idioma = useIdioma()
const ex = computed(() => props.t.execucoes)
const fmt = (n: number) => n.toLocaleString(idioma.value)

const ESTADOS: EstadoDaExecucao[] = ['concluida', 'cancelada', 'erro']
const CORES_DO_ESTADO: Record<EstadoDaExecucao, string> = {
  concluida: 'var(--ui-success)',
  cancelada: 'var(--ui-text-dimmed)',
  erro: 'var(--ui-error)',
}
const corDoEstado: Record<EstadoDaExecucao, 'success' | 'neutral' | 'error'> = { concluida: 'success', cancelada: 'neutral', erro: 'error' }
const iconeDaOrigem: Record<OrigemDaExecucao, string> = { chat: 'i-lucide-message-square', spaceflow: 'i-lucide-workflow' }
const nomeDoAgente = (s: string) => agentes.value.find(a => a.slug === s)?.name ?? s
const corDoAgente = (s: string) => agentes.value.find(a => a.slug === s)?.cor ?? '#60a5fa'

/* ───────────── Série por dia (gráfico e tendência dos cartões) ───────────── */

const dias = computed(() => {
  const datas = props.lista.map(x => x.inicio.slice(0, 10)).sort()
  if (!datas.length) return []
  const grupos = new Map<string, Execucao[]>()
  props.lista.forEach(x => grupos.set(x.inicio.slice(0, 10), [...(grupos.get(x.inicio.slice(0, 10)) ?? []), x]))
  const saida: { chave: string, dia: string, lista: Execucao[] }[] = []
  for (let d = new Date(`${datas[0]}T12:00:00`); d <= new Date(`${datas.at(-1)}T12:00:00`); d.setDate(d.getDate() + 1)) {
    const k = d.toISOString().slice(0, 10)
    saida.push({ chave: k, dia: d.toLocaleDateString(idioma.value, { day: '2-digit', month: '2-digit' }), lista: grupos.get(k) ?? [] })
  }
  return saida
})
const porDia = computed(() => dias.value.map(d => ({ dia: d.dia, total: d.lista.length })))

/* ───────────── Cartões ───────────── */

type ChaveDoCartao = 'total' | 'erros' | 'creditos' | 'duracao'
const erros = computed(() => props.lista.filter(x => x.estado === 'erro'))
const creditos = computed(() => props.lista.reduce((s, e) => s + creditosDaExecucao(e), 0))
const duracaoMedia = computed(() => props.lista.length ? props.lista.reduce((s, e) => s + e.segundos, 0) / props.lista.length : 0)
const cartoes = computed(() => {
  const n = ex.value.numeros
  const total = props.lista.length
  return [
    { chave: 'total' as ChaveDoCartao, rotulo: n.total, valor: fmt(total), icone: 'i-lucide-activity', cor: 'var(--ui-primary)', hint: n.totalAjuda, series: dias.value.map(d => d.lista.length) },
    { chave: 'erros' as ChaveDoCartao, rotulo: n.erros, valor: fmt(erros.value.length), icone: 'i-lucide-circle-x', cor: 'var(--ui-error)', hint: n.errosDoTotal(total ? Math.round(erros.value.length / total * 100) : 0), progress: total ? erros.value.length / total : 0 },
    { chave: 'creditos' as ChaveDoCartao, rotulo: n.creditos, valor: fmt(creditos.value), icone: 'i-lucide-coins', cor: '#8b5cf6', hint: n.creditosAjuda, series: dias.value.map(d => d.lista.reduce((s, e) => s + creditosDaExecucao(e), 0)) },
    { chave: 'duracao' as ChaveDoCartao, rotulo: n.duracao, valor: ex.value.duracao(Math.round(duracaoMedia.value * 10) / 10), icone: 'i-lucide-timer', cor: '#0ea5e9', hint: n.duracaoAjuda, series: dias.value.map(d => d.lista.length ? d.lista.reduce((s, e) => s + e.segundos, 0) / d.lista.length : 0) },
  ]
})

/* ───────────── Gráficos ───────────── */

const porAgente = computed(() => {
  const grupos = new Map<string, Execucao[]>()
  props.lista.forEach(x => grupos.set(x.agente, [...(grupos.get(x.agente) ?? []), x]))
  return [...grupos.entries()]
    .map(([slug, l]) => ({
      key: slug,
      label: nomeDoAgente(slug),
      value: l.length,
      color: corDoAgente(slug),
      segments: ESTADOS.map(e => ({ key: e, value: l.filter(x => x.estado === e).length, color: CORES_DO_ESTADO[e], label: ex.value.estados[e] })).filter(x => x.value),
    }))
    .sort((a, b) => b.value - a.value)
})
/* Créditos de cada modelo, do que mais consome ao que menos (pedido da redatora em 2026-12-01). */
const porModelo = computed(() => {
  const grupos = new Map<string, { creditos: number, execucoes: number }>()
  props.lista.forEach((x) => {
    const g = grupos.get(x.modelo) ?? { creditos: 0, execucoes: 0 }
    grupos.set(x.modelo, { creditos: g.creditos + creditosDaExecucao(x), execucoes: g.execucoes + 1 })
  })
  return [...grupos.entries()]
    .map(([id, g]) => ({ key: id, label: `${nomeDoModelo(id)} · ${ex.value.graficos.execucoesDoModelo(g.execucoes)}`, value: g.creditos, color: 'var(--ui-primary)' }))
    .sort((a, b) => b.value - a.value)
})
const nomeDoModelo = (id: string) => modeloPorId(id)?.name ?? id
/* Quantas vezes cada ferramenta aparece nas ações das execuções, da mais usada à menos usada. */
const nomeDaFerramenta = (slug: string) => props.t.ferramentas.nomes[slug] ?? slug
const porFerramenta = computed(() => {
  const conta = new Map<string, number>()
  props.lista.forEach(x => x.acoes.forEach(a => conta.set(a.ferramenta, (conta.get(a.ferramenta) ?? 0) + 1)))
  return [...conta.entries()]
    .map(([slug, n]) => ({ key: slug, label: nomeDaFerramenta(slug), value: n, color: 'var(--ui-text-muted)' }))
    .sort((a, b) => b.value - a.value)
})
const legendaDosEstados = computed(() => ESTADOS.map(e => ({ key: e, label: ex.value.estados[e]!, color: CORES_DO_ESTADO[e] })))

/* ───────────── Lista lateral (o drill-down do Painel de tarefas) ───────────── */

const detalhe = ref<{ titulo: string, ajuda?: string, lista: Execucao[] } | null>(null)
const detalheAberto = computed({
  get: () => !!detalhe.value,
  set: (v) => { if (!v) detalhe.value = null },
})
const maisRecentes = (l: Execucao[]) => [...l].sort((a, b) => b.inicio.localeCompare(a.inicio))
function abrirCartao(chave: ChaveDoCartao) {
  const n = ex.value.numeros
  const d = ex.value.detalheDoNumero
  if (chave === 'total') detalhe.value = { titulo: n.total, lista: maisRecentes(props.lista) }
  else if (chave === 'erros') detalhe.value = { titulo: n.erros, lista: maisRecentes(erros.value) }
  else if (chave === 'creditos') detalhe.value = { titulo: n.creditos, ajuda: d.ordemCreditos, lista: [...props.lista].sort((a, b) => creditosDaExecucao(b) - creditosDaExecucao(a)) }
  else detalhe.value = { titulo: n.duracao, ajuda: d.ordemDuracao, lista: [...props.lista].sort((a, b) => b.segundos - a.segundos) }
}
const abrirAgente = (item: { key: string }) => { detalhe.value = { titulo: nomeDoAgente(item.key), lista: maisRecentes(props.lista.filter(x => x.agente === item.key)) } }
const abrirModelo = (item: { key: string }) => { detalhe.value = { titulo: nomeDoModelo(item.key), lista: maisRecentes(props.lista.filter(x => x.modelo === item.key)) } }
const abrirFerramenta = (item: { key: string }) => { detalhe.value = { titulo: nomeDaFerramenta(item.key), ajuda: ex.value.detalheDoNumero.comFerramenta, lista: maisRecentes(props.lista.filter(x => x.acoes.some(a => a.ferramenta === item.key))) } }

const colunasDoDetalhe = computed<EnTableColumn[]>(() => [
  { key: 'inicio', label: ex.value.colunas.inicio },
  ...(props.doAgente ? [] : [{ key: 'agente', label: ex.value.colunas.agente }]),
  { key: 'origem', label: ex.value.colunas.origem },
  { key: 'estado', label: ex.value.colunas.estado },
  { key: 'duracao', label: ex.value.colunas.duracao, align: 'right' as const },
  { key: 'creditos', label: ex.value.colunas.creditos, align: 'right' as const },
])
/* Larguras fixas: sem elas a EnTable divide por igual e o nome do agente corta. */
const largurasDoDetalhe = { inicio: 130, agente: 260, origem: 130, estado: 110, duracao: 90, creditos: 90 }
const linhasDoDetalhe = computed(() => (detalhe.value?.lista ?? []).map(x => ({ ...x })) as unknown as Record<string, unknown>[])
const comoExecucao = (row: unknown) => row as Execucao
const quando = (iso: string) => new Date(iso.replace(' ', 'T')).toLocaleString(idioma.value, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
function abrirLinha(row: unknown) {
  const id = comoExecucao(row).id
  detalhe.value = null
  emit('abrir', id)
}
</script>

<template>
  <div>
    <!-- Cartões do SDK (EnStatCard), como os do Painel de tarefas. Clicar abre a lista lateral. -->
    <div v-if="lista.length" role="group" :aria-label="ex.rotuloNumeros" class="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <EnStatCard
        v-for="(c, i) in cartoes"
        :key="c.chave"
        :label="c.rotulo"
        :value="c.valor"
        :icon="c.icone"
        :color="c.cor"
        :hint="c.hint"
        :series="'series' in c ? c.series : undefined"
        :progress="'progress' in c ? c.progress : undefined"
        :locale="idioma"
        interactive
        class="animate-[entrada_300ms_ease-out_both]"
        :style="{ animationDelay: `${i * 40}ms` }"
        @click="abrirCartao(c.chave)"
      />
    </div>

    <!--
      1 visualização por painel, todos da mesma altura; a lista rola dentro do
      painel. Clicar num item de Por agente, Por modelo ou Ferramentas abre a
      lista lateral daquele recorte.
    -->
    <div v-if="lista.length" class="mb-5 grid gap-4 lg:grid-cols-2">
      <section class="flex h-[21rem] flex-col rounded-lg border border-default p-4" :class="doAgente ? 'lg:col-span-2' : ''">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porDia }}</h3>
        <p class="text-xs text-muted">{{ doAgente ? ex.graficos.porDiaAjudaDoAgente : ex.graficos.porDiaAjuda }}</p>
        <EnChartBar :data="porDia" x="dia" y="total" :label="ex.graficos.serie" :height="250" :locale="idioma" :aria-label="ex.graficos.porDia" class="mt-3" />
      </section>
      <section v-if="!doAgente" class="flex h-[21rem] flex-col rounded-lg border border-default p-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porAgente }}</h3>
        <p class="mb-3 text-xs text-muted">{{ ex.graficos.porAgenteAjuda(porAgente.length) }}</p>
        <div class="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <EnChartBarList :items="porAgente" :limit="porAgente.length" :segments-legend="legendaDosEstados" :locale="idioma" interactive @select="abrirAgente" />
        </div>
      </section>
      <section class="flex h-[21rem] flex-col rounded-lg border border-default p-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porModelo }}</h3>
        <p class="mb-3 text-xs text-muted">{{ ex.graficos.porModeloAjuda(porModelo.length) }}</p>
        <div class="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <EnChartBarList :items="porModelo" :limit="porModelo.length" :locale="idioma" interactive @select="abrirModelo" />
        </div>
      </section>
      <section class="flex h-[21rem] flex-col rounded-lg border border-default p-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porFerramenta }}</h3>
        <p class="mb-3 text-xs text-muted">{{ ex.graficos.porFerramentaAjuda(porFerramenta.length) }}</p>
        <div class="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <EnChartBarList :items="porFerramenta" :limit="porFerramenta.length" :locale="idioma" interactive @select="abrirFerramenta" />
        </div>
      </section>
    </div>

    <!-- A lista lateral: as execuções que formam o número clicado. Clicar numa linha abre o resumo. -->
    <USlideover v-model:open="detalheAberto" side="right" :ui="{ content: 'max-w-4xl' }">
      <template #header>
        <div v-if="detalhe" class="flex min-w-0 flex-1 items-start gap-3">
          <div class="min-w-0 flex-1">
            <h2 class="truncate text-lg font-semibold text-highlighted">{{ detalhe.titulo }}</h2>
            <p class="mt-0.5 text-sm text-muted">{{ ex.detalheDoNumero.total(detalhe.lista.length) }}<template v-if="detalhe.ajuda"> · {{ detalhe.ajuda }}</template></p>
          </div>
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" :aria-label="ex.detalhe.fechar" @click="detalheAberto = false" />
        </div>
      </template>
      <template #body>
        <EnTable
          v-if="detalhe"
          :columns="colunasDoDetalhe"
          :rows="linhasDoDetalhe"
          :locale="idioma"
          :column-sizing="largurasDoDetalhe"
          :empty-state="{ icon: 'i-lucide-activity', title: ex.vazio }"
          class="[&_tbody_tr]:cursor-pointer"
          @row-click="abrirLinha"
        >
          <template #cell-inicio="{ row }">
            <span class="whitespace-nowrap text-xs tabular-nums text-muted">{{ quando(comoExecucao(row).inicio) }}</span>
          </template>
          <template #cell-agente="{ row }">
            <span class="flex min-w-0 items-center gap-2 py-1">
              <AvatarDoAgente :cor="corDoAgente(comoExecucao(row).agente)" tamanho="sm" />
              <span class="min-w-0 truncate text-sm font-medium text-highlighted">{{ nomeDoAgente(comoExecucao(row).agente) }}</span>
            </span>
          </template>
          <template #cell-origem="{ row }">
            <span class="flex items-center gap-2 text-sm"><UIcon :name="iconeDaOrigem[comoExecucao(row).origem]" class="size-4 shrink-0 text-muted" />{{ ex.origens[comoExecucao(row).origem] }}</span>
          </template>
          <template #cell-estado="{ row }">
            <UBadge :label="ex.estados[comoExecucao(row).estado]" :color="corDoEstado[comoExecucao(row).estado]" variant="soft" size="sm" class="whitespace-nowrap" />
          </template>
          <template #cell-duracao="{ row }">
            <span class="whitespace-nowrap text-xs tabular-nums text-muted">{{ ex.duracao(comoExecucao(row).segundos) }}</span>
          </template>
          <template #cell-creditos="{ row }">
            <span class="tabular-nums">{{ creditosDaExecucao(comoExecucao(row)) }}</span>
          </template>
        </EnTable>
      </template>
    </USlideover>
  </div>
</template>
