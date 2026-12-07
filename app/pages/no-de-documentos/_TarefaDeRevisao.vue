<script setup lang="ts">
/**
 * A tarefa que o modo Manual cria para quem revisa, na gaveta de tarefa do develop (rodada 7).
 *
 * Nada aqui é proposta, salvo o que está marcado PROPOSTA. A casca é a gaveta de Tarefas Rápidas vista no develop
 * em 03/12/2026 (workspace de exploração, tarefa do nó Aprovação) e conferida no código do front da mesma data:
 *  - gaveta à direita, 700 px por padrão, redimensionável de 400 a 1400 px pela alça da borda esquerda;
 *  - 2 colunas: a sidebar da entidade e as abas. Na gaveta de 700 px, as abas ficam com 624 px com a sidebar
 *    recolhida (o padrão da gaveta: só ícones) e com 360 px com ela aberta (medido no develop);
 *  - abas Tarefa (com "!" enquanto há ação pendente), Item (a tarefa tem item), Comentários e Logs de Auditoria;
 *  - cabeçalho da aba Tarefa (nome, Vencimento, Reference e selos) só com a sidebar recolhida;
 *  - "Detalhes da tarefa" (Nome, Descrição, Responsável, Colaboradores, Prioridade, DATAS);
 *  - a seção "Ação" ("Complete a ação necessária para avançar nesta tarefa"), onde o tipo da tarefa põe o que pede;
 *    na tarefa de aprovação é o rádio Aprovação (Aprovado e Rejeitado) e, na recusa, o Motivo obrigatório;
 *  - o rodapé fixo: Salvar alterações, Guardar progresso, Concluir tarefa. Some quando a tarefa está concluída.
 *
 * PROPOSTA, só dentro da seção "Ação":
 *  1. o aviso "Revise o documento", no padrão da tarefa de envelope do nó Assinatura;
 *  2. o documento gerado como arquivo, no padrão do campo PDF: nome, data, ver (janela por cima) e baixar, e
 *     "Editar no editor" quando o nó permite;
 *  3. onde a chancela entra, ou o aviso de quem não tem chancela cadastrada (Aprovado desligado);
 *  4. o rádio Aprovação com as saídas do nó, Aprovado e Rejeitado (o mesmo rótulo da tarefa de aprovação do develop), e o Motivo obrigatório;
 *  5. ao concluir com Aprovado e chancela, o ENSPACE converte, junta e chancela, e a seção mostra o PDF final.
 */
import type { ConfiguracaoDoDocumento, Pessoa } from './mocks'
import { AGORA, camposDeContratos, chancelaPorId, data as formatarData, itens, moeda, modelosDeContratos, pessoas } from './mocks'
import type { Textos } from './textos'
import { chancelaLigada, chancelaParaOItem, linhasDaTabela, modeloParaOItem, nomeDaChancela, paginasDe, tamanhoDaChancela } from './documento'
import PaginaDoDocumento from './_PaginaDoDocumento.vue'
import Chancela from './_Chancela.vue'
import AjudaDoCampo from './_AjudaDoCampo.vue'

const props = defineProps<{
  t: Textos
  config: ConfiguracaoDoDocumento
  revisor: Pessoa
}>()

const toast = useToast()
const tt = computed(() => props.t.tarefa)
const r9 = computed(() => props.t.r9.tarefa)
const item = itens[0]!
const criador = pessoas[2]!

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

/* ─────────────── O documento e a chancela ─────────────── */
const usaChancela = computed(() => chancelaLigada(props.config))

