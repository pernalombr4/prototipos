<script setup lang="ts">
/**
 * A entrada da base, no formato da tela do item do produto (en-space develop, 2026-12-11): 2 colunas, a visão rápida
 * à esquerda (recolhida por padrão) e as pastas à direita, com o formulário e o rodapé Salvar. O mesmo componente
 * abre na gaveta (clique na linha) e na página inteira (Editar, no menu da linha).
 * PROPOSTA: os campos da entrada (título, conteúdo, coleção, campos da base, dono, validade e anexos) e a pasta Versões.
 */
import type { Anexo, Base, Entrada, Perfil } from './mocks'
import { daqui, entradas, membros, nivelDe, novoId, perfis, pode, validadeDe } from './mocks'
import type { Textos } from './textos'

const props = withDefaults(defineProps<{ t: Textos, base: Base, entrada: Entrada | null, colecaoInicial: number | null, perfil: Perfil, modo?: 'gaveta' | 'pagina' }>(), { modo: 'gaveta' })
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
const original = ref(JSON.stringify(r.value))
watch(() => props.entrada?.id, () => {
  r.value = rascunhoDe(props.entrada)
  original.value = JSON.stringify(r.value)
  pasta.value = 'visao'
  erroTitulo.value = ''
  corpoTocado.value = false
})
const alterada = computed(() => JSON.stringify(r.value) !== original.value)
const corpoTocado = ref(false)
function corpoNormalizado(html: unknown) {
  if (corpoTocado.value) return
  const antes = JSON.parse(original.value)
  antes.corpo = html
  original.value = JSON.stringify({ ...antes })
}

const edita = computed(() => pode(nivelDe(props.perfil, props.base, r.value.colecaoId), 'editar'))
const pasta = ref<'visao' | 'versoes'>('visao')
const recolhida = ref(true)

/* ---------- Validade ---------- */

const temValidade = computed({
  get: () => !!r.value.validaAte,
  set: (v: boolean) => { r.value.validaAte = v ? daqui((props.base.validadePadrao || 12) * 30) : null },
})
const dataTexto = computed({
  get: () => r.value.validaAte ? r.value.validaAte.toISOString().slice(0, 10) : '',
  set: (v: string) => { r.value.validaAte = v ? new Date(`${v}T12:00:00`) : null },
})
const estadoDaValidade = computed(() => validadeDe(r.value, props.base))

/* ---------- Anexos, como o campo de arquivo do produto ---------- */

const arquivos = ref<File[] | null>(null)
watch(arquivos, (lista) => {
  if (!lista?.length) return
  for (const f of lista) {
    const a: Anexo = { id: novoId(), nome: f.name, tamanhoKb: Math.max(1, Math.round(f.size / 1024)), status: 'pronto' }
    r.value.anexos.push(a)
  }
  arquivos.value = null
})
const tamanho = (kb: number) => kb >= 1024 ? `${(kb / 1024).toLocaleString(props.t.locale, { maximumFractionDigits: 1 })} MB` : `${kb} KB`
const iconeDoArquivo = (nome: string) => nome.toLowerCase().endsWith('.pdf') ? 'i-lucide-file-text' : 'i-lucide-file'
const previa = ref<Anexo | null>(null)
function baixar(a: Anexo) {
  toast.add({ title: a.nome, description: props.t.entrada.baixarArquivo, color: 'neutral', icon: 'i-lucide-download' })
}

/* ---------- Salvar ---------- */

const erroTitulo = ref('')
function gravar(status?: Entrada['status']) {
  if (!r.value.titulo.trim()) {
    erroTitulo.value = props.t.entrada.tituloObrigatorio
    pasta.value = 'visao'
    return
  }
  erroTitulo.value = ''
  const e = r.value
  if (status) e.status = status
  e.atualizadaEm = new Date()
  e.versoes = [...e.versoes, { n: e.versoes.length + 1, em: new Date(), por: pessoa.value, resumo: status === 'publicada' ? 'Publicada' : nova.value ? 'Criada' : 'Editada', corpo: e.corpo }]
  const i = entradas.value.findIndex(x => x.id === e.id)
  if (i >= 0) entradas.value.splice(i, 1, copia(e))
  else entradas.value.unshift(copia(e))
  original.value = JSON.stringify(e)
  toast.add({ title: status === 'publicada' ? props.t.entrada.publicada : nova.value ? props.t.entrada.criada : props.t.entrada.salva, color: 'success', icon: status === 'publicada' ? 'i-lucide-send' : 'i-lucide-check' })
  emit('salva', e.id)
  if (props.modo === 'gaveta') emit('fechar')
}
function sairSemSalvar() {
  r.value = rascunhoDe(props.entrada)
  original.value = JSON.stringify(r.value)
  emit('fechar')
}

