<script setup lang="ts">
/**
 * PROPOSTA (rodada 13): a lista de arquivos do Juntar documentos e da Aprovação. Cada linha é a variável de arquivo de
 * um nó anterior ou, na Aprovação (`comEnvio`), um arquivo enviado no próprio nó. A ordem muda arrastando ou pelas setas.
 */
import type { ArquivoDaLista } from './nos'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, comEnvio?: boolean, numerada?: boolean, invalido?: boolean }>()
const arquivos = defineModel<ArquivoDaLista[]>({ required: true })

const { grupos, achar, arrastando } = useVariaveis()
const l = computed(() => props.t.r13.lista)
const tv = computed(() => props.t.r13.variavel)

const opcoes = computed(() => grupos.value
  .map(g => ({ g, lista: g.variaveis.filter(v => v.tipo === 'File') }))
  .filter(x => x.lista.length)
  .map(x => [{ type: 'label' as const, label: x.g.nome }, ...x.lista.map(v => ({ value: v.chave, label: v.nome, icon: v.icone, description: v.exemplo || undefined, no: x.g.nome }))]))

const linhas = computed(() => arquivos.value.map((a) => {
  if (a.upload) return { id: a.id, icone: 'i-lucide-file', nome: a.upload, detalhe: l.value.enviado, exemplo: '', varios: false, existe: true }
  const x = achar(a.variable)
  if (!x) return { id: a.id, icone: 'i-lucide-triangle-alert', nome: a.variable, detalhe: tv.value.naoExiste, exemplo: '', varios: false, existe: false }
  return { id: a.id, icone: x.variavel.icone, nome: x.variavel.nome, detalhe: x.grupo.nome, exemplo: x.variavel.exemplo, varios: !!x.variavel.varios, existe: true }
}))

const novoId = () => Math.max(0, ...arquivos.value.map(a => a.id)) + 1
function juntar(chave: string) {
  if (chave) arquivos.value = [...arquivos.value, { id: novoId(), variable: chave, upload: '' }]
}
const envio = ref<HTMLInputElement | null>(null)
function enviar(e: Event) {
  const campo = e.target as HTMLInputElement
  for (const f of Array.from(campo.files ?? [])) arquivos.value = [...arquivos.value, { id: novoId(), variable: '', upload: f.name }]
  campo.value = ''
}
function mover(de: number, para: number) {
  if (para < 0 || para >= arquivos.value.length || de === para) return
  const lista = [...arquivos.value]
  lista.splice(para, 0, ...lista.splice(de, 1))
  arquivos.value = lista
}

const levando = ref<number | null>(null)
const cabe = computed(() => arrastando.value?.tipo === 'File')
const recusa = ref('')
let espera: ReturnType<typeof setTimeout> | undefined
function soltar() {
  const v = arrastando.value
  arrastando.value = null
  if (!v) return
  if (v.tipo === 'File') return juntar(v.chave)
  recusa.value = tv.value.recusaArquivo
  clearTimeout(espera)
  espera = setTimeout(() => { recusa.value = '' }, 3500)
}
function passarPor(i: number) {
  if (levando.value == null || levando.value === i) return
  mover(levando.value, i)
  levando.value = i
}
</script>

<template>
  <div
    class="space-y-2 rounded-lg border p-2 transition-colors duration-150"
    :class="[invalido ? 'border-error' : cabe ? 'border-primary/60 bg-primary/5' : 'border-default']"
    @dragover.prevent
    @drop.prevent.stop="soltar"
  >
    <TransitionGroup v-if="linhas.length" tag="ul" class="space-y-1.5" move-class="transition-transform duration-200 ease-out" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1">
      <li
        v-for="(a, i) in linhas"
        :key="a.id"
        class="flex items-center gap-2.5 rounded-md border border-default bg-default px-2 py-2"
        :class="levando === i && 'opacity-50'"
        draggable="true"
        :data-arquivo="i"
        @dragstart="levando = i"
        @dragenter="passarPor(i)"
        @dragend="levando = null"
      >
        <UIcon name="i-lucide-grip-vertical" class="size-4 shrink-0 cursor-grab text-dimmed" :title="l.arrastar" />
        <span v-if="numerada" class="w-4 shrink-0 text-center text-xs font-medium tabular-nums text-muted">{{ i + 1 }}</span>
        <UIcon :name="a.icone" class="size-4 shrink-0" :class="a.existe ? 'text-primary' : 'text-warning'" />
        <span class="min-w-0 flex-1">
          <span class="flex min-w-0 items-baseline gap-1.5 text-sm">
            <span class="truncate font-medium text-highlighted">{{ a.nome }}</span>
            <span class="shrink truncate text-xs text-muted">{{ a.detalhe }}</span>
          </span>
          <span v-if="a.varios || a.exemplo" class="block truncate text-xs text-muted">{{ a.varios ? l.varios : a.exemplo }}</span>
        </span>
        <span class="flex shrink-0">
          <template v-if="linhas.length > 1">
            <UButton icon="i-lucide-arrow-up" size="xs" color="neutral" variant="ghost" :disabled="i === 0" :aria-label="`${l.subir}: ${a.nome}`" @click="mover(i, i - 1)" />
            <UButton icon="i-lucide-arrow-down" size="xs" color="neutral" variant="ghost" :disabled="i === linhas.length - 1" :aria-label="`${l.descer}: ${a.nome}`" @click="mover(i, i + 1)" />
          </template>
          <UButton icon="i-lucide-x" size="xs" color="neutral" variant="ghost" :aria-label="`${l.remover}: ${a.nome}`" @click="arquivos = arquivos.filter((_, j) => j !== i)" />
        </span>
      </li>
    </TransitionGroup>
    <p v-else class="px-2 py-3 text-center text-sm" :class="cabe ? 'font-medium text-primary' : 'text-muted'">{{ cabe ? tv.solte : l.vazia }}</p>

    <div class="flex flex-wrap gap-2">
      <USelectMenu
        :model-value="(undefined as any)"
        :items="opcoes as any"
        value-key="value"
        :filter-fields="['label', 'description', 'no']"
        :search-input="{ placeholder: tv.buscar }"
        :aria-label="l.adicionar"
        icon="i-lucide-plus"
        size="sm"
        :ui="{ content: 'w-80 max-h-80' }"
        @update:model-value="(v: any) => juntar(v)"
      >
        <span class="text-default">{{ l.adicionar }}</span>
        <template #empty>{{ tv.nenhuma }}</template>
      </USelectMenu>
      <template v-if="comEnvio">
        <UButton :label="l.enviar" icon="i-lucide-upload" size="sm" color="neutral" variant="outline" @click="envio?.click()" />
        <input ref="envio" type="file" multiple class="hidden" @change="enviar">
      </template>
    </div>
    <p v-if="recusa" class="text-xs text-error" role="alert">{{ recusa }}</p>
  </div>
</template>
