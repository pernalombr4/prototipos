<script setup lang="ts">
/**
 * PROPOSTA. A tela de 1 base: as coleções à esquerda, a busca por palavra ou por significado, os filtros rápidos de
 * status e validade, a tabela das entradas com o chip de validade e a ação em lote; na aba "Onde é usada", os
 * agentes e os fluxos que usam a base.
 *
 * Quem só vê a base enxerga só as entradas publicadas e não tem as ações de escrita.
 * A busca por significado é simulada (sinônimos e pontuação em `mocks.ts`); no produto, é a busca semântica do
 * en-knowledge, a mesma que o agente usa.
 */
import type { Base, Entrada, Perfil } from './mocks'
import { buscarPalavra, buscarSignificado, daqui, entradas, iaLe, nivelDe, novoId, pode, validadeDe } from './mocks'
import type { Textos } from './textos'
import BarraDaLista from './_BarraDaLista.vue'
import TabelaPadrao from './_TabelaPadrao.vue'
import RodapeDaLista from './_RodapeDaLista.vue'
import OndeEUsada from './_OndeEUsada.vue'

const props = defineProps<{ t: Textos, base: Base, perfil: Perfil, carregando?: boolean }>()
const emit = defineEmits<{
  voltar: []
  abrirEntrada: [entrada: Entrada | null, colecaoId: number | null]
  configurar: []
  perguntar: []
  importar: []
  abrirFluxo: [id: number]
  ligarAgente: []
}>()
const aba = defineModel<'entradas' | 'uso'>('aba', { default: 'entradas' })
const toast = useToast()

const nivelBase = computed(() => nivelDe(props.perfil, props.base))
const podeEditar = computed(() => pode(nivelBase.value, 'editar'))
const podeAdministrar = computed(() => pode(nivelBase.value, 'administrar'))

/* ---------- Coleções ---------- */

const colecoesVisiveis = computed(() => props.base.colecoes.filter(c => nivelDe(props.perfil, props.base, c.id)))
const colecaoAtiva = ref<number | 'todas' | 'sem'>('todas')
watch(() => props.base.id, () => { colecaoAtiva.value = 'todas'; selecionadas.value = [] })
const restrita = (id: number) => props.base.permissoes.some(r => r.colecaoId === id)

const daBase = computed(() => entradas.value.filter((e) => {
  if (e.baseId !== props.base.id) return false
  const n = nivelDe(props.perfil, props.base, e.colecaoId)
  if (!n) return false
  return pode(n, 'editar') || e.status === 'publicada'
}))
const contagem = (id: number | 'sem') => daBase.value.filter(e => id === 'sem' ? e.colecaoId === null : e.colecaoId === id).length

const novaColecao = ref('')
const novaColecaoAberta = ref(false)
function criarColecao() {
  const nome = novaColecao.value.trim()
  if (!nome) return
  const id = novoId()
  props.base.colecoes.push({ id, nome })
  colecaoAtiva.value = id
  novaColecao.value = ''
  novaColecaoAberta.value = false
  toast.add({ title: props.t.base.colecaoCriada(nome), color: 'success', icon: 'i-lucide-folder-plus' })
}

/* ---------- Busca e filtros ---------- */

const modo = ref<'palavra' | 'significado'>('palavra')
const busca = ref('')
const rapido = ref<Rapido>('todas')
const filtros = ref<Record<string, any>>({})

const daColecao = computed(() => daBase.value.filter(e => colecaoAtiva.value === 'todas' ? true : colecaoAtiva.value === 'sem' ? e.colecaoId === null : e.colecaoId === colecaoAtiva.value))

type Rapido = 'todas' | 'publicadas' | 'rascunhos' | 'arquivadas' | 'vencidas' | 'vencem'
function passa(e: Entrada, f: Rapido) {
  const v = validadeDe(e, props.base).estado
  switch (f) {
    case 'publicadas': return e.status === 'publicada'
    case 'rascunhos': return e.status === 'rascunho'
    case 'arquivadas': return e.status === 'arquivada'
    case 'vencidas': return e.status !== 'arquivada' && v === 'vencida'
    case 'vencem': return e.status !== 'arquivada' && v === 'vence'
    default: return true
  }
}
const rapidos = computed(() => (['todas', 'publicadas', 'rascunhos', 'arquivadas', 'vencidas', 'vencem'] as const)
  .filter(f => podeEditar.value || f === 'todas' || f === 'vencidas' || f === 'vencem')
  .map(f => ({ valor: f, rotulo: props.t.base.filtros[f]!, n: daColecao.value.filter(e => passa(e, f)).length })))