/* Rodada 9: quem revisa escolhe o modelo e a chancela entre os liberados no nó */
const escolheModelo = computed(() => props.config.source === 'template' && props.config.template_mode === 'reviewer_choice')
const escolheChancela = computed(() => usaChancela.value && props.config.seal.type === 'reviewer_choice')
const modeloEscolhido = ref<number | undefined>(props.config.template_options[0])
const chancelaEscolhida = ref<number | undefined>()
const opcoesDeModelo = computed(() => modelosDeContratos.filter(m => props.config.template_options.includes(m.id)).map(m => ({ value: m.id, label: m.nome })))
const opcoesDeChancela = computed(() => props.config.seal.options.map(id => chancelaPorId(id)).filter(x => !!x).map(x => ({ value: x!.id, label: x!.nome })))
const modeloDoDocumento = computed(() => modeloParaOItem(props.config, item, modeloEscolhido.value))
const gerando = ref(false)
watch(modeloEscolhido, (id, antes) => {
  if (antes == null || id == null) return
  gerando.value = true
  setTimeout(() => {
    gerando.value = false
    toast.add({ title: r9.value.toastModelo(modeloDoDocumento.value?.nome ?? ''), icon: 'i-lucide-file-check-2', color: 'success' })
  }, 900)
})
const erroDaChancela = computed(() => tentou.value && decisao.value === 'approved' && escolheChancela.value && !chancelaEscolhida.value ? r9.value.escolhaAntes : undefined)

const deQuem = computed(() => nomeDaChancela(props.config, item, props.revisor, chancelaEscolhida.value))
const urlDaChancela = computed(() => chancelaParaOItem(props.config, item, chancelaEscolhida.value)?.url ?? null)
const semChancela = computed(() => usaChancela.value && props.config.seal.type === 'user' && !props.revisor.custom_seal)
const ultima = computed(() => props.config.seal.pages === 'last')
const paginas = computed(() => {
  const p = paginasDe({ ...props.config, format: 'pdf' })
  return props.config.merge.enabled ? p : p.filter(x => x !== 'anexo')
})
const tamanho = computed(() => tamanhoDaChancela(props.config))
const canto = computed(() => tt.value.cantos[props.config.seal.position])
const onde = computed(() => r9.value.onde(canto.value, ultima.value))
/** Rodada 9: com "Somente a última página", a chancela entra só na última página do documento gerado, antes dos PDFs juntados. */
const ultimaDoDocumento = computed(() => {
  let i = paginas.value.length - 1
  while (i > 0 && paginas.value[i] === 'anexo') i--
  return i
})
const recebeChancela = (i: number) => !ultima.value || i === ultimaDoDocumento.value
const nomeDoArquivo = computed(() => `Contrato ${item.numero_do_contrato} ${item.cliente}.pdf`)

const fmt = (d: Date, comHora = true) => new Intl.DateTimeFormat(props.t.locale, comHora ? { dateStyle: 'short', timeStyle: 'short' } : { dateStyle: 'short' }).format(d)
const criadaEm = new Date(AGORA.getTime() - 25 * 60_000)
const vencimento = computed(() => {
  const d = new Date(criadaEm)
  if (props.config.review.deadline_unit === 'hour') d.setHours(d.getHours() + props.config.review.deadline_amount)
  else d.setDate(d.getDate() + props.config.review.deadline_amount)
  return d
})
const concluidaEm = ref<Date | null>(null)

/* ─────────────── A ação ─────────────── */
type Decisao = '' | 'approved' | 'rejected'
const decisao = ref<Decisao>('')
const motivo = ref('')
const tentou = ref(false)
const salvando = ref(false)
const aplicando = ref(false)
const vendo = ref(false)

