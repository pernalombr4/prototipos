<script setup lang="ts">
/**
 * PROPOSTA: a lista de documentos de conhecimento, a mesma no workspace e no
 * agente. Cada linha diz como o agente lê o documento: "Fixado" (sempre
 * inteiro) ou "Automática" (inteiro enquanto couber, por trechos acima disso).
 *
 * `compacta` esconde data, autor e ações: é o resumo do conhecimento do
 * workspace dentro do cadastro do agente, onde ele só se lê.
 */
import type { Textos } from './textos'
import { pessoaPorId, EU, type ArquivoDeReferencia } from './mocks'
import { formatarData, iconeDoDocumento } from './estado'

const props = defineProps<{ t: Textos, docs: ArquivoDeReferencia[], compacta?: boolean }>()
const emit = defineEmits<{ remover: [id: string] }>()
const toast = useToast()
const idioma = useIdioma()
const k = computed(() => props.t.conhecimento)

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
  <div class="overflow-x-auto rounded-lg border border-default">
    <table class="w-full text-sm">
      <thead class="bg-elevated/50 text-left text-xs text-muted">
        <tr>
          <th class="px-3 py-2 font-medium">{{ k.colunas.nome }}</th>
          <th class="px-3 py-2 font-medium">{{ k.colunas.tamanho }}</th>
          <th class="px-3 py-2 font-medium">{{ k.colunas.leitura }}</th>
          <template v-if="!compacta">
            <th class="px-3 py-2 font-medium">{{ k.colunas.enviado }}</th>
            <th class="px-3 py-2 font-medium">{{ k.colunas.por }}</th>
            <th class="w-12 px-3 py-2"><span class="sr-only">{{ k.colunas.acoes }}</span></th>
          </template>
        </tr>
      </thead>
      <TransitionGroup tag="tbody" class="divide-y divide-default" enter-active-class="transition duration-300" enter-from-class="opacity-0 bg-primary/10" leave-active-class="transition duration-200" leave-to-class="opacity-0">
        <tr v-for="d in docs" :key="d.id">
          <td class="px-3 py-2.5">
            <div class="flex items-center gap-2">
              <UIcon :name="iconeDoDocumento(d.tipo).icone" class="size-5 shrink-0" :class="iconeDoDocumento(d.tipo).cor" />
              <div class="min-w-0">
                <p class="truncate font-medium text-highlighted">{{ d.nome }}</p>
                <p class="text-xs text-muted">{{ detalhe(d) }}</p>
              </div>
            </div>
          </td>
          <td class="whitespace-nowrap px-3 py-2.5 tabular-nums text-muted">{{ k.tamanhoArquivo(d.tamanho) }}</td>
          <td class="whitespace-nowrap px-3 py-2.5">
            <UBadge v-if="compacta" :label="d.fixado ? k.leituraFixado : k.leituraAuto" :icon="d.fixado ? 'i-lucide-pin' : undefined" :color="d.fixado ? 'primary' : 'neutral'" variant="soft" size="sm" />
            <UButton
              v-else
              :label="d.fixado ? k.fixado : k.fixar"
              :icon="d.fixado ? 'i-lucide-pin' : 'i-lucide-pin-off'"
              :color="d.fixado ? 'primary' : 'neutral'"
              :variant="d.fixado ? 'soft' : 'outline'"
              size="xs"
              :aria-pressed="d.fixado"
              :aria-label="`${d.fixado ? k.desafixar : k.fixar}: ${d.nome}`"
              @click="fixar(d)"
            />
          </td>
          <template v-if="!compacta">
            <td class="whitespace-nowrap px-3 py-2.5 text-muted">{{ formatarData(d.enviadoEm, idioma) }}</td>
            <td class="px-3 py-2.5">
              <span class="flex items-center gap-1.5">
                <UAvatar :text="pessoaPorId(d.enviadoPor).iniciais" size="2xs" />
                <span class="truncate text-muted">{{ pessoaPorId(d.enviadoPor).nome }}</span>
              </span>
            </td>
            <td class="px-3 py-2.5 text-right">
              <UDropdownMenu :items="acoes(d)" :content="{ align: 'end' }">
                <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" :aria-label="k.colunas.acoes" />
              </UDropdownMenu>
            </td>
          </template>
        </tr>
      </TransitionGroup>
    </table>
  </div>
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
