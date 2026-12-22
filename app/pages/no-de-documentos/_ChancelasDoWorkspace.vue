<script setup lang="ts">
/**
 * PROPOSTA (rodadas 9 e 10): Configurações › Chancelas, o cadastro de todas as chancelas do workspace.
 *
 * Hoje o workspace não guarda chancela nenhuma (código da develop lido em 2026-12-07): a "chancela única" é um upload
 * dentro de cada tarefa ou nó, e o membro tem 1 só, em Gestão de Membros (`custom_seal`). O back já anota que a
 * chancela do membro deve sair do membro para uma tabela própria (`members.ts:27`).
 *
 * Rodada 10: o cadastro segue essa nota. Ele lista as chancelas do workspace e as dos membros, com a coluna "Pertence
 * a". O nó escolhe só entre as do workspace; a do membro entra quando o Carimbar documento recebe o membro por variável. O botão
 * Chancela do modal do membro continua e grava nesta mesma lista. As chancelas dos membros só aparecem com a opção de
 * chancela por membro ligada (`enable_stamp_custom`); o item do menu aparece sempre.
 *
 * Rodada 11: a lista segue o padrão das tabelas novas do develop, o mesmo das Tarefas Programadas (lido no código
 * em 2026-12-07: `TablesPartsDataToolbar`, `useQuickFilters`, `useTableHeaders` e `EntitySharedFilters*`):
 *  - 1ª linha da barra: Busca, o campo de data com o período, Limpar filtros e, à direita, Colunas e a seta que
 *    recolhe os filtros rápidos, com a contagem dos ativos;
 *  - 2ª linha: os filtros rápidos, botões que ligam e desligam (soft desligado, subtle na cor do filtro ligado);
 *  - cabeçalho: ordenar, rótulo e o funil do filtro da coluna. PROPOSTA: toda coluna tem filtro (no develop,
 *    algumas colunas ficam sem);
 *  - a tabela é a cópia da `EntityRendererManyTable` (`_TabelaDoEnspace.vue`), com o paginador embaixo.
 * Quem administra o workspace edita.
 */
import type { DropdownMenuItem, TableColumn } from '@nuxt/ui'
import type { ChancelaDoWorkspace } from './mocks'
import { AGORA, chancelaPorMembro, chancelas, data, pessoas } from './mocks'
import type { Textos } from './textos'
import Chancela from './_Chancela.vue'
import TabelaDoEnspace from './_TabelaDoEnspace.vue'
import FiltroDeColuna, { type Filtros } from './_FiltroDeColuna.vue'
import Paginador from './_Paginador.vue'
import { passaNosFiltros, semAsColunas } from './filtroPorColuna'

const props = defineProps<{ t: Textos }>()

const toast = useToast()
const idioma = useIdioma()
const c = computed(() => props.t.r9.cadastro)
const j = computed(() => props.t.r9.cadastro.janela)
const b = computed(() => props.t.r9.cadastro.barra)

const nomeDoMembro = (id: number | null) => pessoas.find(p => p.id === id)?.nome ?? ''
const iniciaisDoMembro = (id: number | null) => pessoas.find(p => p.id === id)?.iniciais ?? ''

/** Com a opção desligada, as chancelas dos membros não aparecem. */
const visiveis = computed(() => chancelas.value.filter(x => chancelaPorMembro.value || x.membro === null))

/* ---------- barra: busca e período ---------- */

const busca = ref('')
type Periodo = 'todos' | 'hoje' | 'semana' | 'mes'
const periodo = ref<Periodo>('todos')
const opcoesDePeriodo = computed(() => (['todos', 'hoje', 'semana', 'mes'] as const).map(p => ({ value: p, label: b.value.periodo[p] })))
function dentroDoPeriodo(iso: string) {
  const dias = { todos: Infinity, hoje: 0, semana: 7, mes: 30 }[periodo.value]
  if (dias === Infinity) return true
  const d = new Date(`${iso}T12:00:00`)
  const inicio = new Date(AGORA)
  inicio.setHours(0, 0, 0, 0)
  inicio.setDate(inicio.getDate() - dias)
  return d >= inicio && d <= AGORA
}

/* ---------- filtros rápidos (useQuickFilters) ---------- */

