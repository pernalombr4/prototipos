<script setup lang="ts">
/**
 * PROPOSTA: a lista de documentos de conhecimento, a mesma no workspace e no
 * agente. Cada linha diz como o agente lê o documento: "Fixado" (sempre
 * inteiro) ou "Automática" (inteiro enquanto couber, por trechos acima disso).
 *
 * Montagem das tabelas de itens do ENSPACE (rodada 6, correção da redatora em
 * 2026-12-01): EnTable do SDK, caixa de seleção, coluna Ações primeiro com o ⋮
 * vertical e, embaixo, a base da tabela de itens (_BaseDaTabela.vue), que conta
 * os registros. Os selecionados aparecem na barra, como na tabela de itens. A
 * EnTable não tem espaço para ajuda no cabeçalho; a ajuda da coluna Leitura
 * fica na dica do botão Fixar de cada linha.
 *
 * Rodada 7 (pedido da redatora em 2026-12-01): filtro em cada coluna, como nas
 * tabelas de itens e de tarefas.
 *
 * `compacta` mostra só Documento, Tamanho e Leitura: é o resumo do
 * conhecimento do workspace dentro do cadastro do agente, onde ele só se lê.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Textos } from './textos'
import { pessoaPorId, EU, type ArquivoDeReferencia } from './mocks'
import { formatarData, iconeDoDocumento } from './estado'
import BaseDaTabela from './_BaseDaTabela.vue'
import FiltrosNoCabecalho from './_FiltrosNoCabecalho.vue'
import { aplicarFiltros, type DefDeFiltro, type ValoresDosFiltros } from './filtroDaColuna'

const props = defineProps<{ t: Textos, docs: ArquivoDeReferencia[], compacta?: boolean, embutida?: boolean }>()
const emit = defineEmits<{ remover: [id: string] }>()
const selecionados = defineModel<ArquivoDeReferencia[]>('selecionados', { default: () => [] })
const toast = useToast()
const idioma = useIdioma()
const k = computed(() => props.t.conhecimento)

/* ───────────── Tabela ───────────── */

const colunas = computed<EnTableColumn[]>(() => {
  const c = k.value.colunas
  return props.compacta
    ? [{ key: 'nome', label: c.nome }, { key: 'tamanho', label: c.tamanho }, { key: 'leitura', label: c.leitura }]
    : [
        { key: 'acoes', label: c.acoes },
        { key: 'nome', label: c.nome },
        { key: 'tamanho', label: c.tamanho },
        { key: 'leitura', label: c.leitura },
        { key: 'enviado', label: c.enviado },
        { key: 'por', label: c.por },
      ]
})
/* Larguras fixas: sem elas a EnTable divide por igual, e Ações fica tão larga quanto Documento. */
const larguras = computed(() => props.compacta
  ? { nome: 420, tamanho: 120, leitura: 170 }
  : { acoes: 64, nome: 360, tamanho: 110, leitura: 150, enviado: 130, por: 210 })