const doRapido = computed(() => daColecao.value.filter(e => passa(e, rapido.value)))
const candidatas = computed(() => modo.value === 'significado' && busca.value.trim() ? buscarSignificado(doRapido.value, busca.value) : null)
const relevancias = computed(() => new Map((candidatas.value ?? []).map(c => [c.entrada.id, c.score])))
const linhas = computed(() => candidatas.value ? candidatas.value.map(c => c.entrada) : buscarPalavra(doRapido.value, busca.value))

const camposNaTabela = computed(() => props.base.campos.filter(c => c.tipo === 'lista').slice(0, 2))

const colunas = computed(() => {
  const c = props.t.base.colunas
  const significado = modo.value === 'significado' && !!busca.value.trim()
  return [
    { key: 'acoes', label: c.acoes },
    ...(significado ? [{ key: 'relevancia', label: c.relevancia, ajuda: props.t.base.ajudaRelevancia }] : []),
    { key: 'titulo', label: c.titulo, ordenavel: !significado, filtro: 'texto' as const },
    ...(colecaoAtiva.value === 'todas' && props.base.colecoes.length ? [{ key: 'colecao', label: c.colecao, ordenavel: !significado, filtro: 'opcoes' as const, opcoes: colecoesVisiveis.value.map(x => ({ valor: x.nome, rotulo: x.nome })) }] : []),
    ...camposNaTabela.value.filter(f => !(f.id === 'pais' && colecaoAtiva.value !== 'todas')).map(f => ({ key: `campo:${f.id}`, label: f.nome, ordenavel: !significado, filtro: 'opcoes' as const, opcoes: (f.opcoes ?? []).map(o => ({ valor: o, rotulo: o })) })),
    { key: 'status', label: c.status, ordenavel: !significado, filtro: 'opcoes' as const, opcoes: (['rascunho', 'publicada', 'arquivada'] as const).map(s => ({ valor: s, rotulo: props.t.status[s]! })) },
    { key: 'validade', label: c.validade, ordenavel: !significado, ajuda: props.t.base.ajudaValidade },
    { key: 'atualizada', label: c.atualizada, ordenavel: !significado, filtro: 'data' as const },
  ]
})

const nomeDaColecao = (id: number | null) => props.base.colecoes.find(c => c.id === id)?.nome ?? props.t.base.semColecao

function valor(e: Entrada, key: string): string | number | Date {
  if (key === 'titulo') return e.titulo
  if (key === 'colecao') return nomeDaColecao(e.colecaoId)
  if (key.startsWith('campo:')) return e.campos[key.slice(6)] ?? ''
  if (key === 'status') return e.status
  if (key === 'validade') return e.validaAte ?? daqui(9999)
  if (key === 'atualizada') return e.atualizadaEm
  return ''
}

const temFiltro = computed(() => Object.values(filtros.value).some(Boolean) || rapido.value !== 'todas')
function limparFiltros() {
  filtros.value = {}
  rapido.value = 'todas'
}

const filtradas = ref(0)
const iaConta = computed(() => daBase.value.filter(e => iaLe(e, props.base)).length)

/* ---------- Validade e status na tabela ---------- */

function chipDaValidade(e: Entrada) {
  const v = validadeDe(e, props.base)
  const t = props.t.validade
  if (v.estado === 'sem') return { rotulo: t.sem, cor: 'neutral' as const, icone: 'i-lucide-infinity' }
  if (v.estado === 'vencida') return { rotulo: t.vencida(v.dias), cor: 'error' as const, icone: 'i-lucide-calendar-x' }
  if (v.estado === 'vence') return { rotulo: t.vence(v.dias), cor: 'warning' as const, icone: 'i-lucide-calendar-clock' }
  return { rotulo: t.valida(props.t.data(e.validaAte!)), cor: 'neutral' as const, icone: 'i-lucide-calendar-check' }
}
const corDoStatus = { rascunho: 'neutral', publicada: 'success', arquivada: 'neutral' } as const
const varianteDoStatus = { rascunho: 'outline', publicada: 'soft', arquivada: 'soft' } as const