type Rapido = 'workspace' | 'membros' | 'semUso'
const ICONE_DO_RAPIDO: Record<Rapido, string> = { workspace: 'i-lucide-building-2', membros: 'i-lucide-user-round', semUso: 'i-lucide-circle-off' }
const COR_DO_RAPIDO: Record<Rapido, 'info' | 'success' | 'warning'> = { workspace: 'info', membros: 'success', semUso: 'warning' }
const rapidos = ref(new Set<Rapido>())
const mostrarRapidos = ref(true)
const rapidosVisiveis = computed<Rapido[]>(() => chancelaPorMembro.value ? ['workspace', 'membros', 'semUso'] : ['semUso'])
function alternarRapido(r: Rapido) {
  const s = new Set(rapidos.value)
  if (s.has(r)) s.delete(r)
  else s.add(r)
  rapidos.value = s
}
/** "Do workspace" e "Dos membros" ligados juntos somam; os outros filtros se combinam. */
function passaNosRapidos(x: ChancelaDoWorkspace) {
  const r = rapidos.value
  const doDono = !r.has('workspace') && !r.has('membros')
    || (r.has('workspace') && x.membro === null)
    || (r.has('membros') && x.membro !== null)
  return doDono && (!r.has('semUso') || (x.membro === null && x.fluxos === 0))
}

/* ---------- filtro de cada coluna ---------- */

const filtros = ref<Filtros>({})
const rotuloDoUso = (x: ChancelaDoWorkspace) => x.membro !== null ? c.value.doUsuario : c.value.fluxos(x.fluxos)
const rotuloDoDono = (x: ChancelaDoWorkspace) => x.membro === null ? c.value.doWorkspace : nomeDoMembro(x.membro)
function valor(x: ChancelaDoWorkspace, campo: string) {
  if (campo === 'chancela') return x.nome
  if (campo === 'dono') return x.membro === null ? 'workspace' : String(x.membro)
  if (campo === 'descricao') return x.descricao
  if (campo === 'fluxos') return rotuloDoUso(x)
  return ''
}
const opcoesDeDonoNoFiltro = computed(() => [
  { value: 'workspace', label: c.value.doWorkspace, icon: 'i-lucide-building-2' },
  ...[...new Set(visiveis.value.map(x => x.membro).filter(m => m !== null))]
    .map(m => ({ value: String(m), label: nomeDoMembro(m), icon: 'i-lucide-user-round' })),
])
const opcoesDeUso = computed(() => [...new Map(
  [...visiveis.value].sort((x, y) => (x.membro === null ? x.fluxos : -1) - (y.membro === null ? y.fluxos : -1))
    .map(x => [rotuloDoUso(x), { value: rotuloDoUso(x), label: rotuloDoUso(x) }]),
).values()])

watch(chancelaPorMembro, (v) => {
  if (v) return
  filtros.value = semAsColunas(filtros.value, ['dono'])
  rapidos.value = new Set([...rapidos.value].filter(r => r === 'semUso'))
})

const qtdDeFiltros = computed(() => Object.keys(filtros.value).length + rapidos.value.size + (periodo.value !== 'todos' ? 1 : 0))
const temFiltro = computed(() => qtdDeFiltros.value > 0 || !!busca.value.trim())
function limparFiltros() {
  filtros.value = {}
  rapidos.value = new Set()
  periodo.value = 'todos'
  busca.value = ''
}

const lista = computed(() => {
  const q = busca.value.trim().toLowerCase()
  return visiveis.value
    .filter(passaNosRapidos)
    .filter(x => dentroDoPeriodo(x.atualizadaEm))
    .filter(x => passaNosFiltros(filtros.value, campo => valor(x, campo)))
    .filter(x => !q || [x.nome, x.descricao, nomeDoMembro(x.membro)].some(v => v.toLowerCase().includes(q)))
})

/* ---------- ordem ---------- */

