<script setup lang="ts">
/**
 * PROPOSTA (rodada 6): Execuções no lugar da Atividade.
 *
 * Todo produto de agentes lido trata a execução como unidade (PESQUISA,
 * "Rodada 5"): 1 linha por pedido, com origem, versão do agente, estado,
 * duração e créditos. Clicar na linha abre o resumo das ações, sem entrada e
 * saída técnicas (decisão da redatora em 2026-12-01). Lista na EnTable do SDK,
 * com a coluna Ações primeiro, como nas outras tabelas do ENSPACE.
 *
 * Correção da redatora em 2026-12-01: a barra e a base seguem a tabela de
 * itens do develop. Busca à esquerda dos filtros, filtro de período, e a base
 * (_BaseDaTabela.vue) conta os registros; a barra perde o total e a tabela
 * perde a nota de baixo (o texto virou a ajuda da aba).
 *
 * Rodada 7 (correção da redatora em 2026-12-01): os números que estavam na aba
 * Agentes vieram para cá, os que servem a execuções: erros, aguardando
 * confirmação e créditos, no período escolhido. Erros e aguardando filtram a
 * coluna Estado. Agente, origem e estado saíram da barra e viraram filtro na
 * própria coluna, como nas tabelas de itens e de tarefas.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Textos } from './textos'
import BarraDaLista from './_BarraDaLista.vue'
import BaseDaTabela from './_BaseDaTabela.vue'
import PeriodoDaLista from './_PeriodoDaLista.vue'
import AvatarDoAgente from './_AvatarDoAgente.vue'
import FiltrosNoCabecalho from './_FiltrosNoCabecalho.vue'
import { aplicarFiltros, type DefDeFiltro, type ValoresDosFiltros } from './filtroDaColuna'
import { execucoes, pessoaPorId, type EstadoDaExecucao, type Execucao, type OrigemDaExecucao, type ResultadoDaAcao } from './mocks'
import { ferramentaPorSlug, iconeDoEfeito, modeloPorId } from './catalogo'
import { noPeriodo, useAgentes, useEscopo, useTela, type Periodo } from './estado'

const props = defineProps<{ t: Textos }>()
const agentes = useAgentes()
const tela = useTela()
const toast = useToast()
const idioma = useIdioma()
const ex = computed(() => props.t.execucoes)
const mostra = useEscopo()

const iconeDaOrigem: Record<OrigemDaExecucao, string> = { chat: 'i-lucide-message-square', spaceflow: 'i-lucide-workflow' }
const corDoEstado: Record<EstadoDaExecucao, 'success' | 'warning' | 'neutral' | 'error'> = { concluida: 'success', aguardando: 'warning', cancelada: 'neutral', erro: 'error' }
const corDoResultado: Record<ResultadoDaAcao, 'success' | 'warning' | 'neutral' | 'error'> = { feita: 'neutral', confirmada: 'success', cancelada: 'neutral', pendente: 'warning', erro: 'error' }

/* ───────────── Filtros ───────────── */

const busca = ref('')
const periodo = ref<Periodo>('todo')
const pagina = ref(1)
const porPagina = ref(25)
/* Quem chega pelo "Ver execuções" de um agente já entra com a coluna Agente filtrada. */
const filtrosDaColuna = ref<ValoresDosFiltros>(tela.value.filtroExecucoes ? { agente: { opcoes: [tela.value.filtroExecucoes] } } : {})
onMounted(() => { tela.value.filtroExecucoes = null })

