<script setup lang="ts">
/**
 * PROPOSTA. A tela de 1 base: voltar e as abas no topo (sem bloco de título, como Agentes de IA); na aba Entradas, a
 * barra das listas do produto (busca da base, seleção, engrenagem com Configurar e Importar, Perguntar ao BENI e
 * Nova entrada, filtros rápidos na 2ª linha), as coleções à esquerda e a tabela; na aba "Onde é usada", os agentes e
 * os fluxos que usam a base.
 *
 * Quem só vê a base enxerga só as entradas publicadas e não tem as ações de escrita.
 */
import type { Base, Entrada, Perfil } from './mocks'
import { daqui, entradas, nivelDe, novoId, pode, validadeDe } from './mocks'
import type { Textos } from './textos'
import BarraDaLista from './_BarraDaLista.vue'
import PassosDoPrimeiroAcesso from './_PassosDoPrimeiroAcesso.vue'
import TabelaPadrao from './_TabelaPadrao.vue'
import RodapeDaLista from './_RodapeDaLista.vue'
import OndeEUsada from './_OndeEUsada.vue'
import AvatarDoBeni from './_AvatarDoBeni.vue'

const beniPerto = ref(false)
const beniChamando = ref(false)
const estadoDoBeni = computed(() => beniPerto.value ? 'speaking' : beniChamando.value ? 'celebrate' : 'idle')
let chamada: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const chamar = () => { beniChamando.value = true; setTimeout(() => { beniChamando.value = false }, 2000) }
  setTimeout(chamar, 1200)
  chamada = setInterval(chamar, 12000)
})
onBeforeUnmount(() => clearInterval(chamada))

const props = defineProps<{ t: Textos, base: Base, perfil: Perfil, carregando?: boolean, estado?: 'cheio' | 'vazio' | 'primeiro' | 'carregando' | 'erro', filtroInicial?: string }>()
const emit = defineEmits<{
  voltar: []
  abrirEntrada: [entrada: Entrada | null, colecaoId: number | null]
  editarEntrada: [entrada: Entrada]
  configurar: []
  perguntar: []
  importar: []
  abrirFluxo: [id: number]
  buscar: []
  recarregar: []
}>()
const aba = defineModel<'entradas' | 'uso'>('aba', { default: 'entradas' })
const toast = useToast()

const nivelBase = computed(() => nivelDe(props.perfil, props.base))
const podeEditar = computed(() => pode(nivelBase.value, 'editar'))
const podeAdministrar = computed(() => pode(nivelBase.value, 'administrar'))

/* ---------- Coleções ---------- */

const semDados = computed(() => props.estado === 'vazio' || props.estado === 'primeiro')
const colecoesVisiveis = computed(() => props.estado === 'primeiro' ? [] : props.base.colecoes.filter(c => nivelDe(props.perfil, props.base, c.id)))
const colecaoAtiva = ref<number | 'todas' | 'sem'>('todas')
watch(() => props.base.id, () => { colecaoAtiva.value = 'todas'; selecionadas.value = [] })

