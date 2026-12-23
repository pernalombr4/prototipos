<script setup lang="ts">
/**
 * A tarefa que o nó Aprovação cria, na gaveta de tarefa do develop (rodadas 7 e 13).
 *
 * Nada aqui é proposta, salvo o que está marcado PROPOSTA. A casca é a gaveta de Tarefas Rápidas vista no develop
 * em 03/12/2026 (workspace de exploração, tarefa do nó Aprovação) e conferida no código do front da mesma data:
 *  - gaveta à direita, 700 px por padrão, redimensionável de 400 a 1400 px pela alça da borda esquerda;
 *  - 2 colunas: a sidebar da entidade e as abas. Na gaveta de 700 px, as abas ficam com 624 px com a sidebar
 *    recolhida (o padrão da gaveta: só ícones) e com 360 px com ela aberta (medido no develop);
 *  - abas Tarefa (com "!" enquanto há ação pendente), Item (a tarefa tem item), Comentários e Logs de Auditoria;
 *  - cabeçalho da aba Tarefa (nome, Vencimento, Reference e selos) só com a sidebar recolhida;
 *  - "Detalhes da tarefa" (Nome, Descrição, Responsável, Colaboradores, Prioridade, DATAS);
 *  - a seção "Ação": o rádio Aprovação (Aprovado e Rejeitado) e, na recusa, o Motivo obrigatório;
 *  - o rodapé fixo: Salvar alterações, Guardar progresso, Concluir tarefa. Some quando a tarefa está concluída.
 *
 * PROPOSTA:
 *  1. em "Detalhes da tarefa", logo abaixo da Descrição, o campo Arquivos, quando o nó tem arquivos: 1 linha por arquivo, com ver
 *     (janela por cima), baixar e, no DOCX, editar quando o nó permite;
 *  2. na seção "Ação", o aviso com o que conferir: a descrição e, quando há, os arquivos.
 */
import { AGORA, camposDeContratos, itens, pessoas } from './mocks'
import type { ArquivoDaTarefa } from './mocks'
import type { Aprovacao } from './nos'
import type { Textos } from './textos'
import { valorDoCampo } from './variaveis'
import { temPrazoFinal } from './documento'
import PaginaDoDocumento from './_PaginaDoDocumento.vue'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import EditorDoTexto from './_EditorDoTexto.vue'
import MarcaDoNovo from './_MarcaDoNovo.vue'

const props = defineProps<{
  t: Textos
  config: Aprovacao
  arquivos: ArquivoDaTarefa[]
  /** ANDAIME: marca o campo Arquivos e o aviso da Ação. */
  marcar?: boolean
}>()

const toast = useToast()
const tt = computed(() => props.t.tarefa)
const nt = computed(() => props.t.r13.tarefa)
const item = itens[0]!
const criador = pessoas[2]!
const aprovador = computed(() => pessoas.find(p => p.id === props.config.assign_to) ?? pessoas[0]!)
const nome = computed(() => nt.value.nome(item.reference))

/* ─────────────── A gaveta ─────────────── */
const aberta = ref(false)
onMounted(() => setTimeout(() => { aberta.value = true }, 400))

/** Largura da gaveta: 700 px, de 400 a 1400 (SharedResizableDrawer do develop). */
const largura = ref(700)
function redimensionar(e: PointerEvent) {
  e.preventDefault()
  const mover = (ev: PointerEvent) => {
    largura.value = Math.round(Math.min(1400, window.innerWidth - 40, Math.max(400, window.innerWidth - ev.clientX)))
  }
  const soltar = () => {
    window.removeEventListener('pointermove', mover)
    window.removeEventListener('pointerup', soltar)
  }
  window.addEventListener('pointermove', mover)
  window.addEventListener('pointerup', soltar)
}

/** Sidebar: recolhida por padrão na gaveta (default-collapse do develop). */
const recolhida = ref(true)

type Status = 'pending' | 'working' | 'completed'
const status = ref<Status>('pending')
const concluida = computed(() => status.value === 'completed')

const aba = ref('tarefa')
const abas = computed(() => [
  { value: 'tarefa', label: tt.value.abas.tarefa, icon: 'i-lucide-layers', ...(concluida.value ? {} : { badge: { label: '!', color: 'warning' as const, variant: 'solid' as const, size: 'sm' as const } }) },
  { value: 'item', label: tt.value.abas.item, icon: 'i-lucide-file-text' },
  { value: 'comentarios', label: tt.value.abas.comentarios, icon: 'i-lucide-message-circle' },
  { value: 'logs', label: tt.value.abas.logs, icon: 'i-lucide-shield-check' },
])

