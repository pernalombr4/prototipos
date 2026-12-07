<script setup lang="ts">
/**
 * PROPOSTA (rodadas 9 e 10): Configurações › Chancelas, o cadastro de todas as chancelas do workspace.
 *
 * Hoje o workspace não guarda chancela nenhuma (código da develop lido em 2026-12-07): a "chancela única" é um upload
 * dentro de cada tarefa ou nó, e o membro tem 1 só, em Gestão de Membros (`custom_seal`). O back já anota que a
 * chancela do membro deve sair do membro para uma tabela própria (`members.ts:27`).
 *
 * Rodada 10: o cadastro segue essa nota. Ele lista as chancelas do workspace e as dos membros, com a coluna "Pertence
 * a". O nó escolhe só entre as do workspace; a do membro entra quando o nó usa a Chancela do usuário. O botão
 * Chancela do modal do membro continua e grava nesta mesma lista. As chancelas dos membros só aparecem com a opção de
 * chancela por membro ligada (`enable_stamp_custom`); o item do menu aparece sempre.
 *
 * A tabela é a `EnTable` do SDK, com Ações na 1ª coluna e o menu ⋮ vertical. Quem administra o workspace edita.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { ChancelaDoWorkspace } from './mocks'
import { AGORA, chancelaPorMembro, chancelas, data, pessoas } from './mocks'
import type { Textos } from './textos'
import Chancela from './_Chancela.vue'

const props = defineProps<{ t: Textos }>()

const toast = useToast()
const idioma = useIdioma()
const c = computed(() => props.t.r9.cadastro)
const j = computed(() => props.t.r9.cadastro.janela)

type Filtro = 'todas' | 'workspace' | 'membros'
const filtro = ref<Filtro>('todas')
const busca = ref('')

const nomeDoMembro = (id: number | null) => pessoas.find(p => p.id === id)?.nome ?? ''
const iniciaisDoMembro = (id: number | null) => pessoas.find(p => p.id === id)?.iniciais ?? ''

/** Com a opção desligada, as chancelas dos membros não aparecem. */
const visiveis = computed(() => chancelas.value.filter(x => chancelaPorMembro.value || x.membro === null))
const doFiltro = (x: ChancelaDoWorkspace, f: Filtro) => f === 'todas' || (f === 'workspace') === (x.membro === null)
const filtros = computed(() => (['todas', 'workspace', 'membros'] as const).map(f => ({
  value: f,
  label: `${c.value.filtros[f]} (${visiveis.value.filter(x => doFiltro(x, f)).length})`,
})))
watch(chancelaPorMembro, (v) => { if (!v) filtro.value = 'todas' })

const lista = computed(() => {
  const b = busca.value.trim().toLowerCase()
  return visiveis.value
    .filter(x => doFiltro(x, filtro.value))
    .filter(x => !b || [x.nome, x.descricao, nomeDoMembro(x.membro)].some(v => v.toLowerCase().includes(b)))
})

const colunas = computed<EnTableColumn[]>(() => [
  { key: 'acoes', label: c.value.colunas.acoes },
  { key: 'chancela', label: c.value.colunas.chancela },
  ...(chancelaPorMembro.value ? [{ key: 'dono', label: c.value.colunas.dono }] : []),
  { key: 'descricao', label: c.value.colunas.descricao },
  { key: 'fluxos', label: c.value.colunas.fluxos },
  { key: 'atualizada', label: c.value.colunas.atualizada },
])
const linhas = computed(() => lista.value.map(x => ({ ...x, chancela: x.nome, dono: x.membro, atualizada: x.atualizadaEm })))

function menuDe(x: ChancelaDoWorkspace) {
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
  <div class="flex h-full min-h-0 flex-col">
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

    <div class="flex flex-wrap items-center gap-3 border-b border-default px-6 py-2.5">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="c.pesquisar" variant="none" size="sm" class="w-64" />
      <UTabs
        v-if="chancelaPorMembro"
        v-model="filtro"
        :items="filtros"
        :content="false"
        variant="pill"
        size="xs"
        color="neutral"
        class="ml-auto w-auto"
      />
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
        <template #cell-dono="{ row }">
          <span v-if="row.membro === null" class="flex items-center gap-2 text-sm text-toned">
            <UIcon name="i-lucide-building-2" class="size-4 text-muted" />{{ c.doWorkspace }}
          </span>
          <span v-else class="flex items-center gap-2 text-sm text-default">
            <UAvatar :text="iniciaisDoMembro(Number(row.membro))" size="2xs" />{{ nomeDoMembro(Number(row.membro)) }}
          </span>
        </template>
        <template #cell-descricao="{ row }">
          <span class="text-sm text-toned">{{ row.descricao || '' }}</span>
        </template>
        <template #cell-fluxos="{ row }">
          <UBadge v-if="row.membro !== null" color="neutral" variant="subtle" size="sm" icon="i-lucide-user-round">{{ c.doUsuario }}</UBadge>
          <UBadge v-else :color="Number(row.fluxos) ? 'primary' : 'neutral'" variant="subtle" size="sm" icon="i-lucide-network">{{ c.fluxos(Number(row.fluxos)) }}</UBadge>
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
