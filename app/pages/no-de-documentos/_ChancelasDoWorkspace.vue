<script setup lang="ts">
/**
 * PROPOSTA (rodada 9): Configurações › Chancelas, o cadastro de chancelas do workspace.
 *
 * Hoje o workspace não guarda chancela nenhuma (código da develop lido em 2026-12-07): a "chancela única" é um upload
 * dentro de cada tarefa ou nó, e o membro tem 1 só, em Gestão de Membros (`custom_seal`). Aqui o workspace guarda
 * quantas chancelas precisar, com nome e imagem. Os nós guardam o `id`; trocar a imagem muda todos os fluxos que usam a
 * chancela, e a chancela por variável procura pelo nome.
 *
 * A tabela é a `EnTable` do SDK, com Ações na 1ª coluna e o menu ⋮ vertical. Quem administra o workspace edita.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { ChancelaDoWorkspace } from './mocks'
import { AGORA, chancelasDoWorkspace, data } from './mocks'
import type { Textos } from './textos'
import Chancela from './_Chancela.vue'

const props = defineProps<{ t: Textos }>()

const toast = useToast()
const idioma = useIdioma()
const c = computed(() => props.t.r9.cadastro)
const j = computed(() => props.t.r9.cadastro.janela)

const busca = ref('')
const lista = computed(() => {
  const b = busca.value.trim().toLowerCase()
  return chancelasDoWorkspace.value.filter(x => !b || x.nome.toLowerCase().includes(b) || x.descricao.toLowerCase().includes(b))
})

const colunas = computed<EnTableColumn[]>(() => [
  { key: 'acoes', label: c.value.colunas.acoes },
  { key: 'chancela', label: c.value.colunas.chancela },
  { key: 'descricao', label: c.value.colunas.descricao },
  { key: 'fluxos', label: c.value.colunas.fluxos },
  { key: 'atualizada', label: c.value.colunas.atualizada },
])
const linhas = computed(() => lista.value.map(x => ({ ...x, chancela: x.nome, atualizada: x.atualizadaEm })))

function menuDe(x: ChancelaDoWorkspace) {
  return [[
    { label: c.value.editar, icon: 'i-lucide-pencil', onSelect: () => abrir(x) },
    { label: c.value.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => { paraExcluir.value = x } },
  ]]
}

/* ---------- criar e editar ---------- */

const janela = ref(false)
const editando = ref<ChancelaDoWorkspace | null>(null)
const form = ref({ nome: '', descricao: '', arquivo: '', url: null as string | null })
const tentou = ref(false)
const salvando = ref(false)
const arquivo = ref<File | null>(null)

function abrir(x: ChancelaDoWorkspace | null) {
  editando.value = x
  form.value = x ? { nome: x.nome, descricao: x.descricao, arquivo: x.arquivo, url: x.url } : { nome: '', descricao: '', arquivo: '', url: null }
  tentou.value = false
  janela.value = true
}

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
  const repetido = chancelasDoWorkspace.value.some(x => x.id !== editando.value?.id && x.nome.toLowerCase() === n.toLowerCase())
  return repetido ? j.value.erroNomeRepetido : undefined
})
const erroImagem = computed(() => tentou.value && !form.value.arquivo ? j.value.erroImagem : undefined)
const trocouImagem = computed(() => !!editando.value && form.value.arquivo !== editando.value.arquivo)
const trocouNome = computed(() => !!editando.value && form.value.nome.trim() !== editando.value.nome)

function salvar() {
  tentou.value = true
  if (erroNome.value || erroImagem.value) return
  salvando.value = true
  setTimeout(() => {
    const hoje = AGORA.toISOString().slice(0, 10)
    const dados = { nome: form.value.nome.trim(), descricao: form.value.descricao.trim(), arquivo: form.value.arquivo, url: form.value.url, atualizadaEm: hoje }
    if (editando.value) Object.assign(editando.value, dados)
    else chancelasDoWorkspace.value.push({ id: Math.max(0, ...chancelasDoWorkspace.value.map(x => x.id)) + 1, fluxos: 0, ...dados })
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
    chancelasDoWorkspace.value = chancelasDoWorkspace.value.filter(y => y.id !== x.id)
    excluindo.value = false
    paraExcluir.value = null
    toast.add({ title: c.value.toastExcluida, icon: 'i-lucide-circle-check', color: 'success' })
  }, 450)
}
</script>