type Coluna = 'chancela' | 'dono' | 'descricao' | 'fluxos' | 'atualizada'
const ordem = ref<{ campo: Coluna, direcao: 'asc' | 'desc' }>({ campo: 'chancela', direcao: 'asc' })
function ordenar(col: Coluna) {
  if (ordem.value.campo !== col) ordem.value = { campo: col, direcao: col === 'atualizada' ? 'desc' : 'asc' }
  else ordem.value = { campo: col, direcao: ordem.value.direcao === 'asc' ? 'desc' : 'asc' }
}
function iconeDaOrdem(col: Coluna) {
  if (ordem.value.campo !== col) return 'i-lucide-arrow-down-up'
  return ordem.value.direcao === 'asc' ? 'i-lucide-arrow-up-narrow-wide' : 'i-lucide-arrow-down-wide-narrow'
}
function chaveDaOrdem(x: ChancelaDoWorkspace, col: Coluna): string | number {
  if (col === 'dono') return x.membro === null ? '' : nomeDoMembro(x.membro)
  if (col === 'descricao') return x.descricao
  if (col === 'fluxos') return x.membro === null ? x.fluxos : -1
  if (col === 'atualizada') return x.atualizadaEm
  return x.nome
}
const ordenadas = computed(() => {
  const d = ordem.value.direcao === 'asc' ? 1 : -1
  return [...lista.value].sort((x, y) => {
    const a = chaveDaOrdem(x, ordem.value.campo)
    const z = chaveDaOrdem(y, ordem.value.campo)
    return (typeof a === 'number' && typeof z === 'number' ? a - z : String(a).localeCompare(String(z), idioma.value)) * d
  })
})

/* ---------- página ---------- */

const pagina = ref(1)
const porPagina = ref(10)
watch([lista, porPagina], () => { pagina.value = 1 })
const daPagina = computed(() => ordenadas.value.slice((pagina.value - 1) * porPagina.value, pagina.value * porPagina.value))

/* ---------- colunas ---------- */

const LARGURA: Record<Coluna, number> = { chancela: 280, dono: 220, descricao: 300, fluxos: 190, atualizada: 160 }
const colunasDaTela = computed<Coluna[]>(() => (Object.keys(LARGURA) as Coluna[]).filter(col => col !== 'dono' || chancelaPorMembro.value))
const rotuloDaColuna = (col: Coluna) => c.value.colunas[col]
const colunas = computed<TableColumn<Linha>[]>(() => colunasDaTela.value.map(id => ({
  id,
  accessorKey: id,
  meta: { style: { th: { width: `${LARGURA[id]}px` }, td: { width: `${LARGURA[id]}px` } } },
})))
const visiveisNaTabela = ref<Record<string, boolean>>({})
const menuDeColunas = computed<DropdownMenuItem[]>(() => colunasDaTela.value.filter(col => col !== 'chancela').map(col => ({
  label: rotuloDaColuna(col),
  type: 'checkbox' as const,
  checked: visiveisNaTabela.value[col] !== false,
  onUpdateChecked: (v: boolean) => { visiveisNaTabela.value = { ...visiveisNaTabela.value, [col]: v } },
  onSelect: (e: Event) => e.preventDefault(),
})))

interface Linha extends Record<string, unknown> { id: number, x: ChancelaDoWorkspace }
const linhas = computed<Linha[]>(() => daPagina.value.map(x => ({ id: x.id, x })))

function menuDe(x: ChancelaDoWorkspace): DropdownMenuItem[][] {
  return [[
    { label: c.value.editar, icon: 'i-lucide-pencil', onSelect: () => abrir(x) },
    { label: c.value.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => { paraExcluir.value = x } },
  ]]
}

/* ---------- criar e editar ---------- */

const janela = ref(false)
const editando = ref<ChancelaDoWorkspace | null>(null)
/** `dono`: 'workspace' ou o id do membro, em texto, porque o select não aceita nulo. */
const form = ref({ nome: '', descricao: '', arquivo: '', url: null as string | null, dono: 'workspace' })
const tentou = ref(false)
const salvando = ref(false)
const arquivo = ref<File | null>(null)

const opcoesDeDono = computed(() => [
  { value: 'workspace', label: c.value.doWorkspace, icon: 'i-lucide-building-2' },
  ...pessoas.map(p => ({ value: String(p.id), label: p.nome, icon: 'i-lucide-user-round' })),
])
const membroDoForm = computed(() => form.value.dono === 'workspace' ? null : Number(form.value.dono))

function abrir(x: ChancelaDoWorkspace | null) {
  editando.value = x
  form.value = x
    ? { nome: x.nome, descricao: x.descricao, arquivo: x.arquivo, url: x.url, dono: x.membro === null ? 'workspace' : String(x.membro) }
    : { nome: '', descricao: '', arquivo: '', url: null, dono: 'workspace' }
  tentou.value = false
  janela.value = true
}