/* ---------- Ações de 1 entrada ---------- */

function menuDe(e: Entrada) {
  const t = props.t.base.menu
  const edita = pode(nivelDe(props.perfil, props.base, e.colecaoId), 'editar')
  return [[
    { label: t.abrir, icon: 'i-lucide-arrow-up-right', onSelect: () => emit('abrirEntrada', e, e.colecaoId) },
    ...(edita ? [{ label: t.duplicar, icon: 'i-lucide-copy', onSelect: () => duplicar(e) }] : []),
    ...(edita ? [e.status === 'arquivada'
      ? { label: t.restaurar, icon: 'i-lucide-archive-restore', onSelect: () => mudarStatus([e.id], 'publicada', props.t.base.restauradaUma) }
      : { label: t.arquivar, icon: 'i-lucide-archive', onSelect: () => mudarStatus([e.id], 'arquivada', props.t.base.arquivadaUma) }] : []),
  ], ...(edita ? [[{ label: t.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => pedirExclusao([e.id]) }]] : [])]
}

function duplicar(e: Entrada) {
  const nova: Entrada = { ...structuredClone(toRaw(e)), id: novoId(), titulo: `${e.titulo} (2)`, status: 'rascunho', origem: 'tela', origemDetalhe: undefined, versoes: [], atualizadaEm: new Date() }
  entradas.value.unshift(nova)
  toast.add({ title: props.t.base.duplicada, color: 'success', icon: 'i-lucide-copy' })
}

/* ---------- Ação em lote ---------- */

const selecionadas = ref<number[]>([])
watch([colecaoAtiva, rapido, modo], () => { selecionadas.value = [] })

function mudarStatus(ids: number[], status: Entrada['status'], msg: string) {
  for (const e of entradas.value) if (ids.includes(e.id)) { e.status = status; e.atualizadaEm = new Date() }
  selecionadas.value = []
  toast.add({ title: msg, color: 'success' })
}
function renovar() {
  const n = selecionadas.value.length
  for (const e of entradas.value) if (selecionadas.value.includes(e.id)) { e.validaAte = daqui(365); e.atualizadaEm = new Date() }
  selecionadas.value = []
  toast.add({ title: props.t.base.lote.feito.renovar(n), color: 'success', icon: 'i-lucide-calendar-check' })
}
function mover(id: number | null) {
  const n = selecionadas.value.length
  for (const e of entradas.value) if (selecionadas.value.includes(e.id)) e.colecaoId = id
  selecionadas.value = []
  toast.add({ title: props.t.base.lote.feito.mover(n, nomeDaColecao(id)), color: 'success', icon: 'i-lucide-folder-input' })
}
const menuMover = computed(() => [[
  ...props.base.colecoes.map(c => ({ label: c.nome, icon: 'i-lucide-folder', onSelect: () => mover(c.id) })),
  { label: props.t.base.semColecao, icon: 'i-lucide-folder-x', onSelect: () => mover(null) },
]])

const aExcluir = ref<number[]>([])
const excluirAberto = ref(false)
function pedirExclusao(ids: number[]) {
  aExcluir.value = ids
  excluirAberto.value = true
}
function excluir() {
  const n = aExcluir.value.length
  entradas.value = entradas.value.filter(e => !aExcluir.value.includes(e.id))
  selecionadas.value = selecionadas.value.filter(id => !aExcluir.value.includes(id))
  excluirAberto.value = false
  toast.add({ title: n === 1 ? props.t.base.excluidaUma : props.t.base.lote.feito.excluir(n), color: 'success', icon: 'i-lucide-trash-2' })
}