<template>
  <div class="flex h-full min-h-0 flex-col">
    <!-- Cabeçalho da página de configurações -->
    <div class="flex flex-wrap items-start gap-4 border-b border-default px-6 py-5">
      <div class="min-w-0 flex-1">
        <h1 class="flex items-center gap-2 text-lg font-semibold text-highlighted">
          <UIcon name="i-lucide-stamp" class="size-5 text-primary" />{{ c.titulo }}
        </h1>
        <p class="mt-1 max-w-2xl text-sm text-muted">{{ c.descricao }}</p>
      </div>
      <UButton :label="c.nova" icon="i-lucide-plus" class="transition-transform hover:-translate-y-0.5" @click="abrir(null)" />
    </div>

    <div class="flex items-center gap-3 border-b border-default px-6 py-2.5">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="c.pesquisar" variant="none" size="sm" class="w-64" />
    </div>

    <div class="min-h-0 flex-1 overflow-auto px-6 py-4">
      <EnTable :columns="colunas" :rows="linhas" :locale="idioma">
        <template #cell-acoes="{ row }">
          <UDropdownMenu :items="menuDe(row as unknown as ChancelaDoWorkspace)" :content="{ align: 'start' }">
            <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" :aria-label="c.acoesDe((row as unknown as ChancelaDoWorkspace).nome)" />
          </UDropdownMenu>
        </template>
        <template #cell-chancela="{ row }">
          <span class="flex items-center gap-3">
            <span class="size-9 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="String(row.nome)" :rotulo="`${row.nome} · ${t.r9.chancela.chancela}`" :url="(row.url as string | null)" /></span>
            <span class="min-w-0">
              <span class="block truncate font-medium text-highlighted">{{ row.nome }}</span>
              <span class="block truncate text-xs text-muted">{{ row.arquivo }}</span>
            </span>
          </span>
        </template>
        <template #cell-descricao="{ row }">
          <span class="text-sm text-toned">{{ row.descricao || '' }}</span>
        </template>
        <template #cell-fluxos="{ row }">
          <UBadge :color="Number(row.fluxos) ? 'primary' : 'neutral'" variant="subtle" size="sm" icon="i-lucide-network">{{ c.fluxos(Number(row.fluxos)) }}</UBadge>
        </template>
        <template #cell-atualizada="{ row }">
          <span class="text-sm text-toned">{{ data(String(row.atualizadaEm), t.locale) }}</span>
        </template>
      </EnTable>
      <p class="mt-3 text-xs text-muted">{{ c.mostrando(lista.length) }}</p>
    </div>

    <!-- Nova chancela e Editar chancela -->
    <UModal v-model:open="janela" :title="editando ? j.editar : j.nova" :ui="{ content: 'max-w-lg' }">
      <template #body>
        <div class="space-y-4">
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
          <UAlert v-if="trocouImagem && editando && editando.fluxos > 0" color="info" variant="subtle" icon="i-lucide-info" :description="j.avisoTroca(editando.fluxos)" />
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="j.cancelar" color="neutral" variant="outline" @click="janela = false" />
          <UButton :label="j.salvar" icon="i-lucide-check" :loading="salvando" @click="salvar" />
        </div>
      </template>
    </UModal>

    <!-- Excluir: bloqueado enquanto algum fluxo usa a chancela -->
    <UModal v-model:open="confirmarAberto" :title="paraExcluir ? c.excluirTitulo(paraExcluir.nome) : ''" :ui="{ content: 'max-w-md' }">
      <template #body>
        <UAlert v-if="paraExcluir && paraExcluir.fluxos > 0" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :description="c.naoExclui(paraExcluir.fluxos)" />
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