const filtrosDaColuna = ref<ValoresDosFiltros>({})
const defs = computed<DefDeFiltro<ArquivoDeReferencia>[]>(() => {
  const c = k.value.colunas
  const unicos = <T,>(l: T[]) => [...new Set(l)]
  const l: DefDeFiltro<ArquivoDeReferencia>[] = [
    { key: 'nome', label: c.nome, tipo: 'texto', valor: d => d.nome },
    { key: 'tamanho', label: c.tamanho, tipo: 'numero', valor: d => d.tamanho },
    { key: 'leitura', label: c.leitura, tipo: 'opcoes', opcoes: [{ valor: 'fixado', rotulo: props.compacta ? k.value.leituraFixado : k.value.fixado, icone: 'i-lucide-pin' }, { valor: 'automatica', rotulo: k.value.leituraAuto, icone: 'i-lucide-sparkles' }], valor: d => d.fixado ? 'fixado' : 'automatica' },
  ]
  if (!props.compacta) {
    l.push(
      { key: 'enviado', label: c.enviado, tipo: 'data', valor: d => d.enviadoEm },
      { key: 'por', label: c.por, tipo: 'opcoes', opcoes: unicos(props.docs.map(d => d.enviadoPor)).map(id => ({ valor: String(id), rotulo: pessoaPorId(id).nome })), valor: d => String(d.enviadoPor) },
    )
  }
  return l
})
const filtrados = computed(() => aplicarFiltros(props.docs, defs.value, filtrosDaColuna.value))
/* As linhas são os próprios documentos: Fixar e Substituir mudam o objeto da lista. */
const linhas = computed(() => filtrados.value as unknown as Record<string, unknown>[])
const doc = (row: unknown) => row as ArquivoDeReferencia
const selecao = computed({
  get: () => selecionados.value as unknown as Record<string, unknown>[],
  set: (v: Record<string, unknown>[]) => { selecionados.value = v as unknown as ArquivoDeReferencia[] },
})
/* Documento que saiu da lista sai da seleção. */
watch(() => props.docs, (d) => { selecionados.value = selecionados.value.filter(x => d.includes(x)) })

/* ───────────── Ações ───────────── */

function fixar(d: ArquivoDeReferencia) {
  d.fixado = !d.fixado
  toast.add({ title: d.fixado ? k.value.fixou(d.nome) : k.value.desafixou(d.nome), icon: d.fixado ? 'i-lucide-pin' : 'i-lucide-pin-off', color: 'neutral' })
}
function novaVersao(d: ArquivoDeReferencia, icone: string) {
  d.versao += 1
  d.enviadoEm = '2026-11-16'
  d.enviadoPor = EU
  toast.add({ title: k.value.substituido(d.nome, d.versao), icon: icone, color: 'success' })
}

// Arquivo: "Substituir" abre a janela de arquivo; o escolhido vira a versão nova.
const seletor = ref<HTMLInputElement | null>(null)
const alvo = ref<ArquivoDeReferencia | null>(null)
function escolherArquivo(d: ArquivoDeReferencia) {
  alvo.value = d
  seletor.value?.click()
}
function aoEscolher(e: Event) {
  const entrada = e.target as HTMLInputElement
  if (alvo.value && entrada.files?.length) novaVersao(alvo.value, 'i-lucide-refresh-cw')
  entrada.value = ''
  alvo.value = null
}

// Texto: "Editar" abre o mesmo formulário de "Escrever texto", já preenchido.
const editando = ref<ArquivoDeReferencia | null>(null)
const nomeEditado = ref('')
const textoEditado = ref('')
const editorAberto = computed({
  get: () => !!editando.value,
  set: (v: boolean) => { if (!v) editando.value = null },
})
function editar(d: ArquivoDeReferencia) {
  editando.value = d
  nomeEditado.value = d.nome
  textoEditado.value = d.texto ?? ''
}
function salvarTexto() {
  const d = editando.value
  if (!d || !nomeEditado.value.trim() || !textoEditado.value.trim()) return
  d.nome = nomeEditado.value.trim()
  d.texto = textoEditado.value
  d.tamanho = Math.max(1, Math.round(textoEditado.value.length / 1024))
  novaVersao(d, 'i-lucide-pencil')
  editando.value = null
}

const acoes = (d: ArquivoDeReferencia) => [[
  d.tipo === 'texto'
    ? { label: k.value.editar, icon: 'i-lucide-pencil', onSelect: () => editar(d) }
    : { label: k.value.substituir, icon: 'i-lucide-refresh-cw', onSelect: () => escolherArquivo(d) },
  { label: k.value.baixar, icon: 'i-lucide-download' },
], [
  { label: k.value.remover, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => emit('remover', d.id) },
]]

const detalhe = (d: ArquivoDeReferencia) => `${d.tipo === 'texto' ? k.value.tipoTexto : k.value.paginas(d.paginas)} · ${k.value.versao(d.versao)}`
</script>

