<script setup lang="ts">
/**
 * PROPOSTA. A entrada da base, aberta na gaveta das listas: título, texto rico (UEditor, TipTap como no produto),
 * campos da base, coleção, dono, validade, anexos com o status da leitura pela IA, status e versões.
 *
 * Trabalha numa cópia: Salvar grava a versão nova; Publicar grava e muda o status. Entrada nova nasce rascunho.
 * Maquete: a leitura dos anexos pela IA (Na fila, Preparando, Pronto) anda sozinha em alguns segundos.
 */
import type { Anexo, Base, Entrada, Perfil } from './mocks'
import { HOJE, daqui, entradas, iaLe, membros, nivelDe, novoId, perfis, pode, validadeDe } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, base: Base, entrada: Entrada | null, colecaoInicial: number | null, perfil: Perfil }>()
const emit = defineEmits<{ fechar: [], salva: [id: number] }>()
const toast = useToast()

const nova = computed(() => !props.entrada)
const pessoa = computed(() => perfis[props.perfil].nome)

function rascunhoDe(e: Entrada | null): Entrada {
  if (e) return structuredClone(toRaw(e))
  const meses = props.base.validadePadrao
  return {
    id: novoId(), baseId: props.base.id, colecaoId: props.colecaoInicial, titulo: '', corpo: '', campos: {}, anexos: [],
    dono: pessoa.value, status: 'rascunho', validaAte: meses ? daqui(meses * 30) : null, versoes: [], origem: 'tela', atualizadaEm: new Date(),
  }
}
const r = ref<Entrada>(rascunhoDe(props.entrada))
watch(() => props.entrada?.id, () => { r.value = rascunhoDe(props.entrada); aba.value = 'conteudo'; erroTitulo.value = '' })

const edita = computed(() => pode(nivelDe(props.perfil, props.base, r.value.colecaoId), 'editar'))
const aba = ref<'conteudo' | 'versoes'>('conteudo')

/* ---------- Validade ---------- */

const semValidade = computed({
  get: () => !r.value.validaAte,
  set: (v: boolean) => { r.value.validaAte = v ? null : daqui((props.base.validadePadrao || 12) * 30) },
})
const dataTexto = computed({
  get: () => r.value.validaAte ? r.value.validaAte.toISOString().slice(0, 10) : '',
  set: (v: string) => { r.value.validaAte = v ? new Date(`${v}T12:00:00`) : null },
})
function somar(meses: number) {
  const de = r.value.validaAte && r.value.validaAte > HOJE ? r.value.validaAte : HOJE
  const d = new Date(de)
  d.setMonth(d.getMonth() + meses)
  r.value.validaAte = d
}
const estadoDaValidade = computed(() => validadeDe(r.value, props.base))

/* ---------- Leitura pela IA ---------- */

const leitura = computed(() => {
  const l = props.t.entrada.leitura
  if (!props.base.ia.ativa) return { texto: l.desligada, cor: 'text-muted', icone: 'i-lucide-bot-off' }
  if (r.value.status === 'rascunho') return { texto: l.rascunho, cor: 'text-muted', icone: 'i-lucide-bot-off' }
  if (r.value.status === 'arquivada') return { texto: l.arquivada, cor: 'text-muted', icone: 'i-lucide-bot-off' }
  if (!iaLe(r.value, props.base)) return { texto: l.vencida, cor: 'text-error', icone: 'i-lucide-bot-off' }
  return { texto: l.sim, cor: 'text-success', icone: 'i-lucide-bot' }
})

/* ---------- Anexos (maquete da leitura) ---------- */

const arquivos = ref<File[] | null>(null)
watch(arquivos, (lista) => {
  if (!lista?.length) return
  for (const f of lista) {
    const a: Anexo = { id: novoId(), nome: f.name, tamanhoKb: Math.max(1, Math.round(f.size / 1024)), status: 'fila' }
    r.value.anexos.push(a)
    prepararLeitura(a.id)
  }
  arquivos.value = null
})
function prepararLeitura(id: number) {
  const achar = () => r.value.anexos.find(a => a.id === id)
  setTimeout(() => {
    const a = achar()
    if (!a) return
    a.status = 'indexando'
    a.progresso = 10
    const passo = setInterval(() => {
      const b = achar()
      if (!b) return clearInterval(passo)
      b.progresso = Math.min(100, (b.progresso ?? 0) + 30)
      if (b.progresso >= 100) {
        clearInterval(passo)
        b.status = 'pronto'
        b.trechos = Math.max(1, Math.round(b.tamanhoKb / 40))
        b.motivo = undefined
      }
    }, 700)
  }, 900)
}
function tentarDeNovo(a: Anexo) {
  a.status = 'fila'
  a.motivo = undefined
  prepararLeitura(a.id)
}
const tamanho = (kb: number) => kb >= 1024 ? `${(kb / 1024).toLocaleString(props.t.locale, { maximumFractionDigits: 1 })} MB` : `${kb} KB`
const corDoAnexo = { fila: 'neutral', indexando: 'info', pronto: 'success', falhou: 'warning' } as const