const daBase = computed(() => semDados.value ? [] : entradas.value.filter((e) => {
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

const rapido = ref<Rapido>((props.filtroInicial as Rapido) || 'todas')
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
const ICONES: Record<Rapido, string> = { todas: 'i-lucide-layers', publicadas: 'i-lucide-circle-check', rascunhos: 'i-lucide-pencil-line', arquivadas: 'i-lucide-archive', vencidas: 'i-lucide-calendar-x', vencem: 'i-lucide-calendar-clock' }
const rapidos = computed(() => (['publicadas', 'rascunhos', 'arquivadas', 'vencidas', 'vencem'] as const)
  .filter(f => podeEditar.value || f === 'vencidas' || f === 'vencem')
  .map(f => ({ valor: f, rotulo: `${props.t.base.filtros[f]!} (${daColecao.value.filter(e => passa(e, f)).length})`, icone: ICONES[f], cor: f === 'vencidas' ? 'error' as const : f === 'vencem' ? 'warning' as const : 'primary' as const })))

const linhas = computed(() => daColecao.value.filter(e => passa(e, rapido.value)))

const camposNaTabela = computed(() => props.base.campos.filter(c => c.tipo === 'lista').slice(0, 2))

const colunas = computed(() => {
  const c = props.t.base.colunas
  return [
    { key: 'acoes', label: c.acoes },
    { key: 'titulo', label: c.titulo, ordenavel: true, filtro: 'texto' as const },
    { key: 'arquivos', label: c.arquivos, ordenavel: true, filtro: 'texto' as const },
    ...(colecaoAtiva.value === 'todas' && props.base.colecoes.length ? [{ key: 'colecao', label: c.colecao, ordenavel: true, filtro: 'opcoes' as const, opcoes: colecoesVisiveis.value.map(x => ({ valor: x.nome, rotulo: x.nome })) }] : []),
    ...camposNaTabela.value.filter(f => !(f.id === 'pais' && colecaoAtiva.value !== 'todas')).map(f => ({ key: `campo:${f.id}`, label: f.nome, ordenavel: true, filtro: 'opcoes' as const, opcoes: (f.opcoes ?? []).map(o => ({ valor: o, rotulo: o })) })),
    { key: 'status', label: c.status, ordenavel: true, filtro: 'opcoes' as const, opcoes: (['rascunho', 'publicada', 'arquivada'] as const).map(s => ({ valor: s, rotulo: props.t.status[s]! })) },
    { key: 'validade', label: c.validade, ordenavel: true, filtro: 'data' as const, ajuda: props.t.base.ajudaValidade },
    { key: 'criada', label: c.criada, ordenavel: true, filtro: 'data' as const },
    { key: 'atualizada', label: c.atualizada, ordenavel: true, filtro: 'data' as const },
  ]
})

const criadaEm = (e: Entrada) => e.versoes[0]?.em ?? e.atualizadaEm

const nomeDaColecao = (id: number | null) => props.base.colecoes.find(c => c.id === id)?.nome ?? props.t.base.semColecao

function valor(e: Entrada, key: string): string | number | Date {
  if (key === 'titulo') return e.titulo
  if (key === 'arquivos') return e.anexos.length
  if (key === 'criada') return criadaEm(e)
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
const menuDaBarra = computed(() => [[
  ...(podeAdministrar.value ? [{ label: props.t.base.configurarBase, icon: 'i-lucide-settings-2', onSelect: () => emit('configurar') }] : []),
  ...(podeEditar.value ? [{ label: props.t.base.importarEntradas, icon: 'i-lucide-upload', onSelect: () => emit('importar') }] : []),
]])

/* ---------- Validade e status na tabela ---------- */

function chipDaValidade(e: Entrada) {
  const v = validadeDe(e, props.base)
  const t = props.t.validade
  if (v.estado === 'sem') return { rotulo: t.sem, dica: '', cor: 'neutral' as const, icone: 'i-lucide-infinity' }
  const rotulo = props.t.data(e.validaAte!)
  if (v.estado === 'vencida') return { rotulo, dica: t.vencida(v.dias), cor: 'error' as const, icone: 'i-lucide-calendar-x' }
  if (v.estado === 'vence') return { rotulo, dica: t.vence(v.dias), cor: 'warning' as const, icone: 'i-lucide-calendar-clock' }
  return { rotulo, dica: t.vence(v.dias), cor: 'neutral' as const, icone: 'i-lucide-calendar-check' }
}
const corDoArquivo = { fila: 'text-muted', indexando: 'text-info', pronto: 'text-success', falhou: 'text-error' } as const
const corDoStatus = { rascunho: 'neutral', publicada: 'success', arquivada: 'neutral' } as const
const varianteDoStatus = { rascunho: 'outline', publicada: 'soft', arquivada: 'soft' } as const

/* ---------- Ações de 1 entrada ---------- */

function menuDe(e: Entrada) {
  const t = props.t.base.menu
  const edita = pode(nivelDe(props.perfil, props.base, e.colecaoId), 'editar')
  const copiar = { label: t.copiarLink, icon: 'i-lucide-link', onSelect: () => toast.add({ title: t.linkCopiado, color: 'success', icon: 'i-lucide-link' }) }
  if (!edita) return [[copiar]]
  const status = (['publicada', 'rascunho'] as const).filter(s => s !== e.status)
  return [[
    { label: t.editar, icon: 'i-lucide-pencil', onSelect: () => emit('editarEntrada', e) },
    { label: t.duplicar, icon: 'i-lucide-copy', onSelect: () => duplicar(e) },
    { label: t.alterarStatus, icon: 'i-lucide-move-right', children: [status.map(s => ({ label: props.t.status[s], onSelect: () => mudarStatus([e.id], s, props.t.entrada.salva) }))] },
    e.status === 'arquivada'
      ? { label: t.restaurar, icon: 'i-lucide-archive-restore', onSelect: () => mudarStatus([e.id], 'publicada', props.t.base.restauradaUma) }
      : { label: t.arquivar, icon: 'i-lucide-archive', onSelect: () => mudarStatus([e.id], 'arquivada', props.t.base.arquivadaUma) },
    { label: t.lixeira, icon: 'i-lucide-trash-2', onSelect: () => pedirExclusao([e.id]) },
    copiar,
  ]]
}

function duplicar(e: Entrada) {
  const nova: Entrada = { ...structuredClone(toRaw(e)), id: novoId(), titulo: `${e.titulo} (2)`, status: 'rascunho', origem: 'tela', origemDetalhe: undefined, versoes: [], atualizadaEm: new Date() }
  entradas.value.unshift(nova)
  toast.add({ title: props.t.base.duplicada, color: 'success', icon: 'i-lucide-copy' })
}

/* ---------- Ação em lote ---------- */

const selecionadas = ref<number[]>([])
watch([colecaoAtiva, rapido], () => { selecionadas.value = [] })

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
const menuDoLote = computed(() => [[
  { label: props.t.base.lote.mover, icon: 'i-lucide-folder-input', children: [[
    ...props.base.colecoes.map(c => ({ label: c.nome, icon: 'i-lucide-folder', onSelect: () => mover(c.id) })),
    { label: props.t.base.semColecao, icon: 'i-lucide-folder-x', onSelect: () => mover(null) },
  ]] },
  { label: props.t.base.lote.renovar, icon: 'i-lucide-calendar-plus', slot: 'renovar' as const, onSelect: renovar },
  { label: props.t.base.lote.arquivar, icon: 'i-lucide-archive', onSelect: () => mudarStatus(selecionadas.value, 'arquivada', props.t.base.lote.feito.arquivar(selecionadas.value.length)) },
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
    <div class="flex shrink-0 items-start gap-2 px-3 pb-2 pt-5 sm:px-4">
      <UTooltip :text="t.base.voltarPara">
        <UButton icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="sm" class="mt-0.5" :aria-label="t.base.voltarPara" @click="emit('voltar')" />
      </UTooltip>
      <div class="min-w-0 flex-1">
        <h1 class="truncate text-2xl font-bold tracking-tight text-highlighted">{{ base.nome }}</h1>
        <p v-if="base.descricao" class="mt-1 line-clamp-1 text-sm text-muted">{{ base.descricao }}</p>
      </div>
    </div>
    <div class="shrink-0 px-3 sm:px-4">
      <UTabs v-model="aba" :items="abas" :content="false" variant="link" class="min-w-0" />
    </div>

    <!-- Onde é usada -->
    <OndeEUsada v-if="aba === 'uso'" :t="t" :base="base" :pode-administrar="podeAdministrar" :estado="estado" @abrir-fluxo="id => emit('abrirFluxo', id)" />

    <div v-else class="flex min-h-0 flex-1">
      <!-- Coleções -->
      <nav v-if="colecoesVisiveis.length || podeEditar" class="hidden w-56 shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-default p-3 md:flex" :aria-label="t.base.colecoes">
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
        <BarraDaLista :t="t" :rotulo-busca="t.base.buscar" :rotulo-criar="podeEditar ? t.base.novaEntrada : undefined" :tem-filtro="temFiltro" :menu="menuDaBarra" @buscar="emit('buscar')" @criar="emit('abrirEntrada', null, typeof colecaoAtiva === 'number' ? colecaoAtiva : null)" @limpar-filtros="limparFiltros">
          <template v-if="selecionadas.length" #esquerda>
            <div class="flex flex-wrap items-center justify-center rounded-md bg-muted p-1">
              <span class="text-nowrap px-1 text-xs font-medium text-success">{{ t.base.lote.selecionadas(selecionadas.length) }}</span>
              <USeparator orientation="vertical" class="h-5 px-2" />
              <UTooltip :text="t.base.lote.publicar">
                <UButton icon="i-lucide-send" size="sm" color="neutral" variant="ghost" :aria-label="t.base.lote.publicar" @click="mudarStatus(selecionadas, 'publicada', t.base.lote.feito.publicar(selecionadas.length))" />
              </UTooltip>
              <UDropdownMenu :items="menuDoLote">
                <template #renovar-label="{ item }">
                  <UTooltip :text="t.base.lote.renovarAjuda" :content="{ side: 'right', sideOffset: 16 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                    <span>{{ item.label }}</span>
                  </UTooltip>
                </template>
                <UTooltip :text="t.base.lote.mais">
                  <UButton icon="i-lucide-ellipsis" size="sm" color="neutral" variant="ghost" :aria-label="t.base.lote.mais" />
                </UTooltip>
              </UDropdownMenu>
              <UTooltip :text="t.base.lote.excluir">
                <UButton icon="i-lucide-trash-2" size="sm" color="error" variant="ghost" :aria-label="t.base.lote.excluir" @click="pedirExclusao([...selecionadas])" />
              </UTooltip>
              <UTooltip :text="t.base.lote.limpar">
                <UButton icon="i-lucide-x" size="sm" color="neutral" variant="ghost" :aria-label="t.base.lote.limpar" @click="selecionadas = []" />
              </UTooltip>
            </div>
          </template>
          <UTooltip :text="t.base.perguntar">
            <UButton
              color="neutral"
              variant="ghost"
              size="sm"
              square
              class="overflow-visible rounded-full p-0"
              :class="{ 'motion-safe:animate-bounce': beniChamando && !beniPerto }"
              :aria-label="t.base.perguntar"
              @click="emit('perguntar')"
              @mouseenter="beniPerto = true"
              @mouseleave="beniPerto = false"
              @focus="beniPerto = true"
              @blur="beniPerto = false"
            >
              <AvatarDoBeni tamanho="lg" class="-m-3" :estado="estadoDoBeni" />
            </UButton>
          </UTooltip>
          <template #filtros>
            <UButton
              v-for="f in rapidos"
              :key="f.valor"
              size="sm"
              :icon="f.icone"
              :label="f.rotulo"
              :color="rapido === f.valor ? f.cor : 'neutral'"
              :variant="rapido === f.valor ? 'subtle' : 'soft'"
              :aria-pressed="rapido === f.valor"
              class="shrink-0"
              @click="rapido = rapido === f.valor ? 'todas' : f.valor"
            />
          </template>
        </BarraDaLista>

        <div class="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-3 py-3 sm:px-4">
          <UAlert v-if="base.legada" color="info" variant="subtle" icon="i-lucide-history" :description="t.base.legadaAviso" />
          <UAlert v-if="!podeEditar && nivelBase" color="neutral" variant="subtle" icon="i-lucide-eye" :description="t.base.somenteVer(base.dono)" />

          <UEmpty
            v-if="semDados"
            variant="naked"
            size="sm"
            class="my-auto"
            :ui="{ header: 'max-w-md', description: 'text-pretty' }"
            :icon="estado === 'primeiro' ? 'i-lucide-library-big' : 'i-lucide-file-text'"
            :title="estado === 'primeiro' ? t.estados.basePrimeiroTitulo(base.nome) : t.estados.baseVazioTitulo"
            :description="estado === 'primeiro' ? t.estados.basePrimeiroTexto : t.estados.baseVazioTexto"
            :actions="podeEditar ? [
              { label: t.base.novaEntrada, icon: 'i-lucide-plus', onClick: () => emit('abrirEntrada', null, null) },
              { label: t.base.importarEntradas, icon: 'i-lucide-upload', color: 'neutral', variant: 'outline', onClick: () => emit('importar') },
            ] : undefined"
          >
            <template v-if="estado === 'primeiro'" #description>
              <PassosDoPrimeiroAcesso :texto="t.estados.basePrimeiroTexto" :passos="t.estados.passosBase" />
            </template>
          </UEmpty>
          <UEmpty
            v-else-if="estado === 'erro'"
            variant="naked"
            class="my-auto"
            icon="i-lucide-cloud-off"
            :title="t.estados.baseErroTitulo"
            :description="t.bases.erroTexto"
            :actions="[{ label: t.bases.tentarDeNovo, icon: 'i-lucide-rotate-cw', color: 'neutral', variant: 'outline', onClick: () => emit('recarregar') }]"
          />
          <TabelaPadrao
            v-else
            v-model:filtros="filtros"
            v-model:selecionadas="selecionadas"
            :t="t"
            :colunas="colunas"
            :linhas="linhas"
            :valor="valor"
            :carregando="carregando || estado === 'carregando'"
            :selecao="podeEditar"
            :rotulo-da-linha="(e: Entrada) => e.titulo"
            :vazio="temFiltro ? t.base.vazioBusca : colecaoAtiva === 'todas' ? t.base.vazio : t.base.vazioColecao"
            @filtradas="n => filtradas = n"
            @linha="e => emit('abrirEntrada', e, e.colecaoId)"
          >
            <template #cell-acoes="{ row }">
              <UDropdownMenu :items="menuDe(row)" :content="{ align: 'start' }">
                <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.lista.acoesDe(row.titulo)" @click.stop />
              </UDropdownMenu>
            </template>
            <template #cell-titulo="{ row }">
              <span class="block min-w-0 max-w-md truncate font-medium text-highlighted">{{ row.titulo }}</span>
            </template>
            <template #cell-arquivos="{ row }">
              <UPopover v-if="row.anexos.length" mode="hover" :open-delay="300" :content="{ align: 'start', side: 'bottom' }">
                <span class="-mx-2 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-muted transition-colors hover:bg-primary/20" @click.stop>
                  <UIcon name="i-lucide-paperclip" class="size-3.5" /><span class="tabular-nums">{{ row.anexos.length }}</span>
                </span>
                <template #content>
                  <div class="w-80 p-2 text-sm">
                    <p class="px-2 pb-1 pt-1 text-xs font-medium text-muted">{{ t.base.arquivosTitulo(row.anexos.length) }}</p>
                    <ul>
                      <li v-for="a in row.anexos" :key="a.id" class="flex items-start gap-2.5 rounded-md px-2 py-1.5">
                        <UIcon :name="a.nome.toLowerCase().endsWith('.pdf') ? 'i-lucide-file-text' : 'i-lucide-file'" class="mt-0.5 size-4 shrink-0 text-muted" />
                        <span class="min-w-0 flex-1">
                          <span class="block break-words text-highlighted">{{ a.nome }}</span>
                          <span class="block text-xs text-muted">{{ a.tamanhoKb }} KB · <span :class="corDoArquivo[a.status as keyof typeof corDoArquivo]">{{ t.base.statusDoArquivo[a.status] }}</span></span>
                        </span>
                      </li>
                    </ul>
                  </div>
                </template>
              </UPopover>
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
              <UTooltip v-if="row.status !== 'arquivada'" :text="chipDaValidade(row).dica" :disabled="!chipDaValidade(row).dica">
                <UBadge :label="chipDaValidade(row).rotulo" :color="chipDaValidade(row).cor" :icon="chipDaValidade(row).icone" variant="subtle" size="sm" class="tabular-nums" />
              </UTooltip>
              <span v-else class="text-xs tabular-nums text-dimmed">{{ chipDaValidade(row).rotulo }}</span>
            </template>
            <template #cell-criada="{ row }"><span class="text-muted">{{ t.data(criadaEm(row)) }}</span></template>
            <template #cell-atualizada="{ row }"><span class="text-muted">{{ t.data(row.atualizadaEm) }}</span></template>
          </TabelaPadrao>

          <RodapeDaLista :t="t" :total="filtradas" :carregando="carregando || estado === 'carregando'" />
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
