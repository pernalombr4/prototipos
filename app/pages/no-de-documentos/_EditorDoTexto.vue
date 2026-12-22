<script setup lang="ts">
/**
 * PROPOSTA (rodada 13): o texto do documento montado no próprio nó. TipTap pelo `UEditor`, como nos campos HTML do
 * produto, com a variável mostrada pelo nome e o bloco de tabela de itens. A mesma peça serve ao Conteúdo da Tarefa da
 * Aprovação (`simples`, sem alinhamento nem tabela) e à edição do DOCX na tarefa.
 */
import type { Editor } from '@tiptap/core'
import type { EditorToolbarItem } from '@nuxt/ui'
import { TextAlign } from '@tiptap/extension-text-align'
import type { TabelaDeItens } from './nos'
import { tabelaNova } from './nos'
import type { Variavel } from './variaveis'
import { CONTEXTO, valorDoCampo } from './variaveis'
import { filtroCompleto, itensQueAtendem } from './documento'
import { camposDeContratos, itens } from './mocks'
import type { Textos } from './textos'
import { TabelaNoTexto, VariavelNoTexto } from './extensoes'
import InserirVariavel from './_InserirVariavel.vue'
import TabelaDeItensForm from './_TabelaDeItens.vue'

const props = defineProps<{
  t: Textos
  simples?: boolean
  /** Sem variáveis nem tabela: a edição do documento pronto, na tarefa. */
  semVariaveis?: boolean
  placeholder?: string
  invalido?: boolean
  alto?: boolean
}>()
const html = defineModel<string>({ required: true })

const c = computed(() => props.t.r13.gerar.corpo)
const tt = computed(() => props.t.r13.gerar.tabela)
const contexto = inject(CONTEXTO, null)
const caixa = ref<{ editor?: Editor } | null>(null)
const editor = () => caixa.value?.editor

const nomeDaColuna = (slug: string) => camposDeContratos.find(x => x.slug === slug)?.nome ?? slug
const extensoes = [
  TextAlign.configure({ types: ['heading', 'paragraph'] }),
  VariavelNoTexto,
  TabelaNoTexto.configure({
    colunas: (x: TabelaDeItens) => x.columns.map(nomeDaColuna),
    linhas: (x: TabelaDeItens) => ((x.scope === 'some' ? itensQueAtendem(x.filters) : itens) ?? itens).slice(0, 2).map(i => x.columns.map(s => valorDoCampo(i, s, props.t.locale))),
    resumo: (x: TabelaDeItens) => tt.value.resumo(props.t.categoria, x.columns.length, x.scope === 'some' ? x.filters.filter(filtroCompleto).length : 0),
    rotulos: () => ({ configurar: tt.value.configurar, remover: tt.value.remover }),
    configurar: (x: TabelaDeItens, posicao: number) => abrirTabela(x, posicao),
  }),
]

const barra = computed<EditorToolbarItem[][]>(() => [
  [{ kind: 'undo', icon: 'i-lucide-undo-2' }, { kind: 'redo', icon: 'i-lucide-redo-2' }],
  ...(props.simples ? [] : [[{ kind: 'heading' as const, level: 1 as const, icon: 'i-lucide-heading-1' }, { kind: 'heading' as const, level: 2 as const, icon: 'i-lucide-heading-2' }]]),
  [{ kind: 'mark', mark: 'bold', icon: 'i-lucide-bold' }, { kind: 'mark', mark: 'italic', icon: 'i-lucide-italic' }, { kind: 'mark', mark: 'underline', icon: 'i-lucide-underline' }],
  [{ kind: 'bulletList', icon: 'i-lucide-list' }, { kind: 'orderedList', icon: 'i-lucide-list-ordered' }],
])
const alinhamentos = computed(() => [(['left', 'center', 'right', 'justify'] as const).map(a => ({
  label: c.value.alinhar[a],
  icon: `i-lucide-align-${a}`,
  onSelect: () => { editor()?.chain().focus().setTextAlign(a).run() },
}))])

/* ---------- variável ---------- */

const bloco = (v: Variavel) => ({ type: 'variavel', attrs: { chave: v.chave, nome: v.nome } })
function inserir(v: Variavel) {
  editor()?.chain().focus().insertContent([bloco(v), { type: 'text', text: ' ' }]).run()
}
function soltar(e: DragEvent) {
  const v = contexto?.arrastando.value
  if (!v || props.semVariaveis) return
  e.preventDefault()
  e.stopPropagation()
  if (contexto) contexto.arrastando.value = null
  if (['File', 'Item', 'List'].includes(v.tipo)) return
  const ed = editor()
  const alvo = ed?.view.posAtCoords({ left: e.clientX, top: e.clientY })?.pos
  if (alvo == null) return inserir(v)
  ed!.chain().focus().insertContentAt(alvo, bloco(v)).run()
}

/* ---------- tabela ---------- */