/* ---------- Salvar e publicar ---------- */

const erroTitulo = ref('')
function gravar(status?: Entrada['status']) {
  if (!r.value.titulo.trim()) {
    erroTitulo.value = props.t.entrada.tituloObrigatorio
    aba.value = 'conteudo'
    return
  }
  erroTitulo.value = ''
  const e = r.value
  if (status) e.status = status
  e.atualizadaEm = new Date()
  e.versoes = [...e.versoes, { n: e.versoes.length + 1, em: new Date(), por: pessoa.value, resumo: status === 'publicada' ? 'Publicada' : nova.value ? 'Criada' : 'Editada', corpo: e.corpo }]
  const i = entradas.value.findIndex(x => x.id === e.id)
  if (i >= 0) entradas.value.splice(i, 1, structuredClone(toRaw(e)))
  else entradas.value.unshift(structuredClone(toRaw(e)))
  toast.add({ title: status === 'publicada' ? props.t.entrada.publicada : nova.value ? props.t.entrada.criada : props.t.entrada.salva, color: 'success', icon: status === 'publicada' ? 'i-lucide-send' : 'i-lucide-check' })
  emit('salva', e.id)
}

/* ---------- Versões ---------- */

const versaoAberta = ref<number | null>(null)
function restaurar(n: number) {
  const v = r.value.versoes.find(x => x.n === n)
  if (!v?.corpo) return
  r.value.corpo = v.corpo
  gravar()
  toast.add({ title: props.t.entrada.restaurada(n), color: 'success', icon: 'i-lucide-history' })
}
const versoesInvertidas = computed(() => [...r.value.versoes].reverse())

/* ---------- Mais ações ---------- */

const excluirAberto = ref(false)
const maisAcoes = computed(() => [[
  r.value.status === 'arquivada'
    ? { label: props.t.base.menu.restaurar, icon: 'i-lucide-archive-restore', onSelect: () => gravar('publicada') }
    : { label: props.t.base.menu.arquivar, icon: 'i-lucide-archive', onSelect: () => gravar('arquivada') },
], [{ label: props.t.base.menu.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => { excluirAberto.value = true } }]])
function excluir() {
  entradas.value = entradas.value.filter(e => e.id !== r.value.id)
  excluirAberto.value = false
  toast.add({ title: props.t.base.excluidaUma, color: 'success', icon: 'i-lucide-trash-2' })
  emit('fechar')
}

const ferramentas = [
  [{ kind: 'undo', icon: 'i-lucide-undo-2' }, { kind: 'redo', icon: 'i-lucide-redo-2' }],
  [
    { kind: 'heading', level: 2, icon: 'i-lucide-heading-2' },
    { kind: 'mark', mark: 'bold', icon: 'i-lucide-bold' },
    { kind: 'mark', mark: 'italic', icon: 'i-lucide-italic' },
    { kind: 'mark', mark: 'underline', icon: 'i-lucide-underline' },
  ],
  [{ kind: 'bulletList', icon: 'i-lucide-list' }, { kind: 'orderedList', icon: 'i-lucide-list-ordered' }, { kind: 'link', icon: 'i-lucide-link' }],
] as const

const colecoes = computed(() => [{ value: null, label: props.t.entrada.semColecao }, ...props.base.colecoes.map(c => ({ value: c.id, label: c.nome }))])
const mostrarOrigem = computed(() => !nova.value && r.value.origem)
const textoDaOrigem = computed(() => {
  const f = props.t.entrada.origem[r.value.origem]
  return f ? f(r.value.origemDetalhe ?? r.value.dono) : ''
})
</script>