<template>
  <input ref="seletor" type="file" class="hidden" accept=".pdf,.docx,.xlsx,.txt,.md" @change="aoEscolher">
  <FiltrosNoCabecalho v-model="filtrosDaColuna" :t="t" :defs="defs">
  <EnTable
    v-model:selected="selecao"
    :columns="colunas"
    :rows="linhas"
    :locale="idioma"
    :column-sizing="larguras"
    :selectable="!compacta"
  >
    <template #cell-acoes="{ row }">
      <UDropdownMenu :items="acoes(doc(row))" :content="{ align: 'start' }">
        <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" :aria-label="`${k.colunas.acoes}: ${doc(row).nome}`" />
      </UDropdownMenu>
    </template>
    <template #cell-nome="{ row }">
      <span class="flex min-w-0 items-center gap-2 py-0.5">
        <UIcon :name="iconeDoDocumento(doc(row).tipo).icone" class="size-5 shrink-0" :class="iconeDoDocumento(doc(row).tipo).cor" />
        <span class="min-w-0">
          <span class="block truncate font-medium text-highlighted">{{ doc(row).nome }}</span>
          <span class="block text-xs text-muted">{{ detalhe(doc(row)) }}</span>
        </span>
      </span>
    </template>
    <template #cell-tamanho="{ row }">
      <span class="whitespace-nowrap tabular-nums text-muted">{{ k.tamanhoArquivo(doc(row).tamanho) }}</span>
    </template>
    <template #cell-leitura="{ row }">
      <UTooltip :text="k.fixadoAjuda" :content="{ side: 'top' }">
        <UBadge
          v-if="compacta"
          :label="doc(row).fixado ? k.leituraFixado : k.leituraAuto"
          :icon="doc(row).fixado ? 'i-lucide-pin' : undefined"
          :color="doc(row).fixado ? 'primary' : 'neutral'"
          variant="soft"
          size="sm"
        />
        <UButton
          v-else
          :label="doc(row).fixado ? k.fixado : k.fixar"
          :icon="doc(row).fixado ? 'i-lucide-pin' : 'i-lucide-pin-off'"
          :color="doc(row).fixado ? 'primary' : 'neutral'"
          :variant="doc(row).fixado ? 'soft' : 'outline'"
          size="xs"
          :aria-pressed="doc(row).fixado"
          :aria-label="`${doc(row).fixado ? k.desafixar : k.fixar}: ${doc(row).nome}`"
          @click="fixar(doc(row))"
        />
      </UTooltip>
    </template>
    <template #cell-enviado="{ row }">
      <span class="whitespace-nowrap text-muted">{{ formatarData(doc(row).enviadoEm, idioma) }}</span>
    </template>
    <template #cell-por="{ row }">
      <span class="flex min-w-0 items-center gap-1.5">
        <UAvatar :text="pessoaPorId(doc(row).enviadoPor).iniciais" size="2xs" />
        <span class="truncate text-muted">{{ pessoaPorId(doc(row).enviadoPor).nome }}</span>
      </span>
    </template>
  </EnTable>
  <BaseDaTabela v-if="!compacta" :t="t" :total="filtrados.length" :embutida="embutida" />
  </FiltrosNoCabecalho>

  <UModal v-model:open="editorAberto" :title="k.editarTitulo" :ui="{ content: 'max-w-2xl' }">
    <template #body>
      <div class="space-y-4">
        <UFormField :label="k.textoNome" required>
          <UInput v-model="nomeEditado" class="w-full" autofocus />
        </UFormField>
        <UFormField :label="k.textoConteudo" required>
          <UTextarea v-model="textoEditado" :rows="10" autoresize :maxrows="18" class="w-full" />
        </UFormField>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.editor.cancelar" color="neutral" variant="outline" @click="editando = null" />
        <UButton :label="t.editor.salvar" icon="i-lucide-save" :disabled="!nomeEditado.trim() || !textoEditado.trim()" @click="salvarTexto" />
      </div>
    </template>
  </UModal>
</template>
