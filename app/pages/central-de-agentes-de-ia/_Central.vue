<script setup lang="ts">
/**
 * A lista de agentes. Continua em cards, como no produto (regra 15), com o que
 * a pessoa precisa para decidir sem abrir o agente: status, modelo,
 * ferramentas que pedem confirmação, arquivos, dono e uso.
 *
 * Rodada 6 (pedido da redatora em 2026-12-01): dividida em "Do workspace" e
 * "Do sistema", com o número de cada parte, como os Manuais de revisão. A
 * busca e o filtro de origem continuam e valem para as 2 partes.
 *
 * Rodada 7: alternador Cards e Tabela. A tabela é a EnTable das outras abas,
 * com a coluna Ações primeiro, a seleção na barra, as ações em lote (Ativar,
 * Desativar, Definir dono, Excluir) e o filtro em cada coluna, como nas
 * tabelas de itens e de tarefas. O filtro de origem ativo aparece em chip.
 *
 * Correção da redatora em 2026-12-01: a aba Agentes fica sem números e sem a
 * fila de pendências. Erros, confirmações e créditos foram para Execuções;
 * "Sem dono" virou opção do filtro da coluna Dono.
 *
 * Correção da redatora em 2026-12-01: a Tabela é uma lista só, sem os 2
 * grupos dos Cards. Os agentes do sistema entram como linhas, com o selo
 * Sistema, o menu deles (abrir no chat e duplicar) e sem as ações em lote.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Textos } from './textos'
import AvatarDoAgente from './_AvatarDoAgente.vue'
import BarraDaLista from './_BarraDaLista.vue'
import BaseDaTabela from './_BaseDaTabela.vue'
import SelecionadosDaLista from './_SelecionadosDaLista.vue'
import FiltrosNoCabecalho from './_FiltrosNoCabecalho.vue'
import DefinirDono from './_DefinirDono.vue'
import { agentesDoSistema, EU, modelosDeAgente, pessoaPorId, type Agente } from './mocks'
import { iconeDoProvedor, modeloPorId } from './catalogo'
import { formatarData, useAgentes, useEscopo, useTela, useVisaoDaCentral } from './estado'
import { aplicarFiltros, type DefDeFiltro, type ValoresDosFiltros } from './filtroDaColuna'

const props = defineProps<{ t: Textos }>()
const agentes = useAgentes()
const tela = useTela()
const mostra = useEscopo()
const toast = useToast()
const idioma = useIdioma()
const visao = useVisaoDaCentral()

type Filtro = 'todos' | 'sistema' | 'workspace' | 'meus'
const filtro = ref<Filtro>('todos')
const busca = ref('')
const ordem = ref<'recentes' | 'uso' | 'nome' | 'creditos'>('recentes')

/* Linha da Tabela: agente do workspace ou do sistema. */
type Linha = Agente & { sistema?: boolean }
const semDono = (a: Linha) => !a.sistema && !!pessoaPorId(a.dono)?.saiu
const doWorkspace = computed(() => tela.value.dados === 'vazio' ? [] : agentes.value)
const numeroFmt = (n: number) => n.toLocaleString(idioma.value)
watch(() => mostra('desempenho'), (v) => { if (!v && ordem.value === 'creditos') ordem.value = 'recentes' })

/* ───────────── Filtro em cada coluna da Tabela ───────────── */

