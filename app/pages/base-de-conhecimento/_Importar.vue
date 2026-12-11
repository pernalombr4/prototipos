<script setup lang="ts">
/**
 * PROPOSTA. Importar entradas em 3 passos: de onde (categoria, planilha, arquivos em lote ou a tela antiga de
 * perguntas), o mapa dos campos e a revisão com o status de entrada. Funciona em memória: as entradas importadas
 * aparecem na base. Maquete: a planilha é um arquivo de exemplo; os arquivos escolhidos entram com a leitura
 * "Na fila".
 */
import type { Base, Entrada } from './mocks'
import { categoriasParaImportar, daqui, entradas, novoId } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, base: Base | null, origemInicial?: 'categoria' | 'planilha' | 'arquivos' | 'antiga' }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ importadas: [n: number] }>()
const toast = useToast()

type Origem = 'categoria' | 'planilha' | 'arquivos' | 'antiga'
const passo = ref(0)
const origem = ref<Origem>('categoria')
const categoriaId = ref(categoriasParaImportar[0]!.id)
const arquivos = ref<File[]>([])
const status = ref<'rascunho' | 'publicada'>('rascunho')
const importando = ref(false)

watch(aberto, (v) => {
  if (!v) return
  passo.value = 0
  origem.value = props.origemInicial ?? (props.base?.legada ? 'antiga' : 'categoria')
  status.value = props.base?.legada ? 'publicada' : 'rascunho'
  arquivos.value = []
})

const categoria = computed(() => categoriasParaImportar.find(c => c.id === categoriaId.value)!)

/* ---------- Mapa ---------- */

const destinosPadrao = (campo: string) => {
  if (/nome|pergunta/i.test(campo)) return 'titulo'
  if (/texto|resposta/i.test(campo)) return 'corpo'
  if (/arquivo/i.test(campo)) return 'anexo'
  const existente = props.base?.campos.find(c => c.nome.toLowerCase().startsWith(campo.toLowerCase().slice(0, 6)))
  return existente ? `campo:${existente.id}` : `novo:${campo}`
}
const camposDaOrigem = computed(() => origem.value === 'planilha' ? ['Pergunta', 'Resposta', 'Área'] : categoria.value.campos)
const mapa = ref<Record<string, string>>({})
watch([camposDaOrigem, aberto], () => { mapa.value = Object.fromEntries(camposDaOrigem.value.map(c => [c, destinosPadrao(c)])) }, { immediate: true })

const destinos = computed(() => {
  const d = props.t.importar
  return [
    { value: 'titulo', label: d.tituloDaEntrada },
    { value: 'corpo', label: d.corpoDaEntrada },
    { value: 'anexo', label: d.anexo },
    ...(props.base?.campos ?? []).map(c => ({ value: `campo:${c.id}`, label: c.nome })),
    ...camposDaOrigem.value.map(c => ({ value: `novo:${c}`, label: d.novoCampo(c) })),
    { value: 'nao', label: d.naoImportar },
  ]
})

const nomeDaCategoria = computed(() => categoria.value.nome.replace(/^Modelos · /, ''))
const colecaoDestino = ref<'origem' | 'nenhuma' | number>('origem')
const opcoesDeColecao = computed(() => [
  { value: 'origem', label: props.t.importar.colecaoDaOrigem(nomeDaCategoria.value) },
  ...(props.base?.colecoes ?? []).map(c => ({ value: c.id, label: c.nome })),
  { value: 'nenhuma', label: props.t.importar.semColecao },
])

/* ---------- Quantas ---------- */

const quantas = computed(() => {
  if (origem.value === 'categoria') return categoria.value.itens
  if (origem.value === 'planilha') return 24
  if (origem.value === 'arquivos') return arquivos.value.length
  return 8
})

const podeContinuar = computed(() => passo.value !== 0 || origem.value !== 'arquivos' || arquivos.value.length > 0)

