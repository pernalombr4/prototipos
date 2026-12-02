<script setup lang="ts">
/**
 * A tabela "Todas as execuções": a mesma em Execuções e na aba Atividade do
 * agente (pedido da redatora em 2026-12-02: reaproveitar a tabela, sem mudar
 * as colunas). Recebe a lista já passada pelo período e pelo "Filtro" do
 * painel; a busca, os filtros de coluna e a paginação valem só para ela.
 * Clicar na linha (ou "Ver o resumo" no menu) emite `abrir`; quem usa decide
 * onde o resumo abre.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Textos } from './textos'
import BaseDaTabela from './_BaseDaTabela.vue'
import AvatarDoAgente from './_AvatarDoAgente.vue'
import FiltrosNoCabecalho from './_FiltrosNoCabecalho.vue'
import { aplicarFiltros, type DefDeFiltro, type ValoresDosFiltros } from './filtroDaColuna'
import { pessoaPorId, type EstadoDaExecucao, type Execucao, type OrigemDaExecucao } from './mocks'
import { abrirVersaoDaExecucao, creditosDaExecucao, useAgentes, useTela } from './estado'

const props = defineProps<{ t: Textos, lista: Execucao[] }>()
const emit = defineEmits<{ abrir: [id: number] }>()
const agentes = useAgentes()
const tela = useTela()
const toast = useToast()
const idioma = useIdioma()
const ex = computed(() => props.t.execucoes)

const iconeDaOrigem: Record<OrigemDaExecucao, string> = { chat: 'i-lucide-message-square', spaceflow: 'i-lucide-workflow' }
const corDoEstado: Record<EstadoDaExecucao, 'success' | 'neutral' | 'error'> = { concluida: 'success', cancelada: 'neutral', erro: 'error' }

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
  const lista = props.lista.filter(x => !q || normal(`${x.id} ${nomeDoAgente(x.agente)} ${x.item ?? ''} ${x.pedido} ${quemOuFluxo(x)}`).includes(q))
  return aplicarFiltros(lista, defs.value, filtrosDaColuna.value)
})
watch([busca, () => props.lista, filtrosDaColuna, porPagina], () => { pagina.value = 1 })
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
const abrirLinha = (row: unknown) => emit('abrir', comoExecucao(row).id)

/* ───────────── Valores derivados ───────────── */

const nomeDoAgente = (s: string) => agentes.value.find(a => a.slug === s)?.name ?? s
const corDoAgente = (s: string) => agentes.value.find(a => a.slug === s)?.cor ?? '#60a5fa'
const creditos = creditosDaExecucao
const confirmadas = (e: Execucao) => e.acoes.filter(a => a.resultado === 'confirmada').length
const quando = (iso: string) => new Date(iso.replace(' ', 'T')).toLocaleString(idioma.value, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
const quemOuFluxo = (e: Execucao) => e.origem === 'spaceflow' ? e.fluxo : e.pessoa ? pessoaPorId(e.pessoa).nome : ''

/* ───────────── Ações ───────────── */

const abrirItem = (ref: string) => toast.add({ title: ex.value.abrindoItem(ref), icon: 'i-lucide-external-link' })
const menu = (e: Execucao) => [[
  { label: ex.value.menu.ver, icon: 'i-lucide-list-checks', onSelect: () => emit('abrir', e.id) },
  { label: ex.value.menu.versao(e.versao), icon: 'i-lucide-history', onSelect: () => abrirVersaoDaExecucao(tela.value, e) },
  ...(e.item ? [{ label: ex.value.menu.item, icon: 'i-lucide-external-link', onSelect: () => abrirItem(e.item!) }] : []),
]]
</script>

<template>
  <div>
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
  </div>
</template>