/* ─────────────── Os arquivos ─────────────── */
const lista = ref<(ArquivoDaTarefa & { editadoEm?: Date })[]>([])
function carregar() {
  lista.value = JSON.parse(JSON.stringify(props.arquivos))
}
carregar()
const vendo = ref<number | null>(null)
const visto = computed(() => vendo.value == null ? null : lista.value[vendo.value] ?? null)
const podeEditar = (a: ArquivoDaTarefa) => props.config.allow_edit && !!a.html && !concluida.value
const iconeDe = (a: ArquivoDaTarefa) => a.html ? 'i-lucide-file-type' : 'i-lucide-file-text'

const editando = ref<number | null>(null)
const texto = ref('')
const salvandoVersao = ref(false)
function editar(i: number) {
  texto.value = lista.value[i]!.html!
  editando.value = i
}
function salvarVersao() {
  salvandoVersao.value = true
  setTimeout(() => {
    const a = lista.value[editando.value!]!
    a.html = texto.value
    a.editadoEm = new Date(AGORA)
    salvandoVersao.value = false
    editando.value = null
    toast.add({ title: nt.value.editor.salvo, icon: 'i-lucide-circle-check', color: 'success' })
  }, 450)
}

const fmt = (d: Date, comHora = true) => new Intl.DateTimeFormat(props.t.locale, comHora ? { dateStyle: 'short', timeStyle: 'short' } : { dateStyle: 'short' }).format(d)
const criadaEm = new Date(AGORA.getTime() - 25 * 60_000)
function somar(prazo: Aprovacao['due']) {
  const d = new Date(criadaEm)
  const n = Number(prazo.value) || 0
  if (prazo.calculation === 'minutes') d.setMinutes(d.getMinutes() + n)
  else if (prazo.calculation === 'hours') d.setHours(d.getHours() + n)
  else if (prazo.calculation === 'months') d.setMonth(d.getMonth() + n)
  else if (prazo.calculation === 'years') d.setFullYear(d.getFullYear() + n)
  else {
    let dias = prazo.calculation === 'weeks' ? n * 7 : n
    while (dias > 0) {
      d.setDate(d.getDate() + 1)
      if (!prazo.business || (d.getDay() !== 0 && d.getDay() !== 6)) dias--
    }
  }
  return d
}
const vencimento = computed(() => props.config.due.calculation && props.config.due.value ? somar(props.config.due) : null)
const prazoFinal = computed(() => temPrazoFinal(props.config) ? somar(props.config.final_due) : null)
const fmtOu = (d: Date | null) => d ? fmt(d) : '-'
const concluidaEm = ref<Date | null>(null)

/* ─────────────── A ação ─────────────── */
type Decisao = '' | 'approved' | 'rejected'
const decisao = ref<Decisao>('')
const motivo = ref('')
const tentou = ref(false)
const salvando = ref(false)
const registrando = ref(false)

const opcoes = computed(() => [
  { value: 'approved', label: tt.value.aprovado },
  { value: 'rejected', label: tt.value.recusado },
])
const erroDecisao = computed(() => tentou.value && !decisao.value ? tt.value.obrigatorio(tt.value.aprovacao) : undefined)
/** O develop valida o Motivo ao vivo, assim que Rejeitado é marcado. */
const erroMotivo = computed(() => decisao.value === 'rejected' && !motivo.value.trim() ? tt.value.obrigatorio(tt.value.motivo) : undefined)

const contagemDoMotivo = computed(() => {
  const x = motivo.value.trim()
  return tt.value.palavras(x ? x.split(/\s+/).length : 0, x.length)
})

function salvar() {
  salvando.value = true
  setTimeout(() => { salvando.value = false; toast.add({ title: tt.value.toastSalvo, icon: 'i-lucide-check', color: 'success' }) }, 500)
}
function guardar() {
  salvando.value = true
  setTimeout(() => {
    salvando.value = false
    status.value = 'working'
    toast.add({ title: tt.value.toastProgresso, icon: 'i-lucide-check', color: 'success' })
  }, 500)
}
function concluir() {
  tentou.value = true
  if (!decisao.value || erroMotivo.value) return
  salvando.value = true
  registrando.value = true
  setTimeout(() => {
    salvando.value = false
    registrando.value = false
    status.value = 'completed'
    concluidaEm.value = new Date(AGORA)
    toast.add({ title: tt.value.toastConcluida, icon: 'i-lucide-circle-check', color: 'success' })
  }, 600)
}

const resultado = computed(() => {
  if (!concluida.value || !concluidaEm.value) return null
  const quando = fmt(concluidaEm.value)
  if (decisao.value === 'rejected') return { cor: 'error' as const, icone: 'i-lucide-circle-x', texto: tt.value.resultadoRejeitado(aprovador.value.nome, quando) }
  return { cor: 'success' as const, icone: 'i-lucide-circle-check', texto: tt.value.resultadoAprovado(aprovador.value.nome, quando) }
})