/** Ao escolher um membro numa chancela nova, o nome do membro preenche o campo Nome se ele estava vazio. */
watch(() => form.value.dono, (dono, antes) => {
  if (editando.value || dono === antes) return
  const nomeAntes = antes === 'workspace' ? '' : nomeDoMembro(Number(antes))
  if (dono !== 'workspace' && (!form.value.nome.trim() || form.value.nome === nomeAntes)) form.value.nome = nomeDoMembro(Number(dono))
})

watch(arquivo, (f) => {
  if (!f) return
  form.value.arquivo = f.name
  form.value.url = URL.createObjectURL(f)
  arquivo.value = null
})

const erroNome = computed(() => {
  if (!tentou.value) return undefined
  const n = form.value.nome.trim()
  if (!n) return j.value.erroNome
  const repetido = chancelas.value.some(x => x.id !== editando.value?.id && x.nome.toLowerCase() === n.toLowerCase())
  return repetido ? j.value.erroNomeRepetido : undefined
})
const erroDono = computed(() => {
  if (!tentou.value || editando.value || membroDoForm.value === null) return undefined
  const jaTem = chancelas.value.some(x => x.membro === membroDoForm.value)
  return jaTem ? j.value.erroDonoRepetido(nomeDoMembro(membroDoForm.value)) : undefined
})
const erroImagem = computed(() => tentou.value && !form.value.arquivo ? j.value.erroImagem : undefined)
const trocouImagem = computed(() => !!editando.value && form.value.arquivo !== editando.value.arquivo)
const trocouNome = computed(() => !!editando.value && form.value.nome.trim() !== editando.value.nome)

function salvar() {
  tentou.value = true
  if (erroNome.value || erroDono.value || erroImagem.value) return
  salvando.value = true
  setTimeout(() => {
    const hoje = AGORA.toISOString().slice(0, 10)
    const dados = { nome: form.value.nome.trim(), descricao: form.value.descricao.trim(), arquivo: form.value.arquivo, url: form.value.url, atualizadaEm: hoje }
    if (editando.value) {
      Object.assign(editando.value, dados)
    }
    else {
      const id = Math.max(0, ...chancelas.value.map(x => x.id)) + 1
      chancelas.value.push({ id, fluxos: 0, membro: membroDoForm.value, ...dados })
      const pessoa = pessoas.find(p => p.id === membroDoForm.value)
      if (pessoa) pessoa.custom_seal = id
    }
    salvando.value = false
    janela.value = false
    toast.add({ title: editando.value ? c.value.toastSalva : c.value.toastCriada, icon: 'i-lucide-circle-check', color: 'success' })
  }, 450)
}

/* ---------- excluir ---------- */

const paraExcluir = ref<ChancelaDoWorkspace | null>(null)
const excluindo = ref(false)
const confirmarAberto = computed({
  get: () => !!paraExcluir.value,
  set: (v: boolean) => { if (!v) paraExcluir.value = null },
})

function excluir() {
  const x = paraExcluir.value
  if (!x || x.fluxos > 0) return
  excluindo.value = true
  setTimeout(() => {
    chancelas.value = chancelas.value.filter(y => y.id !== x.id)
    const pessoa = pessoas.find(p => p.id === x.membro)
    if (pessoa) pessoa.custom_seal = null
    excluindo.value = false
    paraExcluir.value = null
    toast.add({ title: c.value.toastExcluida, icon: 'i-lucide-circle-check', color: 'success' })
  }, 450)
}
</script>