const ESTADOS: EstadoDaExecucao[] = ['concluida', 'aguardando', 'cancelada', 'erro']
const tipoDoResumo = (e: Execucao) => [e.acoes.length ? 'acoes' : 'respondeu', ...(confirmadas(e) ? ['confirmadas'] : [])]
const defs = computed<DefDeFiltro<Execucao>[]>(() => {
  const c = ex.value.colunas
  return [
    { key: 'inicio', label: c.inicio, tipo: 'data', valor: e => e.inicio },
    { key: 'agente', label: c.agente, tipo: 'opcoes', opcoes: agentes.value.map(a => ({ valor: a.slug, rotulo: a.name })), valor: e => e.agente },
    { key: 'origem', label: c.origem, tipo: 'opcoes', opcoes: (['chat', 'spaceflow'] as const).map(k => ({ valor: k, rotulo: ex.value.origens[k]!, icone: iconeDaOrigem[k] })), valor: e => e.origem },
    { key: 'item', label: c.item, tipo: 'texto', valor: e => e.item ?? '' },
    { key: 'resumo', label: c.resumo, tipo: 'opcoes', opcoes: (['respondeu', 'acoes', 'confirmadas'] as const).map(k => ({ valor: k, rotulo: ex.value.filtroResumo[k] })), valor: tipoDoResumo },
    { key: 'estado', label: c.estado, tipo: 'opcoes', opcoes: ESTADOS.map(k => ({ valor: k, rotulo: ex.value.estados[k]! })), valor: e => e.estado },
    { key: 'duracao', label: c.duracao, tipo: 'numero', valor: e => e.segundos },
    { key: 'creditos', label: c.creditos, tipo: 'numero', valor: e => creditos(e) },
  ]
})

const normal = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
/* O período da barra vale para os números, os gráficos e a tabela. */
const noPeriodoEscolhido = computed(() => (tela.value.dados === 'vazio' ? [] : execucoes).filter(x => noPeriodo(x.inicio, periodo.value)))
const visiveis = computed(() => {
  const q = normal(busca.value.trim())
  const lista = noPeriodoEscolhido.value.filter(x => !q || normal(`${x.id} ${nomeDoAgente(x.agente)} ${x.item ?? ''} ${x.pedido} ${quemOuFluxo(x)}`).includes(q))
  return aplicarFiltros(lista, defs.value, filtrosDaColuna.value)
})
watch([busca, periodo, filtrosDaColuna, porPagina], () => { pagina.value = 1 })

/* ───────────── Números (vieram da aba Agentes) ───────────── */

const estadoFiltrado = computed(() => filtrosDaColuna.value.estado?.opcoes ?? [])
const numeros = computed(() => {
  const n = ex.value.numeros
  const base = noPeriodoEscolhido.value
  return [
    { chave: 'erro' as const, rotulo: n.erros, ajuda: n.errosAjuda, valor: base.filter(x => x.estado === 'erro').length, icone: 'i-lucide-circle-x', cor: 'text-error', mostra: true },
    { chave: 'aguardando' as const, rotulo: n.aguardando, ajuda: n.aguardandoAjuda, valor: base.filter(x => x.estado === 'aguardando').length, icone: 'i-lucide-shield-check', cor: 'text-warning', mostra: mostra('confirmacao') },
  ].filter(x => x.mostra)
})
const creditosNoPeriodo = computed(() => noPeriodoEscolhido.value.reduce((s, e) => s + creditos(e), 0))
const fmt = (n: number) => n.toLocaleString(idioma.value)
const soEsteEstado = (e: EstadoDaExecucao) => estadoFiltrado.value.length === 1 && estadoFiltrado.value[0] === e
/* Selecionar um agente no gráfico filtra a coluna Agente da tabela; de novo, tira o filtro. */
function filtrarAgente(item: { key: string }) {
  const copia = { ...filtrosDaColuna.value }
  const atual = copia.agente?.opcoes ?? []
  if (atual.length === 1 && atual[0] === item.key) delete copia.agente
  else copia.agente = { opcoes: [item.key] }
  filtrosDaColuna.value = copia
}
function alternarEstado(e: EstadoDaExecucao) {
  const copia = { ...filtrosDaColuna.value }
  if (soEsteEstado(e)) delete copia.estado
  else copia.estado = { opcoes: [e] }
  filtrosDaColuna.value = copia
}
/*
 * Gráficos (pedido da redatora em 2026-12-01, com o mercado: Stack AI, Dust,
 * Botpress, AWS AgentCore e Zendesk mostram execuções em gráfico acima da
 * lista). Seguem os filtros da barra, como a tabela.
 */