/* ─────────────── A sidebar ─────────────── */
const atrasada = computed(() => !concluida.value && !!vencimento.value && vencimento.value < AGORA)
const selos = computed(() => {
  const lista: { label: string, color: 'neutral' | 'error' }[] = [{ label: status.value, color: 'neutral' }]
  if (atrasada.value) lista.push({ label: tt.value.atrasada, color: 'error' })
  return lista
})
const detalhes = computed(() => {
  const s = tt.value.sidebar
  return [
    { chave: 'id', icone: 'i-lucide-hash', rotulo: s.id, valor: '#16436' },
    { chave: 'ticket', icone: 'i-lucide-tag', rotulo: s.ticket, valor: item.reference },
    { chave: 'responsavel', icone: 'i-lucide-user', rotulo: s.responsavel, valor: aprovador.value.nome },
    { chave: 'vencimento', icone: 'i-lucide-calendar-clock', rotulo: s.vencimento, valor: fmtOu(vencimento.value) },
    { chave: 'prazo', icone: 'i-lucide-flag', rotulo: s.prazoFinal, valor: fmtOu(prazoFinal.value) },
    { chave: 'concluida', icone: 'i-lucide-calendar-check', rotulo: s.concluidaEm, valor: concluidaEm.value ? fmt(concluidaEm.value) : '-' },
    { chave: 'criado', icone: 'i-lucide-calendar-plus', rotulo: s.criadoEm, valor: fmt(criadaEm) },
    { chave: 'atualizado', icone: 'i-lucide-calendar-clock', rotulo: s.atualizadoEm, valor: fmt(concluidaEm.value ?? criadaEm) },
  ]
})

/* ─────────────── Aba Item: os campos do item, como no develop ─────────────── */
const valorDe = (slug: string) => valorDoCampo(item, slug, props.t.locale)
const camposDoItem = computed(() => camposDeContratos.filter(c => valorDe(c.slug)))

const prioridades = ['low', 'normal', 'high', 'urgent'] as const
const corDaPrioridade = { low: 'info', normal: 'neutral', high: 'warning', urgent: 'error' } as const
const descricao = computed(() => props.config.task_content.replace(/<[^>]*>/g, ' ').trim())

/* ─────────────── O quadro ao fundo ─────────────── */
const colunas = ['pending', 'working', 'blocked', 'completed'] as const
const iconeDaColuna = { pending: 'i-lucide-circle-ellipsis', working: 'i-lucide-circle-dashed', blocked: 'i-lucide-circle-pause', completed: 'i-lucide-circle-check' } as const
const corDaColuna = { pending: 'bg-info', working: 'bg-warning', blocked: 'bg-error', completed: 'bg-success' } as const
const fundoDaColuna = { pending: 'from-info/5', working: 'from-warning/5', blocked: 'from-error/5', completed: 'from-success/5' } as const
const colunaDaTarefa = computed(() => concluida.value ? 'completed' : status.value === 'working' ? 'working' : 'pending')
const outrasNaColuna = (c: typeof colunas[number]) => c === 'pending' ? tt.value.outras.slice(0, 2) : c === 'completed' ? tt.value.outras.slice(2) : []
const contagem = (c: typeof colunas[number]) => outrasNaColuna(c).length + (colunaDaTarefa.value === c ? 1 : 0)