const SEM_DONO = 'sem-dono'
const filtrosDaColuna = ref<ValoresDosFiltros>({})
const SISTEMA = 'sistema'
const defs = computed<DefDeFiltro<Linha>[]>(() => {
  const c = props.t.central.colunas
  const unicos = <T,>(l: T[]) => [...new Set(l)]
  const l: DefDeFiltro<Linha>[] = [
    { key: 'agente', label: c.agente, tipo: 'texto', valor: a => `${a.name} ${a.slug}` },
    { key: 'status', label: c.status, tipo: 'opcoes', opcoes: (['active', 'inactive'] as const).map(s => ({ valor: s, rotulo: props.t.central.status[s] })), valor: a => a.status },
    { key: 'modelo', label: c.modelo, tipo: 'opcoes', opcoes: unicos(doWorkspace.value.map(a => a.model)).map(m => ({ valor: m, rotulo: modeloPorId(m)?.name ?? m, icone: iconeDoProvedor[modeloPorId(m)!.provider] })), valor: a => a.model },
    { key: 'ferramentas', label: c.ferramentas, tipo: 'numero', valor: a => ligadas(a) },
    {
      key: 'dono',
      label: c.dono,
      tipo: 'opcoes',
      opcoes: [
        { valor: SEM_DONO, rotulo: props.t.central.semDono, icone: 'i-lucide-user-x' },
        { valor: SISTEMA, rotulo: props.t.central.sistema, icone: 'i-lucide-lock' },
        ...unicos(doWorkspace.value.map(a => a.dono)).map(d => ({ valor: String(d), rotulo: pessoaPorId(d).nome })),
      ],
      valor: a => a.sistema ? [SISTEMA] : semDono(a) ? [String(a.dono), SEM_DONO] : [String(a.dono)],
    },
  ]
  if (mostra('desempenho')) l.push({ key: 'conversas', label: c.conversas, tipo: 'numero', valor: a => a.uso.conversas }, { key: 'creditos', label: c.creditos, tipo: 'numero', valor: a => a.uso.creditos })
  l.push({ key: 'editado', label: c.editado, tipo: 'data', valor: a => a.atualizadoEm })
  return l
})

const contagem = computed(() => ({
  todos: doWorkspace.value.length + agentesDoSistema.length,
  sistema: agentesDoSistema.length,
  workspace: doWorkspace.value.length,
  meus: doWorkspace.value.filter(a => a.dono === EU || a.editores.includes(EU)).length,
}))

const normal = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const visiveis = computed(() => {
  const q = normal(busca.value.trim())
  let lista = doWorkspace.value
  if (filtro.value === 'sistema') lista = []
  if (filtro.value === 'meus') lista = lista.filter(a => a.dono === EU || a.editores.includes(EU))
  if (q) lista = lista.filter(a => normal(`${a.name} ${a.description} ${a.slug} ${pessoaPorId(a.dono).nome}`).includes(q))
  const ordenada = [...lista].sort((a, b) => {
    if (ordem.value === 'uso') return b.uso.conversas - a.uso.conversas
    if (ordem.value === 'nome') return a.name.localeCompare(b.name)
    if (ordem.value === 'creditos') return b.uso.creditos - a.uso.creditos
    return b.atualizadoEm.localeCompare(a.atualizadoEm)
  })
  return ordenada
})

const sistemaVisiveis = computed(() => {
  if (filtro.value === 'workspace' || filtro.value === 'meus') return []
  const q = normal(busca.value.trim())
  return agentesDoSistema.filter(a => !q || normal(`${a.name} ${a.description}`).includes(q))
})

/* A Tabela junta os 2 grupos numa lista só e aplica o filtro de cada coluna. */
const comoLinha = (s: typeof agentesDoSistema[number]): Linha => ({
  ...s,
  sistema: true,
  role: '', approach: '', instructions: '', rules: [], writing_style: 'concise', model: '', modelosPermitidos: [],
  type: 'chat', status: 'active', source: 'system', icon: 'i-lucide-bot', ferramentas: {}, arquivos: [], skills: [],
  usarDoWorkspace: false, acesso: 'todos', acessoAlvos: [], editores: [], dono: 0, sugestoes: [],
  uso: { conversas: 0, pessoas: 0, creditos: 0, positivas: 0, negativas: 0, confirmacoes: 0, canceladas: 0 },
  atualizadoEm: '',
} as unknown as Linha)
const daTabela = computed<Linha[]>(() => aplicarFiltros<Linha>([...visiveis.value, ...sistemaVisiveis.value.map(comoLinha)], defs.value, filtrosDaColuna.value))

const filtros = computed(() => (['todos', 'workspace', 'meus', 'sistema'] as Filtro[]).map(f => ({ value: f, label: `${props.t.central.filtros[f]} (${contagem.value[f]})` })))
const ordens = computed(() => (['recentes', 'uso', 'nome', 'creditos'] as const).filter(o => o !== 'creditos' || mostra('desempenho')).map(o => ({ value: o, label: props.t.central.ordens[o] })))