const opcoes = computed(() => [
  { value: 'approved', label: tt.value.aprovado, disabled: semChancela.value },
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
  if (!decisao.value || erroMotivo.value || erroDaChancela.value) return
  salvando.value = true
  const comChancela = decisao.value === 'approved' && usaChancela.value
  aplicando.value = true
  setTimeout(() => {
    salvando.value = false
    aplicando.value = false
    status.value = 'completed'
    concluidaEm.value = new Date(AGORA)
    toast.add({ title: tt.value.toastConcluida, icon: comChancela ? 'i-lucide-stamp' : 'i-lucide-circle-check', color: 'success' })
  }, comChancela ? 1300 : 600)
}

const resultado = computed(() => {
  if (!concluida.value || !concluidaEm.value) return null
  const quando = fmt(concluidaEm.value)
  if (decisao.value === 'rejected') return { cor: 'error' as const, icone: 'i-lucide-circle-x', texto: tt.value.resultadoRejeitado(props.revisor.nome, quando) }
  if (usaChancela.value) return { cor: 'success' as const, icone: 'i-lucide-stamp', texto: tt.value.resultadoChancelado(props.revisor.nome, quando) }
  return { cor: 'success' as const, icone: 'i-lucide-circle-check', texto: tt.value.resultadoAprovado(props.revisor.nome, quando) }
})
const chancelado = computed(() => concluida.value && decisao.value === 'approved' && usaChancela.value)

/* ─────────────── A sidebar ─────────────── */
const atrasada = computed(() => !concluida.value && vencimento.value < AGORA)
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
    { chave: 'responsavel', icone: 'i-lucide-user', rotulo: s.responsavel, valor: props.revisor.nome },
    { chave: 'vencimento', icone: 'i-lucide-calendar-clock', rotulo: s.vencimento, valor: fmt(vencimento.value) },
    { chave: 'prazo', icone: 'i-lucide-flag', rotulo: s.prazoFinal, valor: '-' },
    { chave: 'concluida', icone: 'i-lucide-calendar-check', rotulo: s.concluidaEm, valor: concluidaEm.value ? fmt(concluidaEm.value) : '-' },
    { chave: 'criado', icone: 'i-lucide-calendar-plus', rotulo: s.criadoEm, valor: fmt(criadaEm) },
    { chave: 'atualizado', icone: 'i-lucide-calendar-clock', rotulo: s.atualizadoEm, valor: fmt(concluidaEm.value ?? criadaEm) },
  ]
})

/* ─────────────── Aba Item: os campos do item, como no develop ─────────────── */
function valorDoCampo(slug: string) {
  const v = (item as unknown as Record<string, unknown>)[slug]
  if (slug === 'valor_mensal') return moeda(v as number, props.t.locale)
  if (slug === 'data_de_inicio') return formatarData(v as string, props.t.locale)
  return v === undefined ? '' : String(v)
}
const camposDoItem = computed(() => camposDeContratos.filter(c => valorDoCampo(c.slug)))