function importar() {
  const b = props.base
  if (!b) return
  importando.value = true
  setTimeout(() => {
    let colecaoId: number | null = null
    if (origem.value === 'categoria' || origem.value === 'planilha') {
      if (colecaoDestino.value === 'origem') {
        const existente = b.colecoes.find(c => c.nome === nomeDaCategoria.value)
        colecaoId = existente?.id ?? null
        if (!existente) { colecaoId = novoId(); b.colecoes.push({ id: colecaoId, nome: nomeDaCategoria.value }) }
      }
      else if (typeof colecaoDestino.value === 'number') colecaoId = colecaoDestino.value
    }
    const novas: Entrada[] = Array.from({ length: quantas.value }, (_, i) => {
      const arquivo = origem.value === 'arquivos' ? arquivos.value[i] : undefined
      const titulo = arquivo ? arquivo.name.replace(/\.[^.]+$/, '') : origem.value === 'antiga' ? `Pergunta importada ${i + 1}` : `${nomeDaCategoria.value}: modelo ${i + 1}`
      return {
        id: novoId(), baseId: b.id, colecaoId, titulo, corpo: '<p>Conteúdo importado.</p>', campos: {},
        anexos: arquivo ? [{ id: novoId(), nome: arquivo.name, tamanhoKb: Math.max(1, Math.round(arquivo.size / 1024)), status: 'fila' }] : [],
        dono: b.dono, status: status.value, validaAte: b.validadePadrao ? daqui(b.validadePadrao * 30) : null,
        versoes: [{ n: 1, em: new Date(), por: b.dono, resumo: 'Importada', corpo: '<p>Conteúdo importado.</p>' }],
        origem: 'importacao', origemDetalhe: origem.value === 'antiga' ? props.t.importar.origens.antiga!.titulo : categoria.value.nome, atualizadaEm: new Date(),
      }
    })
    entradas.value.unshift(...novas)
    importando.value = false
    aberto.value = false
    toast.add({ title: props.t.importar.importadas(novas.length), description: origem.value === 'arquivos' ? props.t.importar.arquivosEmPreparo : undefined, color: 'success', icon: 'i-lucide-import' })
    emit('importadas', novas.length)
  }, 900)
}

const passos = computed(() => [
  { title: props.t.importar.passos.origem, icon: 'i-lucide-inbox' },
  { title: props.t.importar.passos.mapa, icon: 'i-lucide-arrow-right-left' },
  { title: props.t.importar.passos.revisar, icon: 'i-lucide-check-check' },
])
const origens = computed(() => (['categoria', 'planilha', 'arquivos', 'antiga'] as const).map(o => ({
  value: o, label: props.t.importar.origens[o]!.titulo, description: props.t.importar.origens[o]!.texto,
})))
</script>