/* Chips dos filtros ativos (rodada 7) */
const chips = computed(() => {
  const l: { chave: string, rotulo: string, limpar: () => void }[] = []
  if (filtro.value !== 'todos') l.push({ chave: 'origem', rotulo: props.t.central.filtros[filtro.value], limpar: () => { filtro.value = 'todos' } })
  return l
})
function limparFiltros() {
  filtrosDaColuna.value = {}
  filtro.value = 'todos'
  busca.value = ''
}

function abrir(a: Agente, aba: 'essencial' | 'testar' = 'essencial') {
  tela.value.editando = a.slug
  tela.value.abaDoEditor = aba
  tela.value.editorAberto = true
}

function abrirNoChat(slug: string) {
  tela.value.chatAgente = slug
  tela.value.cenario = 'novo'
  tela.value.chatAberto = true
}

function duplicar(nome: string, base?: Agente) {
  const fonte = base ?? agentes.value[0]!
  const novo: Agente = JSON.parse(JSON.stringify(fonte))
  novo.slug = `${fonte.slug}-copia-${Date.now() % 1000}`
  novo.name = props.t.central.copia(nome)
  novo.dono = EU
  novo.editores = [EU]
  novo.uso = { conversas: 0, pessoas: 0, creditos: 0, positivas: 0, negativas: 0, confirmacoes: 0, canceladas: 0 }
  novo.atualizadoEm = '2026-11-16'
  agentes.value.unshift(novo)
  toast.add({ title: props.t.central.duplicado(nome), icon: 'i-lucide-copy', color: 'success' })
}

function alternarStatus(a: Agente) {
  a.status = a.status === 'active' ? 'inactive' : 'active'
  toast.add({ title: a.status === 'active' ? props.t.central.ativado : props.t.central.desativado, icon: 'i-lucide-power', color: 'neutral' })
}

const excluindo = ref<Agente | null>(null)
function excluir() {
  if (!excluindo.value) return
  agentes.value = agentes.value.filter(a => a.slug !== excluindo.value!.slug)
  excluindo.value = null
  toast.add({ title: props.t.central.excluido, icon: 'i-lucide-trash-2', color: 'neutral' })
}

function menu(a: Agente): DropdownMenuItem[][] {
  const m = props.t.central.menu
  return [
    [
      { label: m.editar, icon: 'i-lucide-pencil', onSelect: () => abrir(a) },
      { label: m.testar, icon: 'i-lucide-flask-conical', onSelect: () => abrir(a, 'testar') },
      { label: m.abrirNoChat, icon: 'i-lucide-message-square', onSelect: () => abrirNoChat(a.slug) },
      { label: m.duplicar, icon: 'i-lucide-copy', onSelect: () => duplicar(a.name, a) },
      { label: m.definirDono, icon: 'i-lucide-user-check', onSelect: () => { definindoDono.value = [a] } },
    ],
    [
      { label: a.status === 'active' ? m.desativar : m.ativar, icon: 'i-lucide-power', onSelect: () => alternarStatus(a) },
      { label: m.excluir, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => { excluindo.value = a } },
    ],
  ]
}

function menuDoSistema(slug: string, nome: string): DropdownMenuItem[] {
  const m = props.t.central.menu
  return [
    { label: m.abrirNoChat, icon: 'i-lucide-message-square', onSelect: () => abrirNoChat(slug) },
    { label: m.duplicar, icon: 'i-lucide-copy', onSelect: () => duplicar(nome) },
  ]
}

/* ───────────── Tabela e ações em lote (rodada 7) ───────────── */

const definindoDono = ref<Agente[]>([])
const selecionados = ref<Linha[]>([])
const selecao = computed({
  get: () => selecionados.value as unknown as Record<string, unknown>[],
  set: (v: Record<string, unknown>[]) => { selecionados.value = v as unknown as Linha[] },
})
watch(daTabela, (v) => { selecionados.value = selecionados.value.filter(x => v.some(l => l.slug === x.slug)) })
watch(visao, () => { selecionados.value = [] })

const pagina = ref(1)
const porPagina = ref(25)
watch([busca, filtro, filtrosDaColuna, ordem, porPagina], () => { pagina.value = 1 })
const daPagina = computed(() => daTabela.value.slice((pagina.value - 1) * porPagina.value, pagina.value * porPagina.value))
const linhas = computed(() => daPagina.value as unknown as Record<string, unknown>[])
const agenteDa = (row: unknown) => row as Linha
/* As ações em lote valem para os agentes do workspace; os do sistema ficam como estão. */
const doWsSelecionados = computed(() => selecionados.value.filter(a => !a.sistema) as Agente[])
function avisoDoSistema() {
  const n = selecionados.value.length - doWsSelecionados.value.length
  return n ? props.t.central.lote.sistemaFica(n) : undefined
}