const CORES_DO_ESTADO: Record<EstadoDaExecucao, string> = {
  concluida: 'var(--ui-success)',
  aguardando: 'var(--ui-warning)',
  cancelada: 'var(--ui-text-dimmed)',
  erro: 'var(--ui-error)',
}
const porDia = computed(() => {
  const datas = visiveis.value.map(x => x.inicio.slice(0, 10)).sort()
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
  visiveis.value.forEach(x => grupos.set(x.agente, [...(grupos.get(x.agente) ?? []), x]))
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
/*
 * Uso por modelo (pedido da redatora em 2026-12-01): créditos de cada modelo
 * nas execuções visíveis, do que mais consome ao que menos. Só leitura: a
 * tabela não tem coluna de modelo para filtrar.
 */
const porModelo = computed(() => {
  const grupos = new Map<string, { creditos: number, execucoes: number }>()
  visiveis.value.forEach((x) => {
    const g = grupos.get(x.modelo) ?? { creditos: 0, execucoes: 0 }
    grupos.set(x.modelo, { creditos: g.creditos + creditos(x), execucoes: g.execucoes + 1 })
  })
  return [...grupos.entries()]
    .map(([id, g]) => ({ key: id, label: `${modeloPorId(id)?.name ?? id} · ${ex.value.graficos.execucoesDoModelo(g.execucoes)}`, value: g.creditos, color: 'var(--ui-primary)' }))
    .sort((a, b) => b.value - a.value)
})
const legendaDosEstados = computed(() => ESTADOS.map(e => ({ key: e, label: ex.value.estados[e]!, color: CORES_DO_ESTADO[e] })))

const daPagina = computed(() => visiveis.value.slice((pagina.value - 1) * porPagina.value, pagina.value * porPagina.value))

/* ───────────── Tabela ───────────── */

const colunas = computed<EnTableColumn[]>(() => [
  { key: 'acoes', label: ex.value.colunas.acoes },
  { key: 'inicio', label: ex.value.colunas.inicio },
  { key: 'agente', label: ex.value.colunas.agente },
  { key: 'origem', label: ex.value.colunas.origem },
  { key: 'item', label: ex.value.colunas.item },
  { key: 'resumo', label: ex.value.colunas.resumo },
  { key: 'estado', label: ex.value.colunas.estado },
  { key: 'duracao', label: ex.value.colunas.duracao, align: 'right' },
  { key: 'creditos', label: ex.value.colunas.creditos, align: 'right' },
])
/* Larguras fixas: a EnTable divide por igual sem elas, e a coluna Ações ficava tão larga quanto Agente. */
const larguras = { acoes: 64, inicio: 120, agente: 270, origem: 230, item: 100, resumo: 190, estado: 190, duracao: 100, creditos: 90 }
const linhas = computed(() => daPagina.value.map(x => ({ ...x })) as unknown as Record<string, unknown>[])
const comoExecucao = (row: unknown) => row as Execucao
const abrirLinha = (row: unknown) => { tela.value.execucaoAberta = comoExecucao(row).id }

/* ───────────── Valores derivados ───────────── */

const nomeDoAgente = (s: string) => agentes.value.find(a => a.slug === s)?.name ?? s
const corDoAgente = (s: string) => agentes.value.find(a => a.slug === s)?.cor ?? '#60a5fa'
const creditos = (e: Execucao) => e.acoes.reduce((s, a) => s + a.creditos, 0)
const confirmadas = (e: Execucao) => e.acoes.filter(a => a.resultado === 'confirmada').length
const quando = (iso: string) => new Date(iso.replace(' ', 'T')).toLocaleString(idioma.value, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
const quemOuFluxo = (e: Execucao) => e.origem === 'spaceflow' ? e.fluxo : e.pessoa ? pessoaPorId(e.pessoa).nome : ''

/* ───────────── Ações ───────────── */

function abrirVersao(e: Execucao) {
  tela.value.execucaoAberta = null
  tela.value.editando = e.agente
  tela.value.abaDoEditor = 'historico'
  tela.value.versaoEmFoco = e.versao
  tela.value.editorAberto = true
}
const abrirItem = (ref: string) => toast.add({ title: ex.value.abrindoItem(ref), icon: 'i-lucide-external-link' })

const menu = (e: Execucao) => [[
  { label: ex.value.menu.ver, icon: 'i-lucide-list-checks', onSelect: () => { tela.value.execucaoAberta = e.id } },
  { label: ex.value.menu.versao(e.versao), icon: 'i-lucide-history', onSelect: () => abrirVersao(e) },
  ...(e.item ? [{ label: ex.value.menu.item, icon: 'i-lucide-external-link', onSelect: () => abrirItem(e.item!) }] : []),
]]

/* ───────────── Resumo da execução ───────────── */

const aberta = computed(() => execucoes.find(e => e.id === tela.value.execucaoAberta) ?? null)
const resumoAberto = computed({
  get: () => !!aberta.value,
  set: (v) => { if (!v) tela.value.execucaoAberta = null },
})

const fatos = computed(() => {
  const e = aberta.value
  if (!e) return []
  const d = ex.value.detalhe
  return [
    { rotulo: d.origem, valor: ex.value.origens[e.origem], icone: iconeDaOrigem[e.origem] },
    e.origem === 'spaceflow' ? { rotulo: d.fluxo, valor: e.fluxo } : { rotulo: d.quem, valor: e.pessoa ? pessoaPorId(e.pessoa).nome : '' },
    ...(e.item ? [{ rotulo: d.item, valor: e.item }] : []),
    { rotulo: d.modelo, valor: modeloPorId(e.modelo)?.name ?? e.modelo },
    { rotulo: d.inicio, valor: quando(e.inicio) },
    { rotulo: d.duracao, valor: ex.value.duracao(e.segundos) },
    { rotulo: d.creditos, valor: ex.value.creditos(creditos(e)) },
  ]
})

const passos = computed(() => (aberta.value?.acoes ?? []).map((a, i) => ({
  value: i,
  acao: a,
  icon: a.resultado === 'erro' ? 'i-lucide-circle-x' : iconeDoEfeito[ferramentaPorSlug(a.ferramenta).efeito],
  title: props.t.ferramentas.nomes[a.ferramenta] ?? a.ferramenta,
  description: a.resumo,
  ui: { indicator: a.resultado === 'erro' ? 'bg-error text-inverted' : a.resultado === 'pendente' ? 'bg-warning text-inverted' : 'bg-elevated text-muted ring ring-default' },
})))

function quemDaAcao(r: ResultadoDaAcao, quem?: number) {
  if (!quem) return ''
  const d = ex.value.detalhe
  const nome = pessoaPorId(quem).nome
  return r === 'confirmada' ? d.confirmadaPor(nome) : r === 'cancelada' ? d.canceladaPor(nome) : r === 'pendente' ? d.aguardando(nome) : ''
}
</script>

<template>
  <div>
    <BarraDaLista :rotulo="ex.titulo">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="ex.buscar" size="sm" variant="soft" class="w-48" :aria-label="ex.buscar" :ui="{ trailing: 'pe-1' }">
        <template v-if="busca" #trailing>
          <UButton icon="i-lucide-circle-x" color="neutral" variant="link" size="xs" :aria-label="t.central.limparBusca" @click="busca = ''" />
        </template>
      </UInput>
      <PeriodoDaLista v-model="periodo" :t="t" />
      <template #direita>
        <UTooltip :text="ex.exportar">
          <UButton icon="i-lucide-download" color="neutral" variant="ghost" size="sm" class="text-dimmed" :aria-label="ex.exportar" @click="toast.add({ title: ex.exportar, icon: 'i-lucide-download' })" />
        </UTooltip>
      </template>
    </BarraDaLista>

    <!-- PROPOSTA: os números que vieram da aba Agentes; erros e aguardando filtram a coluna Estado.
         Os 3 cartões dividem a largura toda (correção da redatora em 2026-12-02: sem a sobra à direita). -->
    <div v-if="noPeriodoEscolhido.length" role="group" :aria-label="ex.rotuloNumeros" class="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
      <button
        v-for="(x, i) in numeros"
        :key="x.chave"
        type="button"
        :aria-pressed="soEsteEstado(x.chave)"
        class="rounded-lg border p-3 text-left transition animate-[entrada_300ms_ease-out_both] hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-primary"
        :class="soEsteEstado(x.chave) ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-default bg-default'"
        :style="{ animationDelay: `${i * 40}ms` }"
        @click="alternarEstado(x.chave)"
      >
        <span class="flex items-center gap-1.5 text-xs font-medium text-muted"><UIcon :name="x.icone" class="size-3.5" :class="x.valor ? x.cor : 'text-dimmed'" />{{ x.rotulo }}</span>
        <span class="mt-1 block text-2xl font-semibold tabular-nums text-highlighted">{{ fmt(x.valor) }}</span>
        <span class="block truncate text-xs text-dimmed">{{ x.ajuda }}</span>
      </button>
      <div class="rounded-lg border border-default bg-default p-3 animate-[entrada_300ms_ease-out_both]" :style="{ animationDelay: `${numeros.length * 40}ms` }">
        <span class="flex items-center gap-1.5 text-xs font-medium text-muted"><UIcon name="i-lucide-coins" class="size-3.5 text-primary" />{{ ex.numeros.creditos }}</span>
        <span class="mt-1 block text-2xl font-semibold tabular-nums text-highlighted">{{ fmt(creditosNoPeriodo) }}</span>
        <span class="block truncate text-xs text-dimmed">{{ ex.numeros.creditosAjuda }}</span>
      </div>
    </div>

    <!-- PROPOSTA: 2 gráficos simples acima da tabela, 1 visualização por painel -->
    <!--
      Correção da redatora em 2026-12-01: os 2 painéis têm a mesma altura, sem
      sobra embaixo do gráfico por dia. "Por agente" mostra todos os agentes,
      do que mais roda para o que menos roda, e rola dentro do painel: com 100
      agentes, o painel continua do mesmo tamanho.
    -->
    <div v-if="visiveis.length" class="mb-5 grid gap-4 lg:grid-cols-2 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
      <section class="flex h-[21rem] flex-col rounded-lg border border-default p-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porDia }}</h3>
        <p class="text-xs text-muted">{{ ex.graficos.porDiaAjuda }}</p>
        <EnChartBar :data="porDia" x="dia" y="total" :label="ex.graficos.serie" :height="250" :locale="idioma" :aria-label="ex.graficos.porDia" class="mt-3" />
      </section>
      <section class="flex h-[21rem] flex-col rounded-lg border border-default p-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porAgente }}</h3>
        <p class="mb-3 text-xs text-muted">{{ ex.graficos.porAgenteAjuda(porAgente.length) }}</p>
        <div class="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <EnChartBarList :items="porAgente" :limit="porAgente.length" :segments-legend="legendaDosEstados" :locale="idioma" interactive @select="filtrarAgente" />
        </div>
      </section>
      <section class="flex h-[21rem] flex-col rounded-lg border border-default p-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ ex.graficos.porModelo }}</h3>
        <p class="mb-3 text-xs text-muted">{{ ex.graficos.porModeloAjuda(porModelo.length) }}</p>
        <div class="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <EnChartBarList :items="porModelo" :limit="porModelo.length" :locale="idioma" />
        </div>
      </section>
    </div>

    <FiltrosNoCabecalho v-model="filtrosDaColuna" :t="t" :defs="defs">
      <EnTable
        :columns="colunas"
        :rows="linhas"
        :locale="idioma"
        :column-sizing="larguras"
        :empty-state="{ icon: 'i-lucide-activity', title: ex.vazio }"
        class="[&_tbody_tr]:cursor-pointer"
        @row-click="abrirLinha"
      >
        <template #cell-acoes="{ row }">
          <div @click.stop>
            <UDropdownMenu :items="menu(comoExecucao(row))" :content="{ align: 'start' }">
              <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" :aria-label="ex.colunas.acoes" />
            </UDropdownMenu>
          </div>
        </template>
        <template #cell-inicio="{ row }">
          <span class="whitespace-nowrap text-xs tabular-nums text-muted">{{ quando(comoExecucao(row).inicio) }}</span>
        </template>
        <template #cell-agente="{ row }">
          <span class="flex min-w-0 items-center gap-2 py-1">
            <AvatarDoAgente :cor="corDoAgente(comoExecucao(row).agente)" tamanho="sm" />
            <span class="min-w-0 truncate text-sm font-medium text-highlighted">{{ nomeDoAgente(comoExecucao(row).agente) }}</span>
            <UBadge :label="t.historico.versaoCurta(comoExecucao(row).versao)" color="neutral" variant="outline" size="sm" class="shrink-0 tabular-nums" />
          </span>
        </template>
        <template #cell-origem="{ row }">
          <span class="flex min-w-0 items-center gap-2">
            <UIcon :name="iconeDaOrigem[comoExecucao(row).origem]" class="size-4 shrink-0 text-muted" />
            <span class="flex min-w-0 flex-col">
              <span class="text-sm">{{ ex.origens[comoExecucao(row).origem] }}</span>
              <span class="truncate text-xs text-muted">{{ quemOuFluxo(comoExecucao(row)) }}</span>
            </span>
          </span>
        </template>
        <template #cell-item="{ row }">
          <span class="font-mono text-xs text-toned">{{ comoExecucao(row).item }}</span>
        </template>
        <template #cell-resumo="{ row }">
          <span class="whitespace-nowrap text-sm text-toned">{{ ex.resumo(comoExecucao(row).acoes.length, confirmadas(comoExecucao(row))) }}</span>
        </template>
        <template #cell-estado="{ row }">
          <UBadge :label="ex.estados[comoExecucao(row).estado]" :color="corDoEstado[comoExecucao(row).estado]" variant="soft" size="sm" class="whitespace-nowrap" />
        </template>
        <template #cell-duracao="{ row }">
          <span class="whitespace-nowrap text-xs tabular-nums text-muted">{{ ex.duracao(comoExecucao(row).segundos) }}</span>
        </template>
        <template #cell-creditos="{ row }">
          <span class="tabular-nums">{{ creditos(comoExecucao(row)) }}</span>
        </template>
      </EnTable>

      <BaseDaTabela v-model:pagina="pagina" v-model:por-pagina="porPagina" :t="t" :total="visiveis.length" />
    </FiltrosNoCabecalho>

    <!-- Resumo da execução -->
    <USlideover v-model:open="resumoAberto" side="right" :ui="{ content: 'max-w-xl' }">
      <template #header>
        <div v-if="aberta" class="flex min-w-0 flex-1 items-center gap-3">
          <AvatarDoAgente :cor="corDoAgente(aberta.agente)" tamanho="lg" />
          <div class="min-w-0 flex-1">
            <h2 class="truncate text-lg font-semibold text-highlighted">{{ ex.detalhe.titulo(aberta.id) }}</h2>
            <div class="mt-0.5 flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <span>{{ nomeDoAgente(aberta.agente) }}</span>
              <UBadge :label="t.historico.versaoCurta(aberta.versao)" color="neutral" variant="outline" size="sm" />
              <UBadge :label="ex.estados[aberta.estado]" :color="corDoEstado[aberta.estado]" variant="soft" size="sm" />
            </div>
          </div>
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" :aria-label="ex.detalhe.fechar" @click="resumoAberto = false" />
        </div>
      </template>

      <template #body>
        <div v-if="aberta" class="space-y-6">
          <dl class="grid grid-cols-2 gap-x-6 gap-y-3 rounded-lg border border-default p-4 text-sm">
            <div v-for="f in fatos" :key="f.rotulo" class="min-w-0 animate-[entrada_300ms_ease-out_both]">
              <dt class="text-xs text-muted">{{ f.rotulo }}</dt>
              <dd class="mt-0.5 flex items-center gap-1.5 truncate text-highlighted">
                <UIcon v-if="'icone' in f && f.icone" :name="f.icone" class="size-4 shrink-0 text-muted" />
                <span class="truncate">{{ f.valor }}</span>
              </dd>
            </div>
          </dl>

          <section>
            <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ ex.detalhe.pedido }}</h3>
            <p class="mt-2 rounded-lg bg-elevated/60 px-3 py-2.5 text-sm text-toned">{{ aberta.pedido }}</p>
          </section>

          <section>
            <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ ex.detalhe.acoes }}</h3>
            <p class="mt-1 text-xs text-muted">{{ ex.detalhe.acoesAjuda }}</p>
            <p v-if="!passos.length" class="mt-3 text-sm text-muted">{{ ex.detalhe.semAcoes }}</p>
            <UTimeline v-else :items="passos" size="sm" class="mt-4" :ui="{ description: 'mt-0.5' }">
              <template #title="{ item }">
                <span class="flex flex-wrap items-center gap-2">
                  <span class="font-medium text-highlighted">{{ item.title }}</span>
                  <UBadge :label="ex.resultados[item.acao.resultado]" :color="corDoResultado[item.acao.resultado as ResultadoDaAcao]" variant="soft" size="sm" />
                </span>
              </template>
              <template #description="{ item }">
                <span class="block text-sm text-toned">{{ item.acao.resumo }}</span>
                <span v-if="item.acao.erro" class="mt-1 flex items-start gap-1.5 text-sm text-error"><UIcon name="i-lucide-circle-alert" class="mt-0.5 size-4 shrink-0" />{{ item.acao.erro }}</span>
                <span class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted">
                  <span v-if="quemDaAcao(item.acao.resultado, item.acao.quem)" class="inline-flex items-center gap-1">
                    <UAvatar :text="pessoaPorId(item.acao.quem!).iniciais" size="3xs" />{{ quemDaAcao(item.acao.resultado, item.acao.quem) }}
                  </span>
                  <span v-if="item.acao.segundos" class="tabular-nums">{{ ex.duracao(item.acao.segundos) }}</span>
                  <span v-if="item.acao.creditos" class="tabular-nums">{{ ex.creditos(item.acao.creditos) }}</span>
                </span>
              </template>
            </UTimeline>
          </section>
        </div>
      </template>

      <template #footer>
        <div v-if="aberta" class="flex w-full flex-wrap items-center justify-end gap-2">
          <UButton v-if="aberta.item" :label="ex.detalhe.abrirItem" icon="i-lucide-external-link" color="neutral" variant="outline" @click="abrirItem(aberta.item)" />
          <UButton :label="ex.detalhe.verVersao(aberta.versao)" icon="i-lucide-history" color="neutral" variant="outline" @click="abrirVersao(aberta)" />
        </div>
      </template>
    </USlideover>
  </div>
</template>