<template>
  <UModal v-model:open="aberto" :title="t.importar.titulo" :description="base?.nome" :close="{ 'aria-label': t.entrada.fechar }" :ui="{ content: 'sm:max-w-2xl' }">
    <template #body>
      <div class="flex flex-col gap-5">
        <UStepper v-model="passo" :items="passos" size="sm" />

        <!-- 1. De onde -->
        <div v-if="passo === 0" class="flex flex-col gap-4">
          <URadioGroup v-model="origem" :items="origens" variant="card" :ui="{ fieldset: 'grid gap-2 sm:grid-cols-2' }" />
          <UFormField v-if="origem === 'categoria'" :label="t.importar.categoria">
            <USelect v-model="categoriaId" :items="categoriasParaImportar.map(c => ({ value: c.id, label: `${c.nome} (${t.importar.itens(c.itens)})` }))" class="w-full" />
          </UFormField>
          <div v-else-if="origem === 'planilha'" class="flex items-center gap-3 rounded-md border border-default p-3 text-sm">
            <UIcon name="i-lucide-file-spreadsheet" class="size-5 text-success" />
            <span><span class="block text-xs text-muted">{{ t.importar.planilhaArquivo }}</span>{{ t.importar.planilhaExemplo }}</span>
          </div>
          <UFileUpload v-else-if="origem === 'arquivos'" v-model="arquivos" multiple variant="area" :label="t.importar.arquivosSoltar" :description="t.importar.arquivosTexto" accept=".pdf,.docx,.txt,.md" icon="i-lucide-files" layout="list" class="w-full" />
          <p v-else class="rounded-md bg-elevated/50 p-3 text-sm text-default">{{ t.importar.antigaTexto(8) }}</p>
        </div>

        <!-- 2. Campos -->
        <div v-else-if="passo === 1" class="flex flex-col gap-3">
          <template v-if="origem === 'categoria' || origem === 'planilha'">
            <p class="text-sm text-muted">{{ t.importar.mapaTexto }}</p>
            <div class="overflow-hidden rounded-md border border-default">
              <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-2 bg-elevated/40 px-3 py-2 text-xs font-medium text-muted">
                <span>{{ t.importar.origemCol }}</span><span /><span>{{ t.importar.destinoCol }}</span>
              </div>
              <div v-for="c in camposDaOrigem" :key="c" class="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-t border-default px-3 py-2">
                <span class="truncate text-sm text-default">{{ c }}</span>
                <UIcon name="i-lucide-arrow-right" class="size-4 text-dimmed" />
                <USelect v-model="mapa[c]" :items="destinos" size="sm" class="w-full" :aria-label="`${t.importar.destinoCol}: ${c}`" :color="mapa[c] === 'nao' ? 'neutral' : 'primary'" />
              </div>
            </div>
            <UFormField :label="t.importar.colecaoDestino">
              <USelect v-model="colecaoDestino" :items="opcoesDeColecao" class="w-full" />
            </UFormField>
          </template>
          <template v-else-if="origem === 'arquivos'">
            <p class="text-sm text-muted">{{ t.importar.arquivosTexto }}</p>
            <ul class="flex flex-col divide-y divide-default rounded-md border border-default">
              <li v-for="f in arquivos" :key="f.name" class="flex items-center gap-2 px-3 py-2 text-sm"><UIcon name="i-lucide-file-text" class="size-4 text-muted" />{{ f.name }}</li>
            </ul>
          </template>
          <p v-else class="rounded-md bg-elevated/50 p-3 text-sm text-default">{{ t.importar.antigaTexto(8) }}</p>
        </div>

        <!-- 3. Revisar -->
        <div v-else class="flex flex-col gap-4">
          <p class="flex items-center gap-2 text-base font-medium text-highlighted"><UIcon name="i-lucide-files" class="size-5 text-primary" />{{ t.importar.revisarTexto(quantas) }}</p>
          <UFormField :label="t.importar.statusInicial">
            <USelect v-model="status" :items="[{ value: 'rascunho', label: t.importar.comoRascunho, ajuda: t.importar.comoRascunhoAjuda }, { value: 'publicada', label: t.importar.comoPublicada, ajuda: t.importar.comoPublicadaAjuda }]" class="w-full">
              <template #item-trailing="{ item }">
                <UTooltip :text="(item as any).ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                  <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="(item as any).ajuda" />
                </UTooltip>
              </template>
            </USelect>
          </UFormField>
          <p v-if="base" class="text-xs text-muted">{{ t.importar.validadeDaImportacao(t.validade.opcoes[base.validadePadrao]!) }}</p>
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-between gap-2">
        <UButton v-if="passo > 0" :label="t.importar.voltar" icon="i-lucide-arrow-left" color="neutral" variant="ghost" @click="passo--" />
        <UButton v-else :label="t.importar.cancelar" color="neutral" variant="outline" @click="aberto = false" />
        <UButton v-if="passo < 2" :label="t.importar.continuar" trailing-icon="i-lucide-arrow-right" :disabled="!podeContinuar" @click="passo++" />
        <UButton v-else :label="importando ? t.importar.importando : t.importar.importar(quantas)" icon="i-lucide-import" :loading="importando" @click="importar" />
      </div>
    </template>
  </UModal>
</template>