function copia<T>(v: T): T {
  const cru = (x: unknown): unknown => {
    const r = toRaw(x)
    if (Array.isArray(r)) return r.map(cru)
    if (r && typeof r === 'object' && !(r instanceof Date) && !(r instanceof File)) return Object.fromEntries(Object.entries(r).map(([k, y]) => [k, cru(y)]))
    return r
  }
  return structuredClone(cru(v)) as T
}

/* ---------- Versões ---------- */

const versaoAberta = ref<number | null>(null)
function restaurar(n: number) {
  const v = r.value.versoes.find(x => x.n === n)
  if (!v) return
  const e = r.value
  if (v.corpo) e.corpo = v.corpo
  e.atualizadaEm = new Date()
  e.versoes = [...e.versoes, { n: e.versoes.length + 1, em: new Date(), por: pessoa.value, resumo: props.t.entrada.restauradaDe(n), corpo: e.corpo }]
  const i = entradas.value.findIndex(x => x.id === e.id)
  if (i >= 0) entradas.value.splice(i, 1, copia(e))
  original.value = JSON.stringify(e)
  toast.add({ title: props.t.entrada.restaurada(n), color: 'success', icon: 'i-lucide-history' })
}
const versoesInvertidas = computed(() => [...r.value.versoes].reverse())
const itensDaLinhaDoTempo = computed(() => versoesInvertidas.value.map((v, i) => ({
  value: i,
  v,
  date: props.t.entrada.por(v.por, props.t.data(v.em)),
  icon: i === 0 ? 'i-lucide-file-check' : 'i-lucide-file-clock',
})))

/* ---------- Visão rápida ---------- */

const nomeDaColecao = computed(() => props.base.colecoes.find(c => c.id === r.value.colecaoId)?.nome ?? props.t.entrada.semColecao)
const textoDaValidade = computed(() => r.value.validaAte ? props.t.data(r.value.validaAte) : props.t.entrada.semValidade)
const secoes = computed(() => [
  {
    id: 'info', rotulo: props.t.entrada.informacoes, icone: 'i-lucide-info',
    linhas: [
      { icone: 'i-lucide-folder', rotulo: props.t.entrada.colecao, valor: nomeDaColecao.value },
      { icone: 'i-lucide-user', rotulo: props.t.entrada.dono, valor: r.value.dono },
      { icone: 'i-lucide-calendar-clock', rotulo: props.t.entrada.validade, valor: textoDaValidade.value, cor: estadoDaValidade.value.estado === 'vencida' ? 'text-error' : estadoDaValidade.value.estado === 'vence' ? 'text-warning' : '' },
      { icone: 'i-lucide-clock', rotulo: props.t.entrada.atualizada('').trim(), valor: props.t.data(r.value.atualizadaEm) },
    ],
  },
  {
    id: 'campos', rotulo: props.t.entrada.camposDaBase, icone: 'i-lucide-list-tree',
    linhas: props.base.campos.map(c => ({ icone: 'i-lucide-tag', rotulo: c.nome, valor: String(r.value.campos[c.id] ?? '-'), cor: '' })),
  },
])
const menuDaVisao = computed(() => [[{ label: props.t.entrada.imprimir, icon: 'i-lucide-printer', onSelect: () => toast.add({ title: props.t.entrada.imprimir, color: 'neutral', icon: 'i-lucide-printer' }) }]])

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
const pastas = computed(() => [
  { value: 'visao' as const, label: props.t.entrada.visaoGeral, icon: 'i-lucide-layout-dashboard' },
  { value: 'versoes' as const, label: props.t.entrada.abas.versoes, icon: 'i-lucide-history' },
])
</script>