<template>
  <!-- pb-14: espaço da barra do protótipo, que fica por cima da tela -->
  <div class="flex h-full min-h-0 flex-col pb-14">
    <!-- Cabeçalho da página de configurações -->
    <div class="flex flex-wrap items-start gap-4 border-b border-default px-6 py-5">
      <div class="min-w-0 flex-1">
        <h1 class="flex items-center gap-2 text-lg font-semibold text-highlighted">
          <UIcon name="i-lucide-stamp" class="size-5 text-primary" />{{ c.titulo }}
        </h1>
        <p class="mt-1 max-w-2xl text-sm text-muted">{{ chancelaPorMembro ? c.descricaoComMembros : c.descricao }}</p>
      </div>
      <UButton :label="c.nova" icon="i-lucide-plus" class="transition-transform hover:-translate-y-0.5" @click="abrir(null)" />
    </div>

    <!-- Barra: TablesPartsDataToolbar -->
    <div class="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-default px-3 py-2 sm:px-4">
      <UChip :show="!!busca.trim()" color="error" size="sm">
        <UInput v-model="busca" :placeholder="b.busca" icon="i-lucide-search" size="sm" variant="soft" class="w-48" :aria-label="b.busca">
          <template v-if="busca" #trailing>
            <UButton icon="i-lucide-circle-x" color="neutral" variant="link" size="xs" class="p-0" :aria-label="b.limparBusca" @click="busca = ''" />
          </template>
        </UInput>
      </UChip>
      <UButton :label="b.campoDeData" icon="i-lucide-calendar" color="neutral" variant="ghost" size="sm" class="pointer-events-none text-muted" tabindex="-1" />
      <UChip :show="periodo !== 'todos'" color="primary" size="sm">
        <USelectMenu
          v-model="periodo"
          :items="opcoesDePeriodo"
          value-key="value"
          :search-input="false"
          icon="i-lucide-calendar-range"
          size="sm"
          variant="ghost"
          class="w-44"
          :aria-label="b.periodoRotulo"
        />
      </UChip>
      <UTooltip v-if="temFiltro" :text="b.limparFiltros">
        <UButton icon="i-lucide-filter-x" color="neutral" variant="ghost" size="sm" class="text-error" :aria-label="b.limparFiltros" @click="limparFiltros" />
      </UTooltip>

      <div class="ml-auto flex items-center gap-1.5">
        <UDropdownMenu :items="menuDeColunas" :content="{ align: 'end' }">
          <UTooltip :text="b.colunas">
            <UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="sm" :aria-label="b.colunas" />
          </UTooltip>
        </UDropdownMenu>
        <UTooltip :text="mostrarRapidos ? b.recolherFiltros : b.expandirFiltros">
          <UChip :show="rapidos.size > 0" :text="rapidos.size" :color="!mostrarRapidos ? 'primary' : 'neutral'" size="xl">
            <UButton
              :icon="mostrarRapidos ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
              :color="rapidos.size > 0 && !mostrarRapidos ? 'primary' : 'neutral'"
              :variant="rapidos.size > 0 && !mostrarRapidos ? 'subtle' : 'ghost'"
              size="sm"
              :aria-label="mostrarRapidos ? b.recolherFiltros : b.expandirFiltros"
              :aria-expanded="mostrarRapidos"
              @click="mostrarRapidos = !mostrarRapidos"
            />
          </UChip>
        </UTooltip>
      </div>
    </div>

    <!-- Filtros rápidos -->
    <Transition name="filtros-rapidos">
      <div v-if="mostrarRapidos" class="flex shrink-0 flex-wrap items-center gap-2 border-b border-default px-3 py-1.5 sm:px-4">
        <UButton
          v-for="r in rapidosVisiveis"
          :key="r"
          :label="c.rapidos[r]"
          :icon="ICONE_DO_RAPIDO[r]"
          :color="rapidos.has(r) ? COR_DO_RAPIDO[r] : 'neutral'"
          :variant="rapidos.has(r) ? 'subtle' : 'soft'"
          size="sm"
          class="shrink-0"
          :aria-pressed="rapidos.has(r)"
          @click="alternarRapido(r)"
        />
      </div>
    </Transition>

    <!-- Tabela: EntityRendererManyTable (cópia em _TabelaDoEnspace.vue) -->
    <div class="min-h-0 flex-1 animate-[entrada_.25s_ease-out] overflow-auto">
      <TabelaDoEnspace
        v-model:column-visibility="visiveisNaTabela"
        :data="linhas"
        :columns="colunas"
        :acoes="(l: Linha) => menuDe(l.x)"
        :rotulo-acoes="c.colunas.acoes"
        :rotulo-da-linha="(l: Linha) => c.acoesDe(l.x.nome)"
        :get-row-id="(l: Linha) => String(l.id)"
        @select="(l: Linha) => abrir(l.x)"
      >
        <!-- cabeçalhos: ordenar, rótulo e funil -->
        <template v-for="col in colunasDaTela" :key="col" #[`${col}-header`]>
          <div class="flex w-full items-center justify-start gap-1">
            <UButton
              :icon="iconeDaOrdem(col)"
              color="neutral"
              variant="link"
              size="xs"
              class="p-0"
              :class="ordem.campo === col ? 'text-primary' : 'text-dimmed hover:text-primary'"
              :aria-label="b.ordenar(rotuloDaColuna(col))"
              @click.stop="ordenar(col)"
            />
            <span class="truncate">{{ rotuloDaColuna(col) }}</span>
            <FiltroDeColuna
              v-if="col === 'dono'"
              v-model="filtros"
              class="ml-2"
              :t="t"
              campo="dono"
              :rotulo="rotuloDaColuna(col)"
              tipo="selecao"
              :opcoes="opcoesDeDonoNoFiltro"
            />
            <FiltroDeColuna
              v-else-if="col === 'fluxos'"
              v-model="filtros"
              class="ml-2"
              :t="t"
              campo="fluxos"
              :rotulo="rotuloDaColuna(col)"
              tipo="selecao"
              :opcoes="opcoesDeUso"
            />
            <FiltroDeColuna
              v-else-if="col === 'atualizada'"
              v-model="filtros"
              v-model:unico="periodo"
              class="ml-2"
              :t="t"
              campo="atualizada"
              :rotulo="rotuloDaColuna(col)"
              tipo="unico"
              padrao="todos"
              :opcoes="opcoesDePeriodo"
            />
            <FiltroDeColuna
              v-else
              v-model="filtros"
              class="ml-2"
              :t="t"
              :campo="col"
              :rotulo="rotuloDaColuna(col)"
              tipo="texto"
            />
          </div>
        </template>

        <template #chancela-cell="{ row }">
          <span class="flex items-center gap-3">
            <span class="size-9 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="row.original.x.nome" :rotulo="`${row.original.x.nome} · ${t.r9.chancela.chancela}`" :url="row.original.x.url" /></span>
            <span class="min-w-0">
              <span class="block truncate font-medium text-highlighted">{{ row.original.x.nome }}</span>
              <span class="block truncate text-xs text-muted">{{ row.original.x.arquivo }}</span>
            </span>
          </span>
        </template>
        <template #dono-cell="{ row }">
          <span v-if="row.original.x.membro === null" class="flex items-center gap-2 text-sm text-toned">
            <UIcon name="i-lucide-building-2" class="size-4 text-muted" />{{ rotuloDoDono(row.original.x) }}
          </span>
          <span v-else class="flex items-center gap-2 text-sm text-default">
            <UAvatar :text="iniciaisDoMembro(row.original.x.membro)" size="2xs" />{{ rotuloDoDono(row.original.x) }}
          </span>
        </template>
        <template #descricao-cell="{ row }">
          <span class="block truncate text-sm text-toned">{{ row.original.x.descricao || '-' }}</span>
        </template>
        <template #fluxos-cell="{ row }">
          <UBadge v-if="row.original.x.membro !== null" color="neutral" variant="subtle" size="sm" icon="i-lucide-user-round">{{ c.doUsuario }}</UBadge>
          <UBadge v-else :color="row.original.x.fluxos ? 'primary' : 'neutral'" variant="subtle" size="sm" icon="i-lucide-network">{{ c.fluxos(row.original.x.fluxos) }}</UBadge>
        </template>
        <template #atualizada-cell="{ row }">
          <span class="text-sm text-toned">{{ data(row.original.x.atualizadaEm, t.locale) }}</span>
        </template>

        <template #empty>
          <div class="flex flex-col items-center gap-3 py-12 text-center">
            <UIcon name="i-lucide-stamp" class="size-8 text-dimmed" />
            <p class="text-sm text-muted">{{ c.vazioFiltrado }}</p>
            <UButton v-if="temFiltro" :label="b.limparFiltros" icon="i-lucide-filter-x" color="neutral" variant="outline" size="sm" @click="limparFiltros" />
          </div>
        </template>
      </TabelaDoEnspace>
    </div>
    <Paginador v-model:pagina="pagina" v-model:por-pagina="porPagina" :t="t" :total="lista.length" />

    <!-- Nova chancela e Editar chancela -->
    <UModal v-model:open="janela" :title="editando ? j.editar : j.nova" :ui="{ content: 'max-w-lg' }">
      <template #body>
        <div class="space-y-4">
          <UFormField v-if="chancelaPorMembro" :label="j.dono" :help="editando ? j.donoFixo : j.donoInstrucao" :error="erroDono" required>
            <USelect v-model="form.dono" :items="opcoesDeDono" :disabled="!!editando" class="w-full" />
          </UFormField>
          <UFormField :label="j.nome" :help="j.nomeInstrucao" :error="erroNome" required>
            <UInput v-model="form.nome" :placeholder="j.nomePlaceholder" class="w-full" />
          </UFormField>
          <UAlert v-if="trocouNome && editando && editando.fluxos > 0" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :description="j.avisoNome" />
          <UFormField :label="j.descricao" :help="j.descricaoInstrucao">
            <UInput v-model="form.descricao" :placeholder="j.descricaoPlaceholder" class="w-full" />
          </UFormField>
          <UFormField :label="j.imagem" :error="erroImagem" required>
            <div v-if="form.arquivo" class="flex items-center gap-3 rounded-lg border border-default p-2.5">
              <span class="size-14 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="form.nome || '?'" :rotulo="`${form.nome || ''} · ${t.r9.chancela.chancela}`" :url="form.url" /></span>
              <span class="min-w-0 flex-1 truncate text-sm text-default">{{ form.arquivo }}</span>
              <UButton :label="j.trocar" icon="i-lucide-image-up" color="neutral" variant="outline" size="sm" @click="form.arquivo = ''; form.url = null" />
            </div>
            <UFileUpload
              v-else
              v-model="arquivo"
              accept="image/png,image/jpeg"
              :label="j.soltar"
              :description="j.formatos"
              icon="i-lucide-image-up"
              class="min-h-28 w-full"
            />
          </UFormField>
          <UAlert v-if="trocouImagem && editando && editando.membro !== null" color="info" variant="subtle" icon="i-lucide-info" :description="j.avisoTrocaMembro(nomeDoMembro(editando.membro))" />
          <UAlert v-else-if="trocouImagem && editando && editando.fluxos > 0" color="info" variant="subtle" icon="i-lucide-info" :description="j.avisoTroca(editando.fluxos)" />
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="j.cancelar" color="neutral" variant="outline" @click="janela = false" />
          <UButton :label="j.salvar" icon="i-lucide-check" :loading="salvando" @click="salvar" />
        </div>
      </template>
    </UModal>

    <!-- Excluir: bloqueado enquanto algum fluxo usa a chancela do workspace -->
    <UModal v-model:open="confirmarAberto" :title="paraExcluir ? c.excluirTitulo(paraExcluir.nome) : ''" :ui="{ content: 'max-w-md' }">
      <template #body>
        <UAlert v-if="paraExcluir && paraExcluir.fluxos > 0" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :description="c.naoExclui(paraExcluir.fluxos)" />
        <div v-else-if="paraExcluir && paraExcluir.membro !== null" class="space-y-3">
          <p class="text-sm text-toned">{{ c.excluirDescricao }}</p>
          <UAlert color="warning" variant="subtle" icon="i-lucide-triangle-alert" :description="c.excluirMembro(nomeDoMembro(paraExcluir.membro))" />
        </div>
        <p v-else class="text-sm text-toned">{{ c.excluirDescricao }}</p>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="j.cancelar" color="neutral" variant="outline" @click="paraExcluir = null" />
          <UButton :label="c.confirmarExcluir" icon="i-lucide-trash-2" color="error" :loading="excluindo" :disabled="!!paraExcluir && paraExcluir.fluxos > 0" @click="excluir" />
        </div>
      </template>
    </UModal>
  </div>
</template>

<style scoped>
/* A fileira de filtros rápidos recolhe como no develop (`TablesPartsDataToolbar`, transição de 0.15s). */
.filtros-rapidos-enter-active,
.filtros-rapidos-leave-active {
  transition: all 0.15s ease;
  overflow: hidden;
}
.filtros-rapidos-enter-from,
.filtros-rapidos-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
  border-bottom-width: 0;
}
.filtros-rapidos-enter-to,
.filtros-rapidos-leave-from {
  opacity: 1;
  max-height: 80px;
}
</style>