const abas = computed(() => [
  { label: props.t.base.abas.entradas, value: 'entradas', icon: 'i-lucide-file-text' },
  { label: props.t.base.abas.uso, value: 'uso', icon: 'i-lucide-plug-zap' },
])
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <!-- Cabeçalho da base -->
    <div class="shrink-0 px-4 pt-3">
      <UButton :label="t.base.voltar" icon="i-lucide-arrow-left" color="neutral" variant="link" size="xs" class="-ml-1 px-1" @click="emit('voltar')" />
      <div class="mt-1 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div class="flex min-w-0 flex-1 items-start gap-3">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><UIcon :name="base.icone" class="size-5" /></span>
          <div class="min-w-0">
            <h1 class="text-lg font-semibold leading-tight text-highlighted">{{ base.nome }}</h1>
            <p class="mt-0.5 line-clamp-2 max-w-2xl text-sm text-muted">{{ base.descricao }}</p>
            <UTooltip :text="base.ia.ativa ? t.base.iaResumoAjuda : undefined">
              <span class="mt-1.5 inline-flex items-center gap-1.5 text-xs" :class="base.ia.ativa ? 'text-primary' : 'text-muted'">
                <UIcon :name="base.ia.ativa ? 'i-lucide-bot' : 'i-lucide-bot-off'" class="size-3.5" />
                {{ base.ia.ativa ? t.base.iaResumo(iaConta, daBase.length) : t.base.iaDesligada }}
              </span>
            </UTooltip>
          </div>
        </div>
        <div class="flex shrink-0 flex-wrap items-center gap-2">
          <UButton :label="t.base.perguntar" icon="i-lucide-sparkles" color="neutral" variant="outline" size="sm" @click="emit('perguntar')" />
          <UButton v-if="podeEditar" :label="t.base.importar" icon="i-lucide-import" color="neutral" variant="outline" size="sm" @click="emit('importar')" />
          <UTooltip v-if="podeAdministrar" :text="t.base.configurar">
            <UButton icon="i-lucide-settings-2" color="neutral" variant="outline" size="sm" :aria-label="t.base.configurar" @click="emit('configurar')" />
          </UTooltip>
          <UButton v-if="podeEditar" :label="t.base.novaEntrada" icon="i-lucide-plus" size="sm" class="transition-transform hover:-translate-y-0.5" @click="emit('abrirEntrada', null, typeof colecaoAtiva === 'number' ? colecaoAtiva : null)" />
        </div>
      </div>
      <UTabs v-model="aba" :items="abas" :content="false" variant="link" size="sm" class="mt-3" />
    </div>

    <!-- Onde é usada -->
    <OndeEUsada v-if="aba === 'uso'" :t="t" :base="base" :pode-administrar="podeAdministrar" @abrir-fluxo="id => emit('abrirFluxo', id)" @ligar-agente="emit('ligarAgente')" />

    <div v-else class="flex min-h-0 flex-1">
      <!-- Coleções -->
      <nav v-if="base.colecoes.length || podeEditar" class="hidden w-56 shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-default p-3 md:flex" :aria-label="t.base.colecoes">
        <p class="px-2 pb-1 text-xs font-medium text-muted">{{ t.base.colecoes }}</p>
        <button
          v-for="c in [{ id: 'todas' as const, nome: t.base.todas, n: daBase.length }, ...colecoesVisiveis.map(x => ({ id: x.id, nome: x.nome, n: contagem(x.id) })), ...(contagem('sem') ? [{ id: 'sem' as const, nome: t.base.semColecao, n: contagem('sem') }] : [])]"
          :key="c.id"
          type="button"
          class="flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors"
          :class="colecaoAtiva === c.id ? 'bg-primary/10 font-medium text-primary' : 'text-toned hover:bg-elevated'"
          :aria-current="colecaoAtiva === c.id ? 'true' : undefined"
          @click="colecaoAtiva = c.id"
        >
          <UIcon :name="c.id === 'todas' ? 'i-lucide-layers' : c.id === 'sem' ? 'i-lucide-folder-x' : 'i-lucide-folder'" class="size-4 shrink-0" />
          <span class="min-w-0 flex-1 truncate">{{ c.nome }}</span>
          <UTooltip v-if="typeof c.id === 'number' && restrita(c.id)" :text="t.base.colecaoRestrita">
            <UIcon name="i-lucide-lock" class="size-3.5 text-muted" /><span class="sr-only">{{ t.base.colecaoRestrita }}</span>
          </UTooltip>
          <span class="text-xs tabular-nums text-muted">{{ c.n }}</span>
        </button>
        <UPopover v-if="podeEditar" v-model:open="novaColecaoAberta" :content="{ side: 'right', align: 'start' }">
          <UButton :label="t.base.novaColecao" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" class="mt-1 justify-start" />
          <template #content>
            <form class="flex w-64 flex-col gap-2 p-3" @submit.prevent="criarColecao">
              <UFormField :label="t.base.nomeDaColecao">
                <UInput v-model="novaColecao" autofocus class="w-full" />
              </UFormField>
              <UButton type="submit" :label="t.base.criarColecao" size="sm" class="self-end" :disabled="!novaColecao.trim()" />
            </form>
          </template>
        </UPopover>
      </nav>

      <div class="flex min-w-0 flex-1 flex-col">
        <BarraDaLista v-model:busca="busca" :t="t" :placeholder="modo === 'palavra' ? t.base.buscar : t.base.buscarSignificado" :tem-filtro="temFiltro" @limpar-filtros="limparFiltros">
          <template #busca>
            <UTooltip :text="t.base.modoAjuda">
              <UTabs
                v-model="modo"
                :items="[{ label: t.base.modoPalavra, value: 'palavra', icon: 'i-lucide-text-search' }, { label: t.base.modoSignificado, value: 'significado', icon: 'i-lucide-sparkles' }]"
                :content="false"
                size="xs"
                variant="pill"
                :ui="{ list: 'p-0.5' }"
              />
            </UTooltip>
          </template>
        </BarraDaLista>

        <div class="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-3 py-3 sm:px-4">
          <UAlert v-if="base.legada" color="info" variant="subtle" icon="i-lucide-history" :description="t.base.legadaAviso" />
          <UAlert v-if="!podeEditar && nivelBase" color="neutral" variant="subtle" icon="i-lucide-eye" :description="t.base.somenteVer(base.dono)" />

          <!-- Filtros rápidos -->
          <div class="flex flex-wrap items-center gap-1.5">
            <UButton
              v-for="f in rapidos"
              :key="f.valor"
              size="xs"
              :color="rapido === f.valor ? 'primary' : 'neutral'"
              :variant="rapido === f.valor ? 'soft' : 'ghost'"
              :aria-pressed="rapido === f.valor"
              @click="rapido = f.valor"
            >
              {{ f.rotulo }}
              <span class="tabular-nums" :class="rapido === f.valor ? 'text-primary' : 'text-muted'">{{ f.n }}</span>
            </UButton>
          </div>

          <!-- Selecionadas (cópia do bloco da tabela de itens, com as ações da base) -->
          <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="-translate-y-1 opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
            <div v-if="selecionadas.length" class="flex flex-wrap items-center gap-2 rounded-md border border-primary/30 bg-primary/5 px-3 py-2">
              <span class="text-sm font-medium text-primary">{{ t.base.lote.selecionadas(selecionadas.length) }}</span>
              <USeparator orientation="vertical" class="mx-1 h-5" />
              <UButton :label="t.base.lote.publicar" icon="i-lucide-send" size="xs" color="neutral" variant="outline" @click="mudarStatus(selecionadas, 'publicada', t.base.lote.feito.publicar(selecionadas.length))" />
              <UDropdownMenu :items="menuMover">
                <UButton :label="t.base.lote.mover" icon="i-lucide-folder-input" trailing-icon="i-lucide-chevron-down" size="xs" color="neutral" variant="outline" />
              </UDropdownMenu>
              <UButton :label="t.base.lote.renovar" icon="i-lucide-calendar-plus" size="xs" color="neutral" variant="outline" @click="renovar" />
              <UButton :label="t.base.lote.arquivar" icon="i-lucide-archive" size="xs" color="neutral" variant="outline" @click="mudarStatus(selecionadas, 'arquivada', t.base.lote.feito.arquivar(selecionadas.length))" />
              <UButton :label="t.base.lote.excluir" icon="i-lucide-trash-2" size="xs" color="error" variant="outline" @click="pedirExclusao([...selecionadas])" />
              <UButton :label="t.base.lote.limpar" size="xs" color="neutral" variant="link" class="ml-auto" @click="selecionadas = []" />
            </div>
          </Transition>

          <TabelaPadrao
            v-model:filtros="filtros"
            v-model:selecionadas="selecionadas"
            :t="t"
            :colunas="colunas"
            :linhas="linhas"
            :valor="valor"
            :carregando="carregando"
            :selecao="podeEditar"
            :rotulo-da-linha="(e: Entrada) => e.titulo"
            :vazio="busca.trim() ? (modo === 'significado' ? t.base.vazioSignificado : t.base.vazioBusca) : colecaoAtiva === 'todas' ? t.base.vazio : t.base.vazioColecao"
            @filtradas="n => filtradas = n"
            @linha="e => emit('abrirEntrada', e, e.colecaoId)"
          >
            <template #cell-acoes="{ row }">
              <UDropdownMenu :items="menuDe(row)" :content="{ align: 'start' }">
                <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.lista.acoesDe(row.titulo)" @click.stop />
              </UDropdownMenu>
            </template>
            <template #cell-relevancia="{ row }">
              <span class="flex w-20 items-center gap-2">
                <UProgress :model-value="Math.round((relevancias.get(row.id) ?? 0) * 100)" size="xs" class="w-10" aria-hidden="true" />
                <span class="text-xs tabular-nums text-muted">{{ t.base.relevancia(Math.round((relevancias.get(row.id) ?? 0) * 100)) }}</span>
              </span>
            </template>
            <template #cell-titulo="{ row }">
              <span class="flex min-w-0 max-w-md flex-col gap-0.5">
                <span class="flex items-center gap-1.5">
                  <span class="truncate font-medium text-highlighted">{{ row.titulo }}</span>
                  <UTooltip v-if="!iaLe(row, base) && base.ia.ativa && row.status === 'publicada'" :text="t.base.iaNaoLe">
                    <UIcon name="i-lucide-bot-off" class="size-3.5 shrink-0 text-dimmed" />
                  </UTooltip>
                </span>
                <span v-if="row.anexos.length" class="flex items-center gap-1 text-xs text-muted">
                  <UIcon name="i-lucide-paperclip" class="size-3" />{{ row.anexos.length }}
                  <UIcon v-if="row.anexos.some((a: any) => a.status === 'falhou')" name="i-lucide-file-warning" class="size-3 text-warning" />
                </span>
              </span>
            </template>
            <template #cell-colecao="{ row }"><span class="text-muted">{{ nomeDaColecao(row.colecaoId) }}</span></template>
            <template v-for="f in camposNaTabela" :key="f.id" #[`cell-campo:${f.id}`]="{ row }">
              <span class="text-default">{{ row.campos[f.id] }}</span>
            </template>
            <template #cell-status="{ row }">
              <span class="flex flex-wrap items-center gap-1">
                <UBadge :label="t.status[row.status]" :color="corDoStatus[row.status as keyof typeof corDoStatus]" :variant="varianteDoStatus[row.status as keyof typeof varianteDoStatus]" size="sm" />
                <UBadge v-if="row.status === 'rascunho' && row.origem === 'ia'" :label="t.base.seloIa" color="primary" variant="soft" size="sm" icon="i-lucide-sparkles" />
              </span>
            </template>
            <template #cell-validade="{ row }">
              <UBadge v-if="row.status !== 'arquivada'" :label="chipDaValidade(row).rotulo" :color="chipDaValidade(row).cor" :icon="chipDaValidade(row).icone" variant="subtle" size="sm" />
              <span v-else class="text-xs text-dimmed">{{ chipDaValidade(row).rotulo }}</span>
            </template>
            <template #cell-atualizada="{ row }"><span class="text-muted">{{ t.data(row.atualizadaEm) }}</span></template>
          </TabelaPadrao>

          <RodapeDaLista :t="t" :total="filtradas" />
        </div>
      </div>
    </div>

    <UModal v-model:open="excluirAberto" :title="t.base.lote.excluirTitulo(aExcluir.length)" :description="t.base.lote.excluirTexto" :ui="{ content: 'sm:max-w-md' }">
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.bases.cancelar" color="neutral" variant="outline" @click="excluirAberto = false" />
          <UButton :label="t.base.lote.excluir" color="error" icon="i-lucide-trash-2" @click="excluir" />
        </div>
      </template>
    </UModal>
  </div>
</template>