<template>
  <div class="flex h-full min-h-0 bg-default">
    <!-- Visão rápida -->
    <aside class="relative flex shrink-0 flex-col border-r border-default bg-muted transition-[width] duration-200" :class="recolhida ? 'w-14' : 'w-70'">
      <div v-if="!recolhida" class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
        <div class="flex items-start gap-3">
          <div class="relative shrink-0">
            <span class="absolute inset-0 rounded-full bg-primary/20 blur-md" />
            <UAvatar icon="i-lucide-book-open-text" size="md" class="relative ring-2 ring-primary/40" />
          </div>
          <div class="min-w-0 flex-1">
            <h3 class="line-clamp-2 text-sm font-semibold text-highlighted">{{ r.titulo || t.entrada.nova }}</h3>
            <p class="font-mono text-xs text-toned">#{{ r.id }}</p>
            <UBadge :label="t.status[r.status]" :color="r.status === 'publicada' ? 'success' : 'neutral'" variant="subtle" size="sm" class="mt-1.5" />
          </div>
          <UDropdownMenu :items="menuDaVisao" :content="{ align: 'end' }">
            <UButton icon="i-lucide-more-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.entrada.mais" />
          </UDropdownMenu>
        </div>
        <span class="flex w-fit items-center gap-1.5 rounded-full border border-default bg-elevated/60 px-2.5 py-1 text-xs text-toned">
          <UIcon name="i-lucide-library-big" class="size-3.5" />{{ base.nome }}
        </span>
        <section v-for="s in secoes" :key="s.id" class="flex flex-col gap-2">
          <p class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted"><span class="size-1 rounded-full bg-primary/60" />{{ s.rotulo }}</p>
          <div class="flex flex-col divide-y divide-default/30 rounded-lg border border-default/30 bg-elevated/20">
            <div v-for="l in s.linhas" :key="l.rotulo" class="flex items-start gap-2.5 px-3 py-2">
              <UIcon :name="l.icone" class="mt-0.5 size-3.5 shrink-0 text-muted" />
              <div class="min-w-0">
                <p class="text-[10px] uppercase text-muted">{{ l.rotulo }}</p>
                <p class="truncate text-sm font-medium" :class="l.cor || 'text-default'">{{ l.valor }}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div v-else class="flex flex-col items-center gap-3 py-4">
        <UAvatar icon="i-lucide-book-open-text" size="sm" class="ring-2 ring-primary/40" />
        <UPopover v-for="s in secoes" :key="s.id" mode="hover" :content="{ side: 'right', align: 'start' }">
          <UButton :icon="s.icone" color="neutral" variant="ghost" size="sm" :aria-label="s.rotulo" />
          <template #content>
            <div class="flex w-60 flex-col gap-2 p-3">
              <p class="text-[10px] font-bold uppercase tracking-wider text-muted">{{ s.rotulo }}</p>
              <div v-for="l in s.linhas" :key="l.rotulo">
                <p class="text-[10px] uppercase text-muted">{{ l.rotulo }}</p>
                <p class="text-sm font-medium" :class="l.cor || 'text-default'">{{ l.valor }}</p>
              </div>
            </div>
          </template>
        </UPopover>
      </div>
      <UTooltip :text="recolhida ? t.entrada.expandir : t.entrada.recolher">
        <UButton
          :icon="recolhida ? 'i-lucide-chevrons-right' : 'i-lucide-chevrons-left'"
          color="neutral"
          variant="outline"
          size="xs"
          class="absolute -right-1 bottom-10 z-10 rounded-l-full rounded-r-none"
          :aria-label="recolhida ? t.entrada.expandir : t.entrada.recolher"
          :aria-expanded="!recolhida"
          @click="recolhida = !recolhida"
        />
      </UTooltip>
    </aside>

    <!-- Pastas -->
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex h-10 shrink-0 items-center gap-1 border-b border-default bg-default px-1" role="tablist">
        <button
          v-for="p in pastas"
          :key="p.value"
          type="button"
          role="tab"
          :aria-selected="pasta === p.value"
          class="flex h-full items-center gap-1.5 border-b-2 px-3 text-sm transition-colors"
          :class="pasta === p.value ? 'border-primary font-medium text-highlighted' : 'border-transparent text-muted hover:text-default'"
          @click="pasta = p.value"
        >
          <UIcon :name="p.icon" class="size-4" />{{ p.label }}
          <UBadge v-if="p.value === 'versoes' && r.versoes.length" :label="String(r.versoes.length)" color="neutral" variant="soft" size="sm" />
        </button>
      </div>

      <div class="min-h-0 flex-1 overflow-auto">
        <!-- Visão Geral -->
        <div v-if="pasta === 'visao'" class="flex flex-col gap-4 p-4 pb-8 sm:p-6">
          <UAlert v-if="r.status === 'rascunho' && r.origem === 'ia'" color="primary" variant="subtle" icon="i-lucide-sparkles" :description="t.entrada.iaPropos(r.origemDetalhe ?? '')" />
          <UAlert v-if="!edita" color="neutral" variant="subtle" icon="i-lucide-eye" :description="t.entrada.somenteLeitura" />

          <div class="grid grid-cols-12 gap-4">
            <UFormField :label="t.entrada.titulo" required :error="erroTitulo || undefined" class="col-span-12">
              <UInput v-model="r.titulo" :placeholder="t.entrada.tituloPh" :disabled="!edita" class="w-full" />
            </UFormField>

            <UFormField :label="t.entrada.conteudo" class="col-span-12">
              <ClientOnly>
                <div class="rounded-md border border-accented bg-default focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/15" :class="!edita && 'opacity-90'">
                  <UEditor v-slot="{ editor }" v-model="r.corpo" content-type="html" @update:model-value="corpoNormalizado" @focusin="corpoTocado = true" :editable="edita" :placeholder="t.entrada.corpoPh" :ui="{ base: 'min-h-56 px-4 py-3 text-sm *:my-1.5 focus:outline-none' }">
                    <div v-if="edita" class="flex items-center gap-1 border-b border-default px-1 py-0.5">
                      <UEditorToolbar :editor="editor" :items="ferramentas as any" size="xs" />
                    </div>
                  </UEditor>
                </div>
                <template #fallback><USkeleton class="h-64 w-full" /></template>
              </ClientOnly>
            </UFormField>

            <UFormField :label="t.entrada.colecao" class="col-span-12 md:col-span-6">
              <USelect v-model="r.colecaoId" :items="colecoes" :disabled="!edita" class="w-full" />
            </UFormField>
            <UFormField :label="t.entrada.dono" class="col-span-12 md:col-span-6">
              <USelect v-model="r.dono" :items="membros" :disabled="!edita" class="w-full" />
            </UFormField>
            <UFormField v-for="c in base.campos" :key="c.id" :label="c.nome" class="col-span-12 md:col-span-6">
              <USelect v-if="c.tipo === 'lista'" v-model="r.campos[c.id]" :items="c.opcoes ?? []" :disabled="!edita" class="w-full" />
              <UInput v-else v-model="r.campos[c.id]" :type="c.tipo === 'numero' ? 'number' : c.tipo === 'data' ? 'date' : 'text'" :disabled="!edita" class="w-full" />
            </UFormField>

            <UFormField :label="t.entrada.temValidade" class="col-span-12 md:col-span-6">
              <USwitch v-model="temValidade" :disabled="!edita" :aria-label="t.entrada.temValidade" />
            </UFormField>
            <UFormField v-if="temValidade" :label="t.entrada.validaAte" :help="t.entrada.validadeAjuda(base.avisoDias)" class="col-span-12 md:col-span-6">
              <UInput v-model="dataTexto" type="date" :disabled="!edita" class="w-full" :color="estadoDaValidade.estado === 'vencida' ? 'error' : undefined" :highlight="estadoDaValidade.estado === 'vencida'" />
            </UFormField>

            <UFormField :label="t.entrada.anexos" :help="t.entrada.anexosAjuda" class="col-span-12">
              <UFileUpload
                v-if="edita"
                v-model="arquivos"
                multiple
                variant="area"
                layout="list"
                :label="t.entrada.arquivoArea"
                :description="t.entrada.arquivoAreaAjuda"
                accept=".pdf,.docx,.txt,.md"
                icon="i-lucide-cloud-upload"
                class="w-full"
                :preview="false"
              />
              <ul v-if="r.anexos.length" class="mt-4 space-y-2">
                <li v-for="a in r.anexos" :key="a.id" class="flex items-center gap-3 rounded-lg border border-default bg-elevated/50 p-2.5 transition-colors hover:bg-accented/40">
                  <span class="flex size-10 shrink-0 items-center justify-center rounded-md bg-accented"><UIcon :name="iconeDoArquivo(a.nome)" class="size-6 text-muted" /></span>
                  <div class="min-w-0 flex-1">
                    <button type="button" class="line-clamp-1 text-left text-sm font-medium text-highlighted hover:underline" @click="previa = a">{{ a.nome }}</button>
                    <p class="text-xs text-muted">{{ tamanho(a.tamanhoKb) }} · {{ t.data(r.atualizadaEm) }}</p>
                  </div>
                  <UTooltip :text="t.entrada.verArquivo">
                    <UButton icon="i-lucide-eye" color="neutral" variant="ghost" size="xs" :aria-label="t.entrada.verArquivo" @click="previa = a" />
                  </UTooltip>
                  <UTooltip :text="t.entrada.baixarArquivo">
                    <UButton icon="i-lucide-download" color="neutral" variant="ghost" size="xs" :aria-label="t.entrada.baixarArquivo" @click="baixar(a)" />
                  </UTooltip>
                  <UTooltip v-if="edita" :text="t.entrada.removerAnexo(a.nome)">
                    <UButton icon="i-lucide-x" color="error" variant="ghost" size="xs" :aria-label="t.entrada.removerAnexo(a.nome)" @click="r.anexos = r.anexos.filter(x => x.id !== a.id)" />
                  </UTooltip>
                </li>
              </ul>
            </UFormField>
          </div>
        </div>

        <!-- Versões -->
        <div v-else class="p-4 sm:p-6">
          <UTimeline :items="itensDaLinhaDoTempo" :default-value="0" size="sm" :ui="{ wrapper: 'w-full min-w-0', item: 'w-full', description: 'w-full' }">
            <template #title="{ item }">
              <span class="flex w-full flex-wrap items-center gap-2">
                <span class="text-sm font-medium text-highlighted">{{ t.entrada.versao(item.v.n) }}</span>
                <UBadge v-if="item.value === 0" :label="t.entrada.versaoAtual" color="primary" variant="soft" size="sm" />
                <span class="ml-auto flex gap-1">
                  <UTooltip :text="versaoAberta === item.v.n ? t.entrada.ocultarVersao : t.entrada.verVersao">
                    <UButton :icon="versaoAberta === item.v.n ? 'i-lucide-eye-off' : 'i-lucide-eye'" size="xs" color="neutral" variant="ghost" :aria-label="versaoAberta === item.v.n ? t.entrada.ocultarVersao : t.entrada.verVersao" :aria-expanded="versaoAberta === item.v.n" @click="versaoAberta = versaoAberta === item.v.n ? null : item.v.n" />
                  </UTooltip>
                  <UTooltip v-if="item.value > 0 && edita && item.v.corpo" :text="t.entrada.restaurar">
                    <UButton icon="i-lucide-history" size="xs" color="neutral" variant="ghost" :aria-label="t.entrada.restaurar" @click="restaurar(item.v.n)" />
                  </UTooltip>
                </span>
              </span>
            </template>
            <template #description="{ item }">
              <span class="block text-sm text-toned">{{ item.v.resumo }}</span>
              <div v-if="versaoAberta === item.v.n" class="mt-2 rounded-md border border-default bg-elevated/50 p-3 text-sm text-default">
                <div v-if="item.v.corpo" class="*:my-1" v-html="item.v.corpo" />
                <p v-else class="text-muted">{{ t.entrada.semConteudoAntigo }}</p>
              </div>
            </template>
          </UTimeline>
        </div>
      </div>

      <!-- Rodapé -->
      <div v-if="edita && pasta === 'visao'" class="flex shrink-0 items-center justify-end gap-3 border-t border-default bg-default px-4 py-3 shadow-[0_-4px_12px_-6px_rgb(0_0_0/0.12)]">
        <span v-if="alterada" class="mr-auto flex items-center gap-2 text-xs text-muted"><span class="size-2 rounded-full bg-warning" />{{ t.entrada.naoSalvas }}</span>
        <UButton :label="t.entrada.sairSemSalvar" icon="i-lucide-undo-2" color="neutral" variant="ghost" size="sm" @click="sairSemSalvar" />
        <template v-if="r.status !== 'publicada'">
          <UButton :label="t.entrada.salvarRascunho" color="neutral" variant="outline" size="sm" @click="gravar('rascunho')" />
          <UButton :label="t.entrada.publicar" icon="i-lucide-send" size="sm" @click="gravar('publicada')" />
        </template>
        <UButton v-else :label="t.entrada.salvar" icon="i-lucide-save" size="sm" :variant="alterada ? 'solid' : 'soft'" :disabled="!alterada" @click="gravar()" />
      </div>
    </div>

    <UModal :open="!!previa" :title="previa?.nome" :ui="{ content: 'sm:max-w-3xl' }" @update:open="v => { if (!v) previa = null }">
      <template #body>
        <div class="flex h-96 flex-col items-center justify-center gap-2 rounded-md bg-elevated/50 text-muted">
          <UIcon :name="iconeDoArquivo(previa?.nome ?? '')" class="size-10" />
          <p class="text-sm">{{ t.entrada.previa(previa?.nome ?? '') }}</p>
        </div>
      </template>
    </UModal>
  </div>
</template>