<template>
  <div class="flex h-full min-h-0 flex-col bg-default">
    <!-- Cabeçalho -->
    <div class="flex shrink-0 items-start gap-2 border-b border-default px-5 py-3">
      <div class="min-w-0 flex-1">
        <UFormField :error="erroTitulo || undefined" :ui="{ error: 'text-xs' }">
          <UInput
            v-model="r.titulo"
            :placeholder="t.entrada.tituloPh"
            :disabled="!edita"
            variant="ghost"
            size="xl"
            class="w-full"
            :ui="{ base: 'px-0 text-lg font-semibold text-highlighted disabled:opacity-100' }"
            :aria-label="t.entrada.tituloPh"
          />
        </UFormField>
        <div class="mt-1 flex flex-wrap items-center gap-2 text-xs">
          <UBadge :label="t.status[r.status]" :color="r.status === 'publicada' ? 'success' : 'neutral'" :variant="r.status === 'rascunho' ? 'outline' : 'soft'" size="sm" />
          <UBadge v-if="r.status === 'rascunho' && r.origem === 'ia'" :label="t.base.seloIa" color="primary" variant="soft" size="sm" icon="i-lucide-sparkles" />
          <span class="flex items-center gap-1" :class="leitura.cor"><UIcon :name="leitura.icone" class="size-3.5" />{{ leitura.texto }}</span>
          <span v-if="mostrarOrigem" class="text-muted">· {{ textoDaOrigem }}</span>
        </div>
      </div>
      <div class="flex shrink-0 items-center gap-1.5">
        <template v-if="edita">
          <UButton v-if="r.status !== 'publicada'" :label="t.entrada.publicar" icon="i-lucide-send" size="sm" @click="gravar('publicada')" />
          <UButton :label="t.entrada.salvar" size="sm" :color="r.status === 'publicada' ? 'primary' : 'neutral'" :variant="r.status === 'publicada' ? 'solid' : 'outline'" @click="gravar()" />
          <UDropdownMenu v-if="!nova" :items="maisAcoes" :content="{ align: 'end' }">
            <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" :aria-label="t.entrada.mais" />
          </UDropdownMenu>
        </template>
        <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="t.entrada.fechar" @click="emit('fechar')" />
      </div>
    </div>

    <UAlert v-if="r.status === 'rascunho' && r.origem === 'ia'" color="primary" variant="subtle" icon="i-lucide-sparkles" :description="t.entrada.iaPropos(r.origemDetalhe ?? '')" class="mx-5 mt-3 w-auto" />
    <UAlert v-if="!edita" color="neutral" variant="subtle" icon="i-lucide-eye" :description="t.entrada.somenteLeitura" class="mx-5 mt-3 w-auto" />

    <UTabs
      v-model="aba"
      :items="[{ label: t.entrada.abas.conteudo, value: 'conteudo', icon: 'i-lucide-file-text' }, { label: t.entrada.abas.versoes, value: 'versoes', icon: 'i-lucide-history', badge: r.versoes.length || undefined }]"
      :content="false"
      variant="link"
      size="sm"
      class="shrink-0 px-5 pt-2"
    />

    <div class="min-h-0 flex-1 overflow-auto">
      <!-- Conteúdo -->
      <div v-if="aba === 'conteudo'" class="grid gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div class="flex min-w-0 flex-col gap-4">
          <ClientOnly>
            <div class="rounded-md border border-accented bg-default focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/15" :class="!edita && 'opacity-90'">
              <UEditor v-slot="{ editor }" v-model="r.corpo" content-type="html" :editable="edita" :placeholder="t.entrada.corpoPh" :ui="{ base: 'min-h-64 px-4 py-3 text-sm *:my-1.5 focus:outline-none' }">
                <div v-if="edita" class="flex items-center gap-1 border-b border-default px-1 py-0.5">
                  <UEditorToolbar :editor="editor" :items="ferramentas as any" size="xs" />
                </div>
              </UEditor>
            </div>
            <template #fallback><USkeleton class="h-72 w-full" /></template>
          </ClientOnly>

          <section class="flex flex-col gap-2">
            <div>
              <p class="text-sm font-medium text-highlighted">{{ t.entrada.anexos }}</p>
              <p class="text-xs text-muted">{{ t.entrada.anexosAjuda }}</p>
            </div>
            <ul v-if="r.anexos.length" class="flex flex-col divide-y divide-default rounded-md border border-default">
              <li v-for="a in r.anexos" :key="a.id" class="flex items-center gap-3 px-3 py-2">
                <UIcon :name="a.nome.endsWith('.pdf') ? 'i-lucide-file-text' : 'i-lucide-file'" class="size-5 shrink-0 text-muted" />
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm text-default">{{ a.nome }}</p>
                  <p class="flex flex-wrap items-center gap-x-2 text-xs text-muted">
                    <span>{{ tamanho(a.tamanhoKb) }}</span>
                    <span v-if="a.status === 'pronto' && a.trechos">· {{ t.entrada.trechos(a.trechos) }}</span>
                    <span v-if="a.motivo" class="text-warning">· {{ a.motivo }}</span>
                  </p>
                  <UProgress v-if="a.status === 'indexando'" :model-value="a.progresso ?? 0" size="2xs" class="mt-1 w-40" aria-hidden="true" />
                </div>
                <UBadge :label="t.entrada.statusAnexo[a.status]" :color="corDoAnexo[a.status]" variant="soft" size="sm" :icon="a.status === 'indexando' ? 'i-lucide-loader-circle' : undefined" :ui="{ leadingIcon: 'animate-spin' }" />
                <UButton v-if="a.status === 'falhou' && edita" :label="t.entrada.tentarDeNovo" icon="i-lucide-rotate-cw" size="xs" color="neutral" variant="outline" @click="tentarDeNovo(a)" />
                <UButton v-if="edita" icon="i-lucide-trash-2" size="xs" color="neutral" variant="ghost" :aria-label="t.entrada.removerAnexo(a.nome)" @click="r.anexos = r.anexos.filter(x => x.id !== a.id)" />
              </li>
            </ul>
            <UFileUpload
              v-if="edita"
              v-model="arquivos"
              multiple
              variant="area"
              :label="t.entrada.soltar"
              :interactive="false"
              accept=".pdf,.docx,.txt,.md"
              icon="i-lucide-upload"
              class="min-h-28 w-full"
              :preview="false"
            >
              <template #actions="{ open }">
                <UButton :label="t.entrada.escolher" icon="i-lucide-folder-open" size="xs" color="neutral" variant="outline" @click="open()" />
              </template>
            </UFileUpload>
          </section>
        </div>

        <aside class="flex flex-col gap-4">
          <UFormField :label="t.entrada.colecao">
            <USelect v-model="r.colecaoId" :items="colecoes" :disabled="!edita" class="w-full" />
          </UFormField>
          <UFormField v-for="c in base.campos" :key="c.id" :label="c.nome">
            <USelect v-if="c.tipo === 'lista'" v-model="r.campos[c.id]" :items="c.opcoes ?? []" :disabled="!edita" class="w-full" />
            <UInput v-else v-model="r.campos[c.id]" :type="c.tipo === 'numero' ? 'number' : c.tipo === 'data' ? 'date' : 'text'" :disabled="!edita" class="w-full" />
          </UFormField>
          <UFormField :label="t.entrada.dono">
            <USelect v-model="r.dono" :items="membros" :disabled="!edita" class="w-full" />
          </UFormField>
          <UFormField :label="t.entrada.validade" :help="t.entrada.validadeAjuda(base.avisoDias)">
            <div class="flex flex-col gap-2">
              <UInput v-model="dataTexto" type="date" :disabled="!edita || semValidade" class="w-full" :color="estadoDaValidade.estado === 'vencida' ? 'error' : undefined" :highlight="estadoDaValidade.estado === 'vencida'" />
              <div class="flex flex-wrap items-center gap-1.5">
                <UButton :label="t.entrada.mais6" size="xs" color="neutral" variant="outline" :disabled="!edita" @click="somar(6)" />
                <UButton :label="t.entrada.mais12" size="xs" color="neutral" variant="outline" :disabled="!edita" @click="somar(12)" />
              </div>
              <USwitch v-model="semValidade" :label="t.entrada.semValidade" size="sm" :disabled="!edita" />
            </div>
          </UFormField>
          <p v-if="!nova" class="text-xs text-muted">{{ t.entrada.atualizada(t.data(r.atualizadaEm)) }}</p>
        </aside>
      </div>

      <!-- Versões -->
      <div v-else class="p-5">
        <ol class="flex max-w-2xl flex-col gap-3">
          <li v-for="(v, i) in versoesInvertidas" :key="v.n" class="rounded-md border border-default p-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-sm font-medium text-highlighted">{{ t.entrada.versao(v.n) }}</span>
              <UBadge v-if="i === 0" :label="t.entrada.versaoAtual" color="primary" variant="soft" size="sm" />
              <span class="text-xs text-muted">{{ t.entrada.por(v.por, t.data(v.em)) }} · {{ v.resumo }}</span>
              <span class="ml-auto flex gap-1">
                <UButton :label="versaoAberta === v.n ? t.entrada.ocultarVersao : t.entrada.verVersao" size="xs" color="neutral" variant="ghost" :aria-expanded="versaoAberta === v.n" @click="versaoAberta = versaoAberta === v.n ? null : v.n" />
                <UButton v-if="i > 0 && edita && v.corpo" :label="t.entrada.restaurar" icon="i-lucide-history" size="xs" color="neutral" variant="outline" @click="restaurar(v.n)" />
              </span>
            </div>
            <div v-if="versaoAberta === v.n" class="mt-2 rounded bg-elevated/50 p-3 text-sm text-default">
              <div v-if="v.corpo" class="*:my-1" v-html="v.corpo" />
              <p v-else class="text-muted">{{ t.entrada.semConteudoAntigo }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>

    <UModal v-model:open="excluirAberto" :title="t.entrada.excluirTitulo" :description="t.base.lote.excluirTexto" :ui="{ content: 'sm:max-w-md' }">
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.bases.cancelar" color="neutral" variant="outline" @click="excluirAberto = false" />
          <UButton :label="t.base.lote.excluir" color="error" icon="i-lucide-trash-2" @click="excluir" />
        </div>
      </template>
    </UModal>
  </div>
</template>