const colunas = computed<EnTableColumn[]>(() => {
  const c = props.t.central.colunas
  const l: EnTableColumn[] = [
    { key: 'acoes', label: c.acoes },
    { key: 'agente', label: c.agente },
    { key: 'status', label: c.status },
    { key: 'modelo', label: c.modelo },
    { key: 'ferramentas', label: c.ferramentas },
    { key: 'dono', label: c.dono },
  ]
  if (mostra('desempenho')) l.push({ key: 'conversas', label: c.conversas, align: 'right' }, { key: 'creditos', label: c.creditos, align: 'right' })
  l.push({ key: 'editado', label: c.editado })
  return l
})
/* Larguras fixas: sem elas a EnTable divide por igual, e Ações fica tão larga quanto Agente. */
const larguras = { acoes: 64, agente: 300, status: 120, modelo: 210, ferramentas: 220, dono: 250, conversas: 110, creditos: 100, editado: 120 }

function emLote(status: Agente['status']) {
  const lista = doWsSelecionados.value
  const aviso = avisoDoSistema()
  lista.forEach((a) => { a.status = status })
  selecionados.value = []
  const l = props.t.central.lote
  toast.add({ title: status === 'active' ? l.ativados(lista.length) : l.desativados(lista.length), description: aviso, icon: 'i-lucide-power', color: 'neutral' })
}
const excluindoLote = ref(false)
function excluirLote() {
  const n = doWsSelecionados.value.length
  const fora = new Set(doWsSelecionados.value.map(a => a.slug))
  agentes.value = agentes.value.filter(a => !fora.has(a.slug))
  selecionados.value = []
  excluindoLote.value = false
  toast.add({ title: props.t.central.lote.excluidos(n), icon: 'i-lucide-trash-2', color: 'neutral' })
}

const ligadas = (a: Agente) => Object.keys(a.ferramentas).length
const confirmam = (a: Agente) => Object.values(a.ferramentas).filter(v => v === 'confirmar').length

function usarModelo(id: string) {
  tela.value.editando = null
  tela.value.abaDoEditor = 'essencial'
  tela.value.criarAberto = true
  void id
}
</script>