const prioridades = ['low', 'normal', 'high', 'urgent'] as const
const corDaPrioridade = { low: 'info', normal: 'neutral', high: 'warning', urgent: 'error' } as const
const descricao = computed(() => props.config.review.instructions)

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
  chancelaEscolhida.value = undefined
  modeloEscolhido.value = props.config.template_options[0]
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
          <span class="block truncate text-sm font-medium text-highlighted">{{ tt.nome(item.reference, usaChancela) }}</span>
          <span class="mt-1 line-clamp-2 text-xs text-muted">{{ descricao }}</span>
          <span class="mt-3 flex flex-wrap gap-1.5">
            <UBadge color="neutral" variant="soft" size="sm" icon="i-lucide-gauge">{{ tt.prioridades.normal }}</UBadge>
            <UBadge color="neutral" variant="outline" size="sm" icon="i-lucide-calendar">{{ fmt(vencimento, false) }}</UBadge>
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
    <USlideover v-model:open="aberta" :title="tt.nome(item.reference, usaChancela)" :description="tt.sidebar.titulo" :ui="{ content: 'w-auto max-w-none' }" :content="{ onOpenAutoFocus: (e: Event) => e.preventDefault() }">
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
                :name="tt.nome(item.reference, usaChancela)"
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
                    <h2 class="text-lg font-semibold leading-snug tracking-tight text-highlighted">{{ tt.nome(item.reference, usaChancela) }}</h2>
                    <p class="flex items-center gap-2 text-xs text-muted">
                      <UIcon name="i-lucide-calendar-clock" class="size-3.5 shrink-0 opacity-80" />
                      <span class="font-medium text-default/80">{{ tt.sidebar.vencimento }}</span>{{ fmt(vencimento) }}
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
                        <UInput :model-value="tt.nome(item.reference, usaChancela)" class="w-full" :disabled="concluida" />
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
                      <UFormField :label="tt.responsavel">
                        <div class="flex items-center justify-between gap-2 rounded-md border border-default bg-default px-2.5 py-1.5 text-sm">
                          <span class="truncate">{{ revisor.nome }}</span><UIcon name="i-lucide-chevron-down" class="size-4 text-dimmed" />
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
                            <UInput :model-value="fmt(vencimento)" icon="i-lucide-calendar-clock" class="w-full" :disabled="concluida" />
                          </UFormField>
                          <UFormField :label="tt.sidebar.prazoFinal">
                            <UInput model-value="" icon="i-lucide-flag" class="w-full" :disabled="concluida" />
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

                      <!-- PROPOSTA 1: o aviso, no padrão da tarefa de envelope do nó Assinatura -->
                      <UAlert
                        color="info"
                        variant="subtle"
                        icon="i-lucide-file-check-2"
                        :title="tt.revise"
                        :description="usaChancela ? r9.reviseComChancela(onde) : tt.reviseSemChancela"
                      />

                      <!-- PROPOSTA (rodada 9): quem revisa escolhe o modelo; trocar gera o documento de novo -->
                      <UFormField v-if="escolheModelo" :label="r9.modelo" :help="r9.modeloAjuda" required>
                        <USelect v-model="modeloEscolhido" :items="opcoesDeModelo" :disabled="concluida || gerando" :loading="gerando" class="w-full" />
                      </UFormField>

                      <!-- PROPOSTA 2: o documento como arquivo, no padrão do campo PDF -->
                      <div class="space-y-2" :class="gerando && 'pointer-events-none opacity-50 transition-opacity'">
                        <p class="text-sm font-medium text-highlighted">{{ tt.documento }}</p>
                        <div class="flex items-center justify-between gap-3 rounded-lg border border-default bg-elevated/50 p-2.5 transition-colors hover:bg-accented/40">
                          <div class="flex min-w-0 items-center gap-3">
                            <UIcon :name="chancelado ? 'i-lucide-file-badge' : 'i-lucide-file-text'" class="size-5 shrink-0" :class="chancelado ? 'text-success' : 'text-dimmed'" />
                            <div class="min-w-0">
                              <ULink as="button" class="block max-w-full truncate text-left text-sm font-medium hover:underline" :title="nomeDoArquivo" @click="vendo = true">{{ nomeDoArquivo }}</ULink>
                              <p class="truncate text-xs text-muted">
                                {{ chancelado && concluidaEm ? tt.chanceladoEm(fmt(concluidaEm), tt.paginas(paginas.length)) : tt.geradoEm(fmt(criadaEm), tt.paginas(paginas.length)) }}
                              </p>
                            </div>
                          </div>
                          <div class="flex shrink-0 items-center gap-1">
                            <UTooltip :text="tt.visualizar2"><UButton icon="i-lucide-eye" size="xs" color="neutral" variant="ghost" :aria-label="tt.visualizar2" @click="vendo = true" /></UTooltip>
                            <UTooltip :text="tt.baixar"><UButton icon="i-lucide-download" size="xs" color="neutral" variant="ghost" :aria-label="tt.baixar" /></UTooltip>
                            <UTooltip v-if="config.review.allow_edit && !concluida" :text="tt.editar">
                              <UButton icon="i-lucide-pencil" size="xs" color="neutral" variant="ghost" :aria-label="tt.editar" @click="toast.add({ title: tt.editarToast, icon: 'i-lucide-info' })" />
                            </UTooltip>
                          </div>
                        </div>
                        <p v-if="config.merge.enabled" class="flex items-center gap-1.5 text-xs text-muted">
                          <UIcon name="i-lucide-paperclip" class="size-3.5" />{{ tt.juntado('Proposta comercial aprovada.pdf') }}
                        </p>
                      </div>

                      <!-- PROPOSTA 3: a chancela -->
                      <!-- Rejeitado e concluído: a chancela não entra, então a linha sai -->
                      <template v-if="usaChancela && !(concluida && decisao === 'rejected')">
                        <UAlert v-if="semChancela" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :title="tt.semChancelaTitulo" :description="tt.semChancelaDescricao" />
                        <!-- PROPOSTA (rodada 9): quem revisa escolhe a chancela entre as liberadas no nó -->
                        <UFormField v-else-if="escolheChancela && !chancelado" :label="r9.chancela" :error="erroDaChancela" required>
                          <template #hint><AjudaDoCampo :texto="r9.chancelaAjuda" /></template>
                          <div class="flex items-center gap-3">
                            <span v-if="chancelaEscolhida" class="size-10 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="deQuem" :rotulo="`${deQuem} · ${r9.chancela}`" :url="urlDaChancela" /></span>
                            <USelect v-model="chancelaEscolhida" :items="opcoesDeChancela" :placeholder="r9.chancelaPlaceholder" :disabled="concluida" class="min-w-0 flex-1" />
                          </div>
                          <p v-if="chancelaEscolhida" class="mt-1.5 text-xs text-muted">{{ r9.chancelaEntra(deQuem, onde) }}</p>
                        </UFormField>
                        <div v-else class="flex items-center gap-3 text-sm text-default">
                          <span class="size-10 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="deQuem" :rotulo="config.seal.type === 'user' ? undefined : `${deQuem} · ${r9.chancela}`" :url="urlDaChancela" /></span>
                          {{ chancelado ? r9.aplicada(ultima) : config.seal.type === 'user' ? r9.suaChancela(onde) : r9.chancelaEntra(deQuem, onde) }}
                        </div>
                      </template>

                      <!-- PROPOSTA 4: a decisão, no padrão do rádio Aprovação -->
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

                      <!-- PROPOSTA 5: o resultado -->
                      <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 translate-y-1">
                        <UAlert v-if="resultado" :color="resultado.cor" variant="subtle" :icon="resultado.icone" :description="resultado.texto" />
                      </Transition>

                      <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
                        <div v-if="aplicando" class="absolute inset-0 flex items-center justify-center rounded-xl bg-default/70 backdrop-blur-[1px]">
                          <span class="flex items-center gap-2 rounded-lg bg-default px-4 py-3 text-sm text-highlighted shadow-lg ring-1 ring-default">
                            <UIcon name="i-lucide-loader-circle" class="size-4 animate-spin text-primary" />{{ decisao === 'approved' && usaChancela ? tt.aplicando : tt.registrando }}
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
                <p class="text-sm text-default">{{ valorDoCampo(c.slug) }}</p>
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
                    <UAvatar :text="revisor.iniciais" size="2xs" />
                    <UBadge :label="tt.logConcluiu" icon="i-lucide-circle-check" color="info" variant="subtle" size="sm" />
                  </p>
                  <p class="mt-1 text-sm text-default">{{ tt.concluiuTarefa(revisor.nome) }}</p>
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

    <!-- Ver o documento: a janela por cima da gaveta, como a do campo PDF (até 768 px) -->
    <UModal v-model:open="vendo" :title="nomeDoArquivo" :ui="{ content: 'max-w-3xl', title: 'truncate pr-5' }">
      <template #body>
        <div class="flex flex-col items-center gap-5 bg-elevated/50 py-4">
          <PaginaDoDocumento
            v-for="(pg, i) in paginas"
            :key="pg + i"
            :tipo="pg"
            :item="item"
            :idioma="modeloDoDocumento?.idioma"
            :largura="600"
            :colunas="config.item_list.columns"
            :linhas="linhasDaTabela(config)"
            :numero="i + 1"
            :total="paginas.length"
            :lugar-da-chancela="usaChancela && !semChancela && !chancelado && recebeChancela(i) ? { posicao: config.seal.position, ...tamanho, texto: tt.aChancelaEntraAqui } : null"
            :chancela="chancelado && recebeChancela(i) ? { posicao: config.seal.position, ...tamanho, nome: deQuem, url: urlDaChancela } : null"
          />
        </div>
      </template>
    </UModal>
  </div>
</template>