function reiniciar() {
  status.value = 'pending'
  decisao.value = ''
  motivo.value = ''
  tentou.value = false
  concluidaEm.value = null
  vendo.value = null
  carregar()
  aba.value = 'tarefa'
  aberta.value = true
}
defineExpose({ reiniciar })
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <!-- ─────────────── Quadro de Tarefas Rápidas, ao fundo (cópia do develop, não está em discussão) ─────────────── -->
    <div class="flex h-11 shrink-0 items-center gap-4 border-b border-default px-4 text-sm">
      <span class="flex items-center gap-1.5 rounded-md bg-elevated px-2.5 py-1 font-medium text-highlighted"><UIcon name="i-lucide-clipboard-list" class="size-4" />{{ tt.quadro }}</span>
      <span class="flex items-center gap-1.5 text-muted"><UIcon name="i-lucide-plus" class="size-4" />{{ tt.visualizar }}</span>
    </div>
    <div class="flex shrink-0 flex-wrap items-center gap-3 px-4 py-2 text-sm text-muted">
      <span class="flex w-60 items-center gap-2 rounded-md border border-default px-2.5 py-1"><UIcon name="i-lucide-search" class="size-4" />{{ tt.pesquisar }}</span>
      <span class="flex items-center gap-1.5"><UIcon name="i-lucide-calendar" class="size-4" />{{ tt.criadoEm }}</span>
      <span class="flex items-center gap-1.5"><UIcon name="i-lucide-calendar-range" class="size-4" />{{ tt.todoPeriodo }}</span>
      <UButton :label="tt.novaTarefa" icon="i-lucide-plus" size="xs" color="neutral" variant="outline" class="ml-auto" />
    </div>
    <div class="shrink-0 px-4 pb-2 text-sm text-muted">
      <span class="flex items-center gap-1.5"><UIcon name="i-lucide-sliders-horizontal" class="size-4" />{{ tt.filtrosPorCampo }}</span>
    </div>
    <div class="grid min-h-0 flex-1 grid-cols-4 gap-3 overflow-hidden px-4 pb-2">
      <div v-for="c in colunas" :key="c" class="flex min-h-0 flex-col gap-2 rounded-xl border border-default bg-linear-to-b to-transparent p-2.5" :class="fundoDaColuna[c]">
        <p class="flex items-center gap-1.5 px-1 text-sm font-medium text-toned">
          <UIcon :name="iconeDaColuna[c]" class="size-4" />{{ contagem(c) }} {{ tt.colunas[c] }}
          <span class="ml-auto size-1.5 rounded-full" :class="corDaColuna[c]" />
        </p>
        <button
          v-if="colunaDaTarefa === c"
          type="button"
          class="rounded-lg border border-primary/40 bg-default p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          @click="aberta = true"
        >
          <span class="block truncate text-sm font-medium text-highlighted">{{ nome }}</span>
          <span class="mt-1 line-clamp-2 text-xs text-muted">{{ descricao }}</span>
          <span class="mt-3 flex flex-wrap gap-1.5">
            <UBadge color="neutral" variant="soft" size="sm" icon="i-lucide-gauge">{{ tt.prioridades.normal }}</UBadge>
            <UBadge color="neutral" variant="outline" size="sm" icon="i-lucide-calendar">{{ vencimento ? fmt(vencimento, false) : '-' }}</UBadge>
          </span>
        </button>
        <div v-for="o in outrasNaColuna(c)" :key="o" class="rounded-lg border border-default bg-default p-3 text-sm text-toned">{{ o }}</div>
        <p v-if="!contagem(c)" class="m-auto text-xs text-dimmed">{{ tt.nenhumResultado }}</p>
      </div>
    </div>
    <div class="flex h-10 shrink-0 items-center justify-between px-4 text-xs text-muted">
      <span>{{ tt.mostrando(4) }}</span>
      <span>{{ tt.porPagina }}</span>
    </div>

    <!-- ─────────────── A gaveta da tarefa (cópia do develop) ─────────────── -->
    <USlideover v-model:open="aberta" :title="nome" :description="tt.sidebar.titulo" :ui="{ content: 'w-auto max-w-none' }" :content="{ onOpenAutoFocus: (e: Event) => e.preventDefault() }">
      <template #content>
        <div class="relative flex h-full min-h-0" :style="{ width: `${largura}px`, maxWidth: '100vw' }">

          <!-- Coluna 1: a sidebar da entidade -->
          <div class="relative flex h-full min-h-0 shrink-0 flex-col bg-muted transition-[width] duration-200" :class="recolhida ? 'w-[72px]' : 'w-[336px]'">
            <!-- Recolhida: só ícones; cada um mostra o valor ao passar o mouse -->
            <div v-if="recolhida" class="flex h-full min-h-0 flex-col items-center gap-3 overflow-y-auto px-2 py-3">
              <UAvatar icon="i-lucide-clipboard-list" size="lg" class="shrink-0" />
              <div class="flex flex-col items-center gap-2">
                <span v-for="s in selos" :key="s.label" class="size-2 rounded-full" :class="s.color === 'error' ? 'bg-error/70' : 'bg-accented'" />
              </div>
              <USeparator class="w-full" />
              <div class="flex flex-1 flex-col items-center gap-2 space-y-4">
                <UPopover v-for="d in detalhes" :key="d.chave" mode="hover">
                  <UButton :icon="d.icone" color="neutral" variant="ghost" size="sm" :aria-label="d.rotulo" />
                  <template #content>
                    <div class="flex max-w-72 items-start gap-3 p-2">
                      <UIcon :name="d.icone" class="mt-0.5 size-4 shrink-0 text-muted" />
                      <div>
                        <p class="text-xs text-muted">{{ d.rotulo }}</p>
                        <p class="text-sm font-medium">{{ d.valor }}</p>
                      </div>
                    </div>
                  </template>
                </UPopover>
              </div>
            </div>
            <!-- Aberta: 320 px -->
            <div v-else class="flex h-full min-h-0 flex-col space-y-4 overflow-y-auto p-4">
              <span class="text-sm font-semibold text-highlighted">{{ tt.sidebar.titulo }}</span>
              <USeparator />
              <UUser
                :name="nome"
                :description="item.reference"
                orientation="vertical"
                :avatar="{ icon: 'i-lucide-clipboard-list' }"
                size="2xl"
                :ui="{ root: 'items-center justify-center text-center', description: 'text-xs' }"
              />
              <div class="flex flex-wrap items-center justify-center gap-2">
                <UBadge v-for="s in selos" :key="s.label" :label="s.label" :color="s.color" variant="subtle" size="sm" />
              </div>
              <USeparator />
              <span class="text-xs font-semibold uppercase tracking-wide text-highlighted">{{ tt.sidebar.detalhes }}</span>
              <div class="space-y-3">
                <div v-for="d in detalhes" :key="d.chave" class="flex items-start gap-3">
                  <UIcon :name="d.icone" class="mt-0.5 size-4 shrink-0 text-muted" />
                  <div class="min-w-0">
                    <p class="text-xs text-muted">{{ d.rotulo }}</p>
                    <p class="truncate text-sm font-medium" :title="d.valor">{{ d.valor }}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="absolute -right-1 bottom-11 z-50">
              <UTooltip :text="recolhida ? tt.sidebar.expandir : tt.sidebar.recolher">
                <UButton
                  color="neutral"
                  variant="outline"
                  class="h-7 w-10 justify-center rounded-l-full rounded-r-none border-y border-l border-default bg-elevated pl-2 pr-1 shadow-sm ring-0 transition hover:scale-105 hover:bg-primary hover:text-inverted"
                  :icon="recolhida ? 'i-lucide-chevrons-right' : 'i-lucide-chevrons-left'"
                  :aria-label="recolhida ? tt.sidebar.expandir : tt.sidebar.recolher"
                  :aria-expanded="!recolhida"
                  @click="recolhida = !recolhida"
                />
              </UTooltip>
            </div>
          </div>
          <div class="w-1 shrink-0 border-r border-default bg-muted" aria-hidden="true" />

          <!-- Coluna 2: as abas -->
          <div class="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
            <UTabs
              v-model="aba"
              :items="abas"
              variant="link"
              :content="false"
              :ui="{ root: 'w-full min-w-0 shrink-0 gap-0', list: 'w-full shrink-0 bg-muted', trigger: 'min-w-0 shrink', label: 'truncate' }"
            />

            <!-- ─────── Aba Tarefa ─────── -->
            <div v-if="aba === 'tarefa'" class="flex min-h-0 flex-1 flex-col">
              <!-- Cabeçalho: só com a sidebar recolhida -->
              <div v-if="recolhida" class="shrink-0 border-b border-default/50 bg-linear-to-br from-primary/10 via-default/40 to-default/20 px-4 py-4">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0 flex-1 space-y-1.5">
                    <h2 class="text-lg font-semibold leading-snug tracking-tight text-highlighted">{{ nome }}</h2>
                    <p class="flex items-center gap-2 text-xs text-muted">
                      <UIcon name="i-lucide-calendar-clock" class="size-3.5 shrink-0 opacity-80" />
                      <span class="font-medium text-default/80">{{ tt.sidebar.vencimento }}</span>{{ fmtOu(vencimento) }}
                    </p>
                    <p class="flex items-center gap-2 text-xs text-muted">
                      <UIcon name="i-lucide-id-card" class="size-3.5 shrink-0 opacity-80" />
                      <span class="font-medium text-default/80">{{ tt.referencia }}</span><span class="truncate">dVx8sK2pQe4LmZ7aRt0WnB3c</span>
                    </p>
                  </div>
                  <div class="flex flex-wrap items-center justify-end gap-1.5">
                    <UBadge v-for="s in selos" :key="s.label" :label="s.label" :color="s.color" variant="subtle" size="sm" />
                  </div>
                </div>
              </div>

              <div class="min-h-0 flex-1 overflow-y-auto">
                <div class="space-y-6 px-4 py-5">
                  <!-- Detalhes da tarefa -->
                  <section class="space-y-3">
                    <div class="flex items-center gap-2">
                      <span class="inline-flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary"><UIcon name="i-lucide-file-text" class="size-4" /></span>
                      <h3 class="text-sm font-semibold text-default">{{ tt.detalhes }}</h3>
                    </div>
                    <div class="space-y-5 rounded-xl border border-default/40 bg-elevated/30 px-3 py-3 sm:px-4">
                      <UFormField :label="tt.nomeCampo">
                        <UInput :model-value="nome" class="w-full" :disabled="concluida" />
                      </UFormField>
                      <UFormField :label="tt.descricao">
                        <div class="rounded-md border border-default bg-default">
                          <div class="flex flex-wrap items-center gap-1 border-b border-default px-2 py-1.5 text-muted" aria-hidden="true">
                            <UIcon name="i-lucide-sparkles" class="size-4" /><span class="text-xs">IA</span>
                            <UIcon name="i-lucide-undo-2" class="ml-2 size-4" /><UIcon name="i-lucide-redo-2" class="size-4" />
                            <UIcon name="i-lucide-type" class="ml-2 size-4" /><UIcon name="i-lucide-list" class="ml-2 size-4" />
                            <UIcon name="i-lucide-bold" class="ml-2 size-4" /><UIcon name="i-lucide-italic" class="size-4" />
                            <UIcon name="i-lucide-underline" class="size-4" /><UIcon name="i-lucide-strikethrough" class="size-4" />
                            <UIcon name="i-lucide-code" class="size-4" /><UIcon name="i-lucide-palette" class="ml-2 size-4" /><UIcon name="i-lucide-link" class="size-4" />
                          </div>
                          <p class="min-h-16 px-3 py-2 text-sm text-default">{{ descricao }}</p>
                          <p class="px-3 pb-2 text-right text-xs text-muted">{{ tt.palavras(descricao ? descricao.split(/\s+/).length : 0, descricao.length) }}</p>
                        </div>
                      </UFormField>
                      <!-- PROPOSTA 1: os arquivos, logo abaixo da descrição -->
                      <UFormField v-if="lista.length" :label="nt.arquivos" :help="lista.some(podeEditar) ? nt.avisoEdicao : undefined" class="relative" data-arquivos-da-tarefa>
                        <MarcaDoNovo v-if="marcar" :rotulo="t.r13.canvas.marca.campo" lugar="right-3 -top-3" class="-inset-x-2 -bottom-2 -top-8" />
                        <div class="space-y-2">
                          <div v-for="(a, i) in lista" :key="a.nome" class="flex items-center justify-between gap-3 rounded-lg border border-default bg-elevated/50 p-2.5 transition-colors hover:bg-accented/40">
                            <div class="flex min-w-0 items-center gap-3">
                              <UIcon :name="iconeDe(a)" class="size-5 shrink-0 text-dimmed" />
                              <div class="min-w-0">
                                <ULink as="button" class="block max-w-full truncate text-left text-sm font-medium hover:underline" :title="a.nome" @click="vendo = i">{{ a.nome }}</ULink>
                                <p class="truncate text-xs text-muted">{{ a.editadoEm ? nt.editado(aprovador.nome, fmt(a.editadoEm)) : nt.detalhe(fmt(criadaEm), tt.paginas(a.paginas.length || 1)) }}</p>
                              </div>
                            </div>
                            <div class="flex shrink-0 items-center gap-1">
                              <UButton v-if="podeEditar(a)" :label="nt.editar" icon="i-lucide-pencil" size="xs" color="neutral" variant="outline" class="mr-1" @click="editar(i)" />
                              <UTooltip :text="tt.visualizar2"><UButton icon="i-lucide-eye" size="xs" color="neutral" variant="ghost" :aria-label="`${tt.visualizar2}: ${a.nome}`" @click="vendo = i" /></UTooltip>
                              <UTooltip :text="tt.baixar"><UButton icon="i-lucide-download" size="xs" color="neutral" variant="ghost" :aria-label="`${tt.baixar}: ${a.nome}`" /></UTooltip>
                            </div>
                          </div>
                        </div>
                      </UFormField>
                      <UFormField :label="tt.responsavel">
                        <div class="flex items-center justify-between gap-2 rounded-md border border-default bg-default px-2.5 py-1.5 text-sm">
                          <span class="truncate">{{ aprovador.nome }}</span><UIcon name="i-lucide-chevron-down" class="size-4 text-dimmed" />
                        </div>
                      </UFormField>
                      <UFormField :label="tt.colaboradores">
                        <div class="flex items-center justify-between gap-2 rounded-md border border-default bg-default px-2.5 py-1.5 text-sm text-dimmed">
                          {{ tt.porFavorSelecione }}<UIcon name="i-lucide-chevron-down" class="size-4" />
                        </div>
                      </UFormField>
                      <UFormField :label="tt.prioridade">
                        <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
                          <span v-for="p in prioridades" :key="p" class="flex items-center gap-1.5">
                            <span class="flex size-4 items-center justify-center rounded-full border" :class="p === 'normal' ? 'border-primary' : 'border-accented'">
                              <span v-if="p === 'normal'" class="size-2 rounded-full bg-primary" />
                            </span>
                            <UBadge :label="tt.prioridades[p]" icon="i-lucide-gauge" :color="corDaPrioridade[p]" variant="soft" size="sm" />
                          </span>
                        </div>
                      </UFormField>
                      <div class="border-t border-default/40 pt-4">
                        <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">{{ tt.datas }}</p>
                        <div class="grid gap-3 sm:grid-cols-2">
                          <UFormField :label="tt.sidebar.vencimento">
                            <UInput :model-value="fmtOu(vencimento)" icon="i-lucide-calendar-clock" class="w-full" :disabled="concluida" />
                          </UFormField>
                          <UFormField :label="tt.sidebar.prazoFinal">
                            <UInput :model-value="prazoFinal ? fmt(prazoFinal) : ''" icon="i-lucide-flag" class="w-full" :disabled="concluida" />
                          </UFormField>
                        </div>
                      </div>
                    </div>
                  </section>

                  <USeparator />

                  <!-- Ação: o que o tipo da tarefa pede -->
                  <section class="space-y-4">
                    <div class="flex items-center gap-2">
                      <span class="inline-flex size-7 items-center justify-center rounded-lg bg-warning/15 text-warning"><UIcon name="i-lucide-zap" class="size-4" /></span>
                      <div>
                        <h3 class="text-sm font-semibold text-default">{{ tt.acao }}</h3>
                        <p class="text-xs text-muted">{{ tt.acaoNecessaria }}</p>
                      </div>
                    </div>

                    <div class="relative space-y-4 rounded-xl border border-default/40 bg-elevated/30 p-4">
                      <div class="flex items-center justify-between">
                        <span class="text-sm font-semibold text-highlighted">{{ tt.acao }}</span>
                        <AjudaDoCampo :texto="tt.acaoAjuda" />
                      </div>

                      <!-- PROPOSTA 2: o aviso, com o que conferir antes de decidir -->
                      <div v-if="!concluida" class="relative" data-aviso-da-acao>
                        <MarcaDoNovo v-if="marcar" :rotulo="t.r13.canvas.marca.aviso" lugar="right-3 -top-3" class="-inset-2" />
                        <UAlert color="info" variant="subtle" icon="i-lucide-file-check-2" :title="nt.aviso(lista.length)" :description="nt.avisoDescricao" />
                      </div>

                      <!-- A decisão: o rádio Aprovação do develop -->
                      <UFormField :label="tt.aprovacao" required :error="erroDecisao">
                        <template #hint><AjudaDoCampo :texto="tt.aprovacaoAjuda" /></template>
                        <URadioGroup v-model="decisao" :items="opcoes" :disabled="concluida" class="mt-1" />
                      </UFormField>
                      <UFormField v-if="decisao === 'rejected'" :label="tt.motivo" required :error="concluida ? undefined : erroMotivo">
                        <div class="rounded-md border border-default bg-default" :class="erroMotivo && !concluida && 'border-error'">
                          <div class="flex flex-wrap items-center gap-1 border-b border-default px-2 py-1.5 text-muted" aria-hidden="true">
                            <UIcon name="i-lucide-sparkles" class="size-4" /><span class="text-xs">IA</span>
                            <UIcon name="i-lucide-undo-2" class="ml-2 size-4" /><UIcon name="i-lucide-redo-2" class="size-4" />
                            <UIcon name="i-lucide-type" class="ml-2 size-4" /><UIcon name="i-lucide-list" class="ml-2 size-4" />
                            <UIcon name="i-lucide-bold" class="ml-2 size-4" /><UIcon name="i-lucide-italic" class="size-4" />
                            <UIcon name="i-lucide-underline" class="size-4" /><UIcon name="i-lucide-code" class="size-4" />
                          </div>
                          <UTextarea v-model="motivo" :placeholder="tt.escreva" :rows="3" autoresize variant="none" class="w-full" :disabled="concluida" />
                          <p class="px-3 pb-2 text-right text-xs text-muted">{{ contagemDoMotivo }}</p>
                        </div>
                      </UFormField>

                      <!-- O resultado -->
                      <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 translate-y-1">
                        <UAlert v-if="resultado" :color="resultado.cor" variant="subtle" :icon="resultado.icone" :description="resultado.texto" />
                      </Transition>

                      <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
                        <div v-if="registrando" class="absolute inset-0 flex items-center justify-center rounded-xl bg-default/70 backdrop-blur-[1px]">
                          <span class="flex items-center gap-2 rounded-lg bg-default px-4 py-3 text-sm text-highlighted shadow-lg ring-1 ring-default">
                            <UIcon name="i-lucide-loader-circle" class="size-4 animate-spin text-primary" />{{ tt.registrando }}
                          </span>
                        </div>
                      </Transition>
                    </div>
                  </section>
                </div>
              </div>

              <!-- Rodapé do develop: some com a tarefa concluída -->
              <div v-if="!concluida" class="flex shrink-0 justify-end gap-2 border-t border-default/50 bg-default/35 px-4 py-3">
                <UButton :label="salvando ? tt.guardando : tt.salvar" color="neutral" variant="outline" :loading="salvando" :disabled="salvando" @click="salvar" />
                <UButton :label="salvando ? tt.guardando : tt.guardar" color="neutral" variant="outline" :loading="salvando" :disabled="salvando" @click="guardar" />
                <UButton :label="salvando ? tt.guardando : tt.concluir" :loading="salvando" :disabled="salvando" @click="concluir" />
              </div>
            </div>

            <!-- ─────── Aba Item: os campos do item, como no develop ─────── -->
            <div v-else-if="aba === 'item'" class="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
              <div v-for="c in camposDoItem" :key="c.slug">
                <p class="text-sm font-semibold text-highlighted">{{ c.nome }}:</p>
                <p class="text-sm text-default">{{ valorDe(c.slug) }}</p>
              </div>
            </div>

            <!-- ─────── Aba Comentários ─────── -->
            <div v-else-if="aba === 'comentarios'" class="flex min-h-0 flex-1 flex-col">
              <p class="m-auto text-sm text-muted">{{ tt.semComentarios }}</p>
              <div class="border-t border-default p-3">
                <UTextarea :placeholder="tt.escrevaComentario" :rows="2" class="w-full" />
              </div>
            </div>

            <!-- ─────── Aba Logs de Auditoria ─────── -->
            <ol v-else class="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
              <li class="flex gap-3">
                <span class="mt-1.5 size-2.5 shrink-0 rounded-full bg-success" />
                <div class="min-w-0 flex-1">
                  <p class="flex flex-wrap items-center gap-1.5">
                    <UAvatar :text="criador.iniciais" size="2xs" />
                    <UBadge :label="tt.logCriou" icon="i-lucide-circle-plus" color="success" variant="subtle" size="sm" />
                    <UBadge :label="tt.logViaWorkflow" icon="i-lucide-workflow" color="neutral" variant="outline" size="sm" />
                  </p>
                  <p class="mt-1 text-sm text-default">{{ tt.criouTarefa(criador.nome) }}</p>
                </div>
                <span class="shrink-0 text-xs text-muted">{{ fmt(criadaEm) }}</span>
              </li>
              <li v-if="concluida && concluidaEm" class="flex gap-3">
                <span class="mt-1.5 size-2.5 shrink-0 rounded-full bg-info" />
                <div class="min-w-0 flex-1">
                  <p class="flex flex-wrap items-center gap-1.5">
                    <UAvatar :text="aprovador.iniciais" size="2xs" />
                    <UBadge :label="tt.logConcluiu" icon="i-lucide-circle-check" color="info" variant="subtle" size="sm" />
                  </p>
                  <p class="mt-1 text-sm text-default">{{ tt.concluiuTarefa(aprovador.nome) }}</p>
                </div>
                <span class="shrink-0 text-xs text-muted">{{ fmt(concluidaEm) }}</span>
              </li>
            </ol>
          </div>
          <!-- Alça de redimensionar, na borda esquerda (no fim do DOM, para não receber o 1º foco) -->
          <UTooltip :text="tt.redimensionar" :content="{ side: 'left' }">
            <button
              type="button"
              class="group absolute -left-1.5 top-0 z-50 flex h-full w-3 cursor-col-resize items-center justify-center"
              :aria-label="tt.redimensionar"
              @pointerdown="redimensionar"
            >
              <span class="h-10 w-1 rounded-full bg-accented transition group-hover:h-16 group-hover:bg-primary" />
            </button>
          </UTooltip>
        </div>
      </template>
    </USlideover>

    <!-- Ver o arquivo: a janela por cima da gaveta, como a do campo PDF (até 768 px) -->
    <UModal :open="!!visto" :title="visto?.nome" :ui="{ content: 'max-w-3xl', title: 'truncate pr-5' }" @update:open="v => { if (!v) vendo = null }">
      <template #body>
        <div v-if="visto" class="flex flex-col items-center gap-5 bg-elevated/50 py-4">
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div v-if="visto.html" class="texto-do-no min-h-[780px] w-[600px] max-w-full rounded-sm bg-white px-14 py-14 text-sm text-[#1f2937] shadow-md ring-1 ring-black/10" v-html="visto.html" />
          <PaginaDoDocumento v-for="(pg, i) in visto.paginas" v-else :key="pg + i" :tipo="pg" :item="item" :largura="600" :numero="i + 1" :total="visto.paginas.length" />
        </div>
      </template>
    </UModal>

    <!-- PROPOSTA: editar o DOCX antes de decidir -->
    <UModal :open="editando != null" :title="editando == null ? '' : nt.editor.titulo(lista[editando]!.nome)" :ui="{ content: 'max-w-4xl', title: 'truncate pr-5' }" @update:open="v => { if (!v) editando = null }">
      <template #body><EditorDoTexto v-if="editando != null" v-model="texto" :t="t" sem-variaveis alto /></template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="nt.editor.cancelar" color="neutral" variant="outline" @click="editando = null" />
          <UButton :label="nt.editor.salvar" icon="i-lucide-check" :loading="salvandoVersao" @click="salvarVersao" />
        </div>
      </template>
    </UModal>
  </div>
</template>