<template>
  <section>
    <!-- A barra das listas do produto: busca, origem e ordem à esquerda; criar à direita -->
    <BarraDaLista :rotulo="t.central.titulo">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.central.buscar" size="sm" variant="soft" class="w-48" :aria-label="t.central.buscar">
        <template v-if="busca" #trailing>
          <UButton icon="i-lucide-circle-x" color="neutral" variant="link" size="xs" class="p-0" :aria-label="t.central.limparBusca" @click="busca = ''" />
        </template>
      </UInput>
      <USelect v-model="filtro" :items="filtros" value-key="value" icon="i-lucide-layers" size="sm" variant="ghost" class="text-dimmed" :aria-label="t.central.origem" />
      <USelect v-model="ordem" :items="ordens" value-key="value" icon="i-lucide-arrow-down-wide-narrow" size="sm" variant="ghost" class="text-dimmed" :aria-label="t.central.ordenar" />
      <!-- Selecionados e ações em lote, como na tabela de itens (só na Tabela) -->
      <SelecionadosDaLista v-if="visao === 'tabela' && selecionados.length" :t="t" :n="selecionados.length">
        <div class="mx-1 flex items-center gap-1">
          <UButton :label="t.central.lote.ativar" icon="i-lucide-power" color="neutral" variant="soft" size="sm" @click="emLote('active')" />
          <UButton :label="t.central.lote.desativar" icon="i-lucide-power-off" color="neutral" variant="soft" size="sm" @click="emLote('inactive')" />
          <UButton :label="t.central.lote.definirDono" icon="i-lucide-user-check" color="neutral" variant="soft" size="sm" @click="definindoDono = [...doWsSelecionados]" />
          <UButton :label="t.central.lote.excluir" icon="i-lucide-trash-2" color="error" variant="soft" size="sm" @click="excluindoLote = true" />
        </div>
      </SelecionadosDaLista>
      <template #direita>
        <!-- Cards ou Tabela (rodada 7) -->
        <UFieldGroup size="sm" :aria-label="t.central.visao.rotulo">
          <UTooltip :text="t.central.visao.cards">
            <UButton icon="i-lucide-layout-grid" color="neutral" :variant="visao === 'cards' ? 'subtle' : 'ghost'" :aria-pressed="visao === 'cards'" :aria-label="t.central.visao.cards" @click="visao = 'cards'" />
          </UTooltip>
          <UTooltip :text="t.central.visao.tabela">
            <UButton icon="i-lucide-table-2" color="neutral" :variant="visao === 'tabela' ? 'subtle' : 'ghost'" :aria-pressed="visao === 'tabela'" :aria-label="t.central.visao.tabela" @click="visao = 'tabela'" />
          </UTooltip>
        </UFieldGroup>
        <UButton :label="t.central.criar" icon="i-lucide-plus" size="sm" @click="tela.criarAberto = true" />
      </template>
    </BarraDaLista>

    <!-- Filtros ativos em chip -->
    <div v-if="chips.length" class="mb-4 flex flex-wrap items-center gap-1.5">
      <span class="text-xs text-muted">{{ t.central.filtrandoPor }}</span>
      <UBadge v-for="c in chips" :key="c.chave" color="primary" variant="subtle" size="md" class="gap-1 pr-1">
        {{ c.rotulo }}
        <UButton icon="i-lucide-x" color="primary" variant="link" size="xs" class="p-0" :aria-label="t.central.removerFiltro(c.rotulo)" @click="c.limpar()" />
      </UBadge>
      <UButton :label="t.central.limparFiltros" color="neutral" variant="ghost" size="xs" @click="limparFiltros" />
    </div>

    <!-- Estado vazio: o workspace ainda não tem agente próprio -->
    <UEmpty
      v-if="tela.dados === 'vazio' && filtro !== 'sistema'"
      icon="i-lucide-bot"
      :title="t.central.vazio.titulo"
      :description="t.central.vazio.texto"
      variant="outline"
      class="mb-6"
      :actions="[{ label: t.criar.descrever, icon: 'i-lucide-sparkles', onClick: () => { tela.criarAberto = true } }, { label: t.criar.doZero, icon: 'i-lucide-file-plus', color: 'neutral', variant: 'subtle', onClick: () => { tela.editando = null; tela.editorAberto = true } }]"
    >
      <template #footer>
        <div class="mt-4 grid w-full max-w-3xl grid-cols-1 gap-2 text-left sm:grid-cols-3">
          <button
            v-for="mod in modelosDeAgente.slice(0, 3)"
            :key="mod.id"
            type="button"
            class="rounded-lg border border-default p-3 text-left transition hover:-translate-y-0.5 hover:border-primary/50 hover:bg-elevated/60 focus-visible:outline-2 focus-visible:outline-primary"
            @click="usarModelo(mod.id)"
          >
            <UIcon :name="mod.icone" class="mb-2 size-5 text-primary" />
            <span class="block text-sm font-medium text-highlighted">{{ t.criar.modelos[mod.id]!.nome }}</span>
            <span class="mt-0.5 block text-xs text-muted">{{ t.criar.modelos[mod.id]!.descricao }}</span>
          </button>
        </div>
      </template>
    </UEmpty>

    <p v-else-if="!visiveis.length && !sistemaVisiveis.length" class="py-16 text-center text-sm text-muted">
      {{ t.central.nenhumResultado }}
      <UButton :label="t.central.limparFiltros" icon="i-lucide-filter-x" color="neutral" variant="outline" size="sm" class="ml-2" @click="limparFiltros" />
    </p>

    <!-- Tabela: uma lista só, com os agentes do workspace e os do sistema -->

    <!-- Tabela: a EnTable das outras abas, com Ações primeiro, a seleção na barra e o filtro em cada coluna -->
    <FiltrosNoCabecalho v-if="visao === 'tabela' && (visiveis.length || sistemaVisiveis.length)" v-model="filtrosDaColuna" :t="t" :defs="defs">
      <EnTable
        v-model:selected="selecao"
        :columns="colunas"
        :rows="linhas"
        :locale="idioma"
        :column-sizing="larguras"
        selectable
        class="[&_tbody_tr]:cursor-pointer"
        @row-click="(row: unknown) => { if (!agenteDa(row).sistema) abrir(agenteDa(row)) }"
      >
        <template #cell-acoes="{ row }">
          <div @click.stop>
            <UDropdownMenu :items="agenteDa(row).sistema ? menuDoSistema(agenteDa(row).slug, agenteDa(row).name) : menu(agenteDa(row))" :content="{ align: 'start' }">
              <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" :aria-label="`${t.central.colunas.acoes}: ${agenteDa(row).name}`" />
            </UDropdownMenu>
          </div>
        </template>
        <template #cell-agente="{ row }">
          <span class="flex min-w-0 items-center gap-2 py-0.5">
            <AvatarDoAgente :cor="agenteDa(row).cor" :tema="agenteDa(row).beni" tamanho="sm" />
            <span class="min-w-0">
              <span class="flex min-w-0 items-center gap-1.5">
                <span class="truncate font-medium text-highlighted">{{ agenteDa(row).name }}</span>
                <UBadge v-if="agenteDa(row).sistema" :label="t.central.sistema" color="neutral" variant="outline" size="sm" icon="i-lucide-lock" class="shrink-0" />
              </span>
              <span class="block truncate font-mono text-xs text-dimmed">{{ agenteDa(row).slug }}</span>
            </span>
          </span>
        </template>
        <template #cell-status="{ row }">
          <UBadge v-if="agenteDa(row).status === 'inactive'" :label="t.central.status.inactive" color="neutral" variant="soft" size="sm" icon="i-lucide-circle-pause" />
          <UBadge v-else :label="t.central.status.active" color="success" variant="soft" size="sm" icon="i-lucide-circle-check" />
        </template>
        <template #cell-modelo="{ row }">
          <span v-if="agenteDa(row).sistema" aria-hidden="true" />
          <span v-else class="flex min-w-0 items-center gap-1.5 text-toned">
            <UIcon :name="iconeDoProvedor[modeloPorId(agenteDa(row).model)!.provider]" class="size-3.5 shrink-0 text-muted" />
            <span class="truncate">{{ modeloPorId(agenteDa(row).model)!.name }}</span>
          </span>
        </template>
        <template #cell-ferramentas="{ row }">
          <span v-if="agenteDa(row).sistema" aria-hidden="true" />
          <span v-else class="flex flex-wrap items-center gap-x-1.5 text-toned">
            <span v-if="ligadas(agenteDa(row))">{{ t.central.ferramentas(ligadas(agenteDa(row))) }}</span>
            <span v-else class="text-muted">{{ t.central.semFerramentas }}</span>
            <UTooltip v-if="confirmam(agenteDa(row)) && mostra('confirmacao')" :text="t.central.pedemConfirmacao(confirmam(agenteDa(row)))">
              <span class="inline-flex items-center gap-1 text-xs text-warning"><UIcon name="i-lucide-shield-check" class="size-3.5" />{{ confirmam(agenteDa(row)) }}</span>
            </UTooltip>
          </span>
        </template>
        <template #cell-dono="{ row }">
          <span v-if="agenteDa(row).sistema" class="text-muted">{{ t.central.sistemaSoLeitura }}</span>
          <span v-else class="flex min-w-0 items-center gap-1.5">
            <UAvatar :text="pessoaPorId(agenteDa(row).dono).iniciais" size="2xs" />
            <span class="truncate" :class="semDono(agenteDa(row)) ? 'text-muted line-through' : 'text-toned'">{{ pessoaPorId(agenteDa(row).dono).nome }}</span>
            <UBadge v-if="semDono(agenteDa(row))" :label="t.central.semDono" color="warning" variant="subtle" size="sm" class="shrink-0" />
          </span>
        </template>
        <template #cell-conversas="{ row }">
          <span v-if="agenteDa(row).sistema" aria-hidden="true" />
          <span v-else class="tabular-nums text-toned">{{ numeroFmt(agenteDa(row).uso.conversas) }}</span>
        </template>
        <template #cell-creditos="{ row }">
          <span v-if="agenteDa(row).sistema" aria-hidden="true" />
          <span v-else class="tabular-nums text-toned">{{ numeroFmt(agenteDa(row).uso.creditos) }}</span>
        </template>
        <template #cell-editado="{ row }">
          <span v-if="agenteDa(row).sistema" aria-hidden="true" />
          <span v-else class="whitespace-nowrap text-muted">{{ formatarData(agenteDa(row).atualizadoEm, idioma) }}</span>
        </template>
      </EnTable>
      <BaseDaTabela v-model:pagina="pagina" v-model:por-pagina="porPagina" :t="t" :total="daTabela.length" embutida />
    </FiltrosNoCabecalho>

    <!-- Cards: Do workspace e Do sistema -->
    <div v-else class="space-y-6">
    <section v-if="visiveis.length" class="space-y-3">
      <h2 class="text-sm font-semibold text-highlighted">{{ t.central.doWorkspace }} <span class="font-normal text-muted">({{ visiveis.length }})</span></h2>

    <!-- Cards -->
    <TransitionGroup
      tag="div"
      class="grid grid-cols-[repeat(auto-fill,minmax(19rem,1fr))] gap-4"
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      leave-active-class="transition duration-150 ease-in absolute"
      leave-to-class="opacity-0"
      move-class="transition duration-300"
    >
      <!-- Agentes do workspace: o card inteiro abre o agente (regra 25) -->
      <article
        v-for="(a, i) in visiveis"
        :key="a.slug"
        class="group relative flex flex-col rounded-lg border border-default bg-default p-4 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
        :style="{ transitionDelay: `${Math.min(i, 8) * 30}ms` }"
      >
        <div class="flex items-start gap-3">
          <AvatarDoAgente :cor="a.cor" :tema="a.beni" tamanho="lg" />
          <div class="min-w-0 flex-1">
            <h2 class="line-clamp-2 text-sm font-semibold text-highlighted">
              <a href="#" class="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-primary" @click.prevent="abrir(a)">{{ a.name }}</a>
            </h2>
            <p class="truncate font-mono text-xs text-dimmed">{{ a.slug }}</p>
          </div>
          <!-- Status no espaço entre o título e o menu (pedido da redatora em 2026-12-01) -->
          <UBadge v-if="a.status === 'inactive'" :label="t.central.status.inactive" color="neutral" variant="soft" size="sm" icon="i-lucide-circle-pause" class="mt-0.5 shrink-0" />
          <UBadge v-else :label="t.central.status.active" color="success" variant="soft" size="sm" icon="i-lucide-circle-check" class="mt-0.5 shrink-0" />
          <UDropdownMenu :items="menu(a)" :content="{ align: 'end' }">
            <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" class="relative z-10 -mt-0.5" :aria-label="t.central.menu.editar" />
          </UDropdownMenu>
        </div>

        <p class="mt-3 line-clamp-2 min-h-10 text-sm text-muted">{{ a.description }}</p>

        <ul class="mt-3 space-y-1.5 text-xs text-toned">
          <li v-if="a.type !== 'chat'" class="flex items-center gap-1.5">
            <UIcon name="i-lucide-file-search" class="size-3.5 shrink-0 text-muted" />
            {{ t.central.tipos[a.type] }}
          </li>
          <li class="flex items-center gap-1.5">
            <UIcon :name="iconeDoProvedor[modeloPorId(a.model)!.provider]" class="size-3.5 shrink-0 text-muted" />
            <span class="truncate">{{ modeloPorId(a.model)!.name }}</span>
            <template v-if="mostra('modelosPermitidos')">
              <span class="text-dimmed">·</span>
              <span class="shrink-0 text-muted">{{ t.central.modelosPermitidos(a.modelosPermitidos.length) }}</span>
            </template>
          </li>
          <li class="flex items-center gap-1.5">
            <UIcon name="i-lucide-wrench" class="size-3.5 shrink-0 text-muted" />
            <span v-if="ligadas(a)">{{ t.central.ferramentas(ligadas(a)) }}</span>
            <span v-else class="text-muted">{{ t.central.semFerramentas }}</span>
            <template v-if="confirmam(a) && mostra('confirmacao')">
              <span class="text-dimmed">·</span>
              <span class="inline-flex items-center gap-1 text-warning"><UIcon name="i-lucide-shield-check" class="size-3.5" />{{ t.central.pedemConfirmacao(confirmam(a)) }}</span>
            </template>
          </li>
          <li v-if="a.arquivos.length" class="flex items-center gap-1.5">
            <UIcon name="i-lucide-paperclip" class="size-3.5 shrink-0 text-muted" />
            {{ t.central.arquivos(a.arquivos.length) }}
          </li>
        </ul>

        <!-- Dono à direita (correção da redatora em 2026-12-01) -->
        <div class="mt-auto flex items-center justify-end gap-2 border-t border-default pt-3 text-xs text-muted" :class="a.arquivos.length ? 'mt-3' : 'mt-[1.875rem]'">
          <UBadge v-if="semDono(a)" :label="t.central.semDono" color="warning" variant="subtle" size="sm" icon="i-lucide-user-x" class="mr-auto" />
          <span class="min-w-0 truncate" :class="semDono(a) ? 'line-through' : ''">{{ pessoaPorId(a.dono).nome }}</span>
          <UAvatar :text="pessoaPorId(a.dono).iniciais" size="2xs" />
        </div>
      </article>
    </TransitionGroup>
    </section>

    <!-- Agentes do sistema: não se editam; o menu duplica ou abre no chat -->
    <section v-if="sistemaVisiveis.length" class="space-y-3">
      <div>
        <h2 class="text-sm font-semibold text-highlighted">{{ t.central.doSistema }} <span class="font-normal text-muted">({{ sistemaVisiveis.length }})</span></h2>
        <p class="text-xs text-muted">{{ t.central.sistemaAjuda }}</p>
      </div>
    <TransitionGroup
      tag="div"
      class="grid grid-cols-[repeat(auto-fill,minmax(19rem,1fr))] gap-4"
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      leave-active-class="transition duration-150 ease-in absolute"
      leave-to-class="opacity-0"
      move-class="transition duration-300"
    >
      <article
        v-for="s in sistemaVisiveis"
        :key="s.slug"
        class="relative flex flex-col rounded-lg border border-dashed border-default bg-elevated/30 p-4"
      >
        <div class="flex items-start gap-3">
          <AvatarDoAgente :cor="s.cor" tamanho="lg" />
          <div class="min-w-0 flex-1">
            <h2 class="text-sm font-semibold text-highlighted">{{ s.name }}</h2>
            <p class="truncate font-mono text-xs text-dimmed">{{ s.slug }}</p>
          </div>
          <UDropdownMenu :items="menuDoSistema(s.slug, s.name)" :content="{ align: 'end' }">
            <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" :aria-label="t.central.menu.duplicar" />
          </UDropdownMenu>
        </div>
        <p class="mt-3 line-clamp-2 text-sm text-muted">{{ s.description }}</p>
        <div class="mt-3 flex items-center gap-1.5">
          <UBadge :label="t.central.sistema" color="neutral" variant="outline" size="sm" icon="i-lucide-lock" />
        </div>
        <p class="mt-auto pt-3 text-xs text-dimmed">{{ t.central.sistemaSoLeitura }}</p>
      </article>
    </TransitionGroup>
    </section>
    </div>

    <UModal
      :open="!!excluindo"
      :title="excluindo ? t.central.excluirTitulo(excluindo.name) : ''"
      :description="t.central.excluirTexto"
      @update:open="v => { if (!v) excluindo = null }"
    >
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.central.cancelar" color="neutral" variant="subtle" @click="excluindo = null" />
          <UButton :label="t.central.excluir" color="error" icon="i-lucide-trash-2" @click="excluir" />
        </div>
      </template>
    </UModal>

    <!-- Exclusão em lote -->
    <UModal
      :open="excluindoLote"
      :title="t.central.lote.excluirTitulo(doWsSelecionados.length)"
      :description="t.central.excluirTexto"
      @update:open="v => { excluindoLote = v }"
    >
      <template #body>
        <ul class="flex flex-wrap gap-1.5">
          <li v-for="a in doWsSelecionados" :key="a.slug"><UBadge :label="a.name" color="neutral" variant="soft" /></li>
        </ul>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.central.cancelar" color="neutral" variant="subtle" @click="excluindoLote = false" />
          <UButton :label="t.central.excluir" color="error" icon="i-lucide-trash-2" @click="excluirLote" />
        </div>
      </template>
    </UModal>

    <DefinirDono v-model:agentes="definindoDono" :t="t" @salvo="selecionados = []" />
  </section>
</template>