const janela = ref(false)
const tabela = ref<TabelaDeItens>(tabelaNova())
const posicao = ref<number | null>(null)
const tentou = ref(false)
const erros = computed(() => ({
  filtros: tentou.value && tabela.value.scope === 'some' && !tabela.value.filters.some(filtroCompleto) ? props.t.r13.erros.filtros : undefined,
  colunas: tentou.value && !tabela.value.columns.length ? props.t.r13.erros.colunas : undefined,
}))
function abrirTabela(x: TabelaDeItens | null, pos: number | null) {
  tabela.value = JSON.parse(JSON.stringify(x ?? tabelaNova()))
  posicao.value = pos
  tentou.value = false
  janela.value = true
}
function salvarTabela() {
  tentou.value = true
  if (erros.value.filtros || erros.value.colunas) return
  const conteudo = { type: 'tabelaDeItens', attrs: { tabela: JSON.parse(JSON.stringify(tabela.value)) } }
  const ed = editor()
  if (posicao.value == null) ed?.chain().focus().insertContent(conteudo).run()
  else ed?.chain().focus().insertContentAt({ from: posicao.value, to: posicao.value + 1 }, conteudo).run()
  janela.value = false
}
</script>

<template>
  <ClientOnly>
    <div
      class="rounded-md border bg-default transition-[border-color,box-shadow] duration-150 focus-within:border-primary/60"
      :class="[invalido ? 'border-error' : 'border-accented', contexto?.arrastando.value && !semVariaveis && !['File', 'Item', 'List'].includes(contexto.arrastando.value.tipo) && 'border-primary/60 ring-2 ring-primary/20']"
      @drop.capture="soltar"
      @dragover.prevent
    >
      <UEditor
        ref="caixa"
        v-slot="{ editor: ed }"
        v-model="html"
        content-type="html"
        :placeholder="placeholder"
        :extensions="extensoes"
        :ui="{ base: ['texto-do-no px-4 sm:px-4 py-3 text-sm focus:outline-none overflow-y-auto', simples ? 'min-h-20' : alto ? 'min-h-[24rem] max-h-[52vh]' : 'min-h-56 max-h-96'].join(' ') }"
      >
        <div class="flex flex-wrap items-center gap-1 border-b border-default px-1.5 py-1">
          <UEditorToolbar :editor="ed" :items="barra" size="xs" />
          <UDropdownMenu v-if="!simples" :items="alinhamentos">
            <UButton icon="i-lucide-align-left" trailing-icon="i-lucide-chevron-down" size="xs" color="neutral" variant="ghost" :aria-label="c.alinhar.left" />
          </UDropdownMenu>
          <span class="ml-auto flex items-center gap-1.5">
            <UButton v-if="!simples && !semVariaveis" :label="c.tabela" icon="i-lucide-table" size="xs" color="neutral" variant="outline" @click="abrirTabela(null, null)" />
            <InserirVariavel v-if="!semVariaveis && contexto" :t="t" @escolher="inserir" />
          </span>
        </div>
      </UEditor>
    </div>
    <template #fallback><USkeleton class="h-40 w-full" /></template>
  </ClientOnly>

  <UModal v-if="!simples && !semVariaveis" v-model:open="janela" :title="tt.titulo" :description="tt.descricao" :ui="{ content: 'max-w-2xl' }">
    <template #body>
      <TabelaDeItensForm v-model="tabela" :t="t" :erro-filtros="erros.filtros" :erro-colunas="erros.colunas" />
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="tt.cancelar" color="neutral" variant="outline" @click="janela = false" />
        <UButton :label="posicao == null ? tt.inserir : tt.salvar" icon="i-lucide-check" @click="salvarTabela" />
      </div>
    </template>
  </UModal>
</template>

<style>
.texto-do-no > * { margin-block: .5rem; }
.texto-do-no h1 { font-size: 1.25rem; font-weight: 700; }
.texto-do-no h2 { font-size: 1.05rem; font-weight: 600; }
.variavel-no-texto {
  display: inline-block;
  padding: 0 .375rem;
  border-radius: .25rem;
  background: color-mix(in oklab, var(--ui-primary) 12%, transparent);
  color: var(--ui-primary);
  font-weight: 500;
  white-space: nowrap;
}
.variavel-no-texto.ProseMirror-selectednode { outline: 2px solid var(--ui-primary); }
.tabela-no-texto { border: 1px solid var(--ui-border-accented); border-radius: .5rem; overflow: hidden; }
.tabela-no-texto-topo { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; padding: .375rem .625rem; background: var(--ui-bg-elevated); font-size: .75rem; color: var(--ui-text-toned); }
.tabela-no-texto-acoes { margin-left: auto; display: flex; gap: .375rem; }
.tabela-no-texto-acoes button { padding: .125rem .5rem; border: 1px solid var(--ui-border-accented); border-radius: .25rem; background: var(--ui-bg); color: var(--ui-text); cursor: pointer; transition: background-color .15s; }
.tabela-no-texto-acoes button:hover { background: var(--ui-bg-elevated); }
.tabela-no-texto-rolagem { overflow-x: auto; }
.tabela-no-texto table { width: 100%; font-size: .75rem; border-collapse: collapse; }
.tabela-no-texto :is(th, td) { padding: .375rem .625rem; border-top: 1px solid var(--ui-border); text-align: left; white-space: nowrap; }
.tabela-no-texto td { color: var(--ui-text-muted); }
</style>
