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
 * Agentes vieram para cá, os que servem a execuções. Agente, origem e estado
 * saíram da barra e viraram filtro na própria coluna, como nas tabelas de
 * itens e de tarefas.
 *
 * Correção da redatora em 2026-12-02: sem "Aguardando confirmação" em lugar
 * nenhum (cartão, estado, filtro, gráfico, passo do resumo). O produto não tem
 * esse dado, e mostrar quem está devendo uma confirmação seria invasivo.
 *
 * Correção da redatora em 2026-12-02 (2ª): o topo segue o Painel de tarefas do
 * develop. Na barra, o "Filtro" com etiquetas (agente, origem, modelo, estado)
 * e o seletor de período do SDK; os 2 valem para os cartões, os gráficos e a
 * tabela. Cartão e gráfico não filtram mais a tabela: abrem a lista lateral
 * (_PainelDeExecucoes.vue). A busca e os filtros de coluna ficam na tabela e
 * valem só para ela.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Textos } from './textos'
import BarraDaLista from './_BarraDaLista.vue'
import BaseDaTabela from './_BaseDaTabela.vue'
import AvatarDoAgente from './_AvatarDoAgente.vue'
import FiltrosNoCabecalho from './_FiltrosNoCabecalho.vue'
import FiltrosDoPainel from './_FiltrosDoPainel.vue'
import PainelDeExecucoes from './_PainelDeExecucoes.vue'
import { aplicarFiltros, type DefDeFiltro, type ValoresDosFiltros } from './filtroDaColuna'
import { execucoes, pessoaPorId, type EstadoDaExecucao, type Execucao, type OrigemDaExecucao, type ResultadoDaAcao } from './mocks'
import { ferramentaPorSlug, iconeDoEfeito, modeloPorId } from './catalogo'
import { creditosDaExecucao, dimensoesDasExecucoes, filtrarPeloPainel, noPeriodoDoPainel, PERIODO_DO_PAINEL, textoDoPeriodo, useAgentes, useTela, type PeriodoDoPainel } from './estado'

const props = defineProps<{ t: Textos }>()
const agentes = useAgentes()
const tela = useTela()
const toast = useToast()
const idioma = useIdioma()
const ex = computed(() => props.t.execucoes)

const iconeDaOrigem: Record<OrigemDaExecucao, string> = { chat: 'i-lucide-message-square', spaceflow: 'i-lucide-workflow' }
const corDoEstado: Record<EstadoDaExecucao, 'success' | 'neutral' | 'error'> = { concluida: 'success', cancelada: 'neutral', erro: 'error' }
const corDoResultado: Record<ResultadoDaAcao, 'success' | 'neutral' | 'error'> = { feita: 'neutral', confirmada: 'success', cancelada: 'neutral', erro: 'error' }

/* ───────────── Período e filtros do painel (valem para tudo) ───────────── */

const periodo = ref<PeriodoDoPainel>(PERIODO_DO_PAINEL)
/* Quem chega pelo "Ver execuções" de um agente já entra com o filtro Agente. */
const filtrosDoPainel = ref<Record<string, string[]>>(tela.value.filtroExecucoes ? { agente: [tela.value.filtroExecucoes] } : {})
onMounted(() => { tela.value.filtroExecucoes = null })

const doPeriodo = computed(() => (tela.value.dados === 'vazio' ? [] : execucoes).filter(x => noPeriodoDoPainel(x.inicio, periodo.value)))
const dimensoes = computed(() => dimensoesDasExecucoes(doPeriodo.value, props.t, agentes.value))
const doPainel = computed(() => filtrarPeloPainel(doPeriodo.value, filtrosDoPainel.value))
const textoDoIntervalo = computed(() => textoDoPeriodo(periodo.value, idioma.value, ex.value.intervalo))

/* ───────────── Busca e filtros da tabela (valem só para ela) ───────────── */

const busca = ref('')
const pagina = ref(1)
const porPagina = ref(25)
const filtrosDaColuna = ref<ValoresDosFiltros>({})

const ESTADOS: EstadoDaExecucao[] = ['concluida', 'cancelada', 'erro']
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
const visiveis = computed(() => {
  const q = normal(busca.value.trim())
  const lista = doPainel.value.filter(x => !q || normal(`${x.id} ${nomeDoAgente(x.agente)} ${x.item ?? ''} ${x.pedido} ${quemOuFluxo(x)}`).includes(q))
  return aplicarFiltros(lista, defs.value, filtrosDaColuna.value)
})
watch([busca, periodo, filtrosDoPainel, filtrosDaColuna, porPagina], () => { pagina.value = 1 })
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
const creditos = creditosDaExecucao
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
  ui: { indicator: a.resultado === 'erro' ? 'bg-error text-inverted' : 'bg-elevated text-muted ring ring-default' },
})))

function quemDaAcao(r: ResultadoDaAcao, quem?: number) {
  if (!quem) return ''
  const d = ex.value.detalhe
  const nome = pessoaPorId(quem).nome
  return r === 'confirmada' ? d.confirmadaPor(nome) : r === 'cancelada' ? d.canceladaPor(nome) : ''
}
</script>

<template>
  <div>
    <!-- PROPOSTA: a barra do Painel de tarefas. Filtro e período valem para os cartões, os gráficos e a tabela. -->
    <BarraDaLista :rotulo="ex.titulo">
      <FiltrosDoPainel v-model="filtrosDoPainel" :t="t" :dimensoes="dimensoes" />
      <template #direita>
        <span class="hidden text-xs text-muted sm:inline">{{ textoDoIntervalo }}</span>
        <EnDashboardPeriodPicker v-model="periodo" size="sm" :locale="idioma" />
        <UTooltip :text="ex.exportar">
          <UButton icon="i-lucide-download" color="neutral" variant="ghost" size="sm" class="text-dimmed" :aria-label="ex.exportar" @click="toast.add({ title: ex.exportar, icon: 'i-lucide-download' })" />
        </UTooltip>
      </template>
    </BarraDaLista>

    <!-- PROPOSTA: os números e os gráficos, os mesmos do Desempenho de cada agente (_PainelDeExecucoes.vue). -->
    <PainelDeExecucoes :t="t" :lista="doPainel" @abrir="id => (tela.execucaoAberta = id)" />

    <!-- A tabela: a busca e os filtros de coluna valem só para ela. -->
    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-sm font-semibold text-highlighted">{{ ex.todas }}</h3>
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="ex.buscar" size="sm" variant="soft" class="w-56" :aria-label="ex.buscar" :ui="{ trailing: 'pe-1' }">
        <template v-if="busca" #trailing>
          <UButton icon="i-lucide-circle-x" color="neutral" variant="link" size="xs" :aria-label="t.central.limparBusca" @click="busca = ''" />
        </template>
      </UInput>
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
