<script setup lang="ts">
/**
 * PROPOSTA (rodada 13): o corpo do nó Carimbar documento. Recebe 1 documento e aplica 1 imagem: a chancela do cadastro,
 * uma imagem enviada aqui ou a que vier de uma variável. Posição, páginas e tamanho são os da chancela das rodadas 9 e 12.
 */
import type { CampoComErro } from './documento'
import { chancelaPorId, chancelasDoWorkspace } from './mocks'
import type { Carimbo } from './nos'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import CampoDeVariavel from './_CampoDeVariavel.vue'
import NomeDoArquivo from './_NomeDoArquivo.vue'
import Chancela from './_Chancela.vue'

const props = defineProps<{ t: Textos, erros: CampoComErro[] }>()
const c = defineModel<Carimbo>({ required: true })
const emit = defineEmits<{ gerenciarChancelas: [] }>()

const k = computed(() => props.t.r13.carimbar)
const e = computed(() => props.t.r13.erros)
const ch = computed(() => props.t.chancela)
const { achar } = useVariaveis()

const origens = computed(() => (['registry', 'upload', 'variable'] as const).map(v => ({ value: v, ...k.value.origem.opcoes[v] })))
const chancelas = computed(() => chancelasDoWorkspace.value.map(x => ({ value: x.id, label: x.nome, ajuda: x.descricao })))
const chancela = computed(() => chancelaPorId(c.value.seal_id))
const paginas = computed(() => (['all', 'last'] as const).map(v => ({ value: v, ...k.value.paginas.opcoes[v] })))
const posicoes = computed(() => (['top_left', 'top_center', 'top_right', 'bottom_left', 'bottom_center', 'bottom_right'] as const).map(v => ({ value: v, label: ch.value.posicoes[v] })))
const tamanhos = computed(() => (['automatic', 'personalized'] as const).map(v => ({ value: v, label: ch.value.tamanhos[v] })))

const regraDaVariavel = computed(() => {
  const tipo = achar(c.value.image_variable)?.variavel.tipo
  if (!tipo) return null
  return tipo === 'Member' ? k.value.variavel.membro : tipo === 'File' ? k.value.variavel.arquivo : k.value.variavel.nome
})

const envio = ref<HTMLInputElement | null>(null)
const recusada = ref(false)
function receber(arquivos: FileList | null | undefined) {
  const f = arquivos?.[0]
  if (!f) return
  recusada.value = !/^image\/(png|jpeg)$/.test(f.type) || f.size > 5 * 1024 * 1024
  if (!recusada.value) c.value.image = { nome: f.name, url: URL.createObjectURL(f) }
}
</script>

<template>
  <div class="space-y-7">
    <section class="space-y-4">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ k.secoes.documento }}</h3>
      <UFormField :label="k.documento.label" :help="k.documento.instrucao" :error="erros.includes('documento') ? e.documento : undefined" :data-erro="erros.includes('documento')" required>
        <template #hint><AjudaDoCampo :texto="k.documento.ajuda" /></template>
        <CampoDeVariavel v-model="c.document" :t="t" aceita="arquivo" substituir origem :rotulo="k.documento.label" :invalido="erros.includes('documento')" />
      </UFormField>
      <NomeDoArquivo v-model="c.file_name" :t="t" :instrucao="k.nomeInstrucao" />
    </section>

    <USeparator />

    <section class="space-y-4" :data-erro="erros.includes('imagem')">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ k.secoes.imagem }}</h3>
      <UFormField :label="k.origem.label">
        <template #hint><AjudaDoCampo :texto="k.origem.ajuda" /></template>
        <SelecaoComAjuda v-model="c.image_source" :items="origens" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" />
      </UFormField>
      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
        <UFormField v-if="c.image_source === 'registry'" key="registry" :label="k.chancela.label" :error="erros.includes('imagem') ? e.imagem.registry : undefined" required>
          <template #hint><AjudaDoCampo :texto="k.chancela.instrucao" /></template>
          <div class="flex gap-2">
            <span v-if="chancela" class="size-9 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="chancela.nome" :rotulo="`${chancela.nome} · ${k.chancela.label}`" :url="chancela.url" /></span>
            <SelecaoComAjuda v-model="c.seal_id" :items="chancelas" :placeholder="k.chancela.placeholder" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" :invalido="erros.includes('imagem')" />
            <UButton :label="k.chancela.gerenciar" icon="i-lucide-external-link" color="neutral" variant="outline" class="shrink-0" @click="emit('gerenciarChancelas')" />
          </div>
        </UFormField>
        <UFormField v-else-if="c.image_source === 'upload'" key="upload" :label="k.upload.label" :error="recusada ? k.upload.recusada : erros.includes('imagem') ? e.imagem.upload : undefined" required>
          <input ref="envio" type="file" accept="image/png,image/jpeg" class="hidden" @change="receber(($event.target as HTMLInputElement).files)">
          <div v-if="c.image" class="flex items-center gap-3 rounded-lg border border-default p-2.5">
            <img :src="c.image.url" alt="" class="size-12 rounded bg-white object-contain ring-1 ring-default">
            <span class="min-w-0 flex-1 truncate text-sm font-medium text-highlighted">{{ c.image.nome }}</span>
            <UButton :label="k.upload.trocar" icon="i-lucide-upload" size="sm" color="neutral" variant="outline" @click="envio?.click()" />
            <UButton icon="i-lucide-x" size="sm" color="neutral" variant="ghost" :aria-label="k.upload.tirar" @click="c.image = null" />
          </div>
          <button
            v-else
            type="button"
            class="flex w-full flex-col items-center gap-1 rounded-lg border border-dashed px-4 py-6 text-center transition-colors hover:border-primary hover:bg-primary/5"
            :class="erros.includes('imagem') ? 'border-error' : 'border-accented'"
            @click="envio?.click()"
            @dragover.prevent
            @drop.prevent.stop="receber($event.dataTransfer?.files)"
          >
            <UIcon name="i-lucide-image-up" class="size-6 text-muted" />
            <span class="text-sm font-medium text-highlighted">{{ k.upload.soltar }}</span>
            <span class="text-xs text-muted">{{ k.upload.formatos }}</span>
          </button>
        </UFormField>
        <UFormField v-else key="variable" :label="k.variavel.label" :help="regraDaVariavel ?? k.variavel.instrucao" :error="erros.includes('imagem') ? e.imagem.variable : undefined" required>
          <CampoDeVariavel v-model="c.image_variable" :t="t" aceita="imagem" substituir origem :rotulo="k.variavel.label" :invalido="erros.includes('imagem')" />
        </UFormField>
      </Transition>
    </section>

    <USeparator />

    <section class="space-y-4">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ k.secoes.posicao }}</h3>
      <div class="grid gap-5 sm:grid-cols-[1fr_120px]">
        <div class="space-y-4">
          <UFormField :label="k.paginas.label">
            <SelecaoComAjuda v-model="c.pages" :items="paginas" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" />
          </UFormField>
          <UFormField :label="k.posicao">
            <USelect v-model="c.position" :items="posicoes" class="w-full" />
          </UFormField>
          <UFormField :label="k.tamanho">
            <template #hint><AjudaDoCampo :texto="k.tamanhoAjuda" /></template>
            <USelect v-model="c.size_type" :items="tamanhos" class="w-full" />
          </UFormField>
          <div v-if="c.size_type === 'personalized'" class="grid grid-cols-2 gap-3">
            <UFormField :label="ch.largura" :help="ch.faixa"><UInputNumber v-model="c.width" :min="1" :max="80" class="w-full" /></UFormField>
            <UFormField :label="ch.altura" :help="ch.faixa"><UInputNumber v-model="c.height" :min="1" :max="80" class="w-full" /></UFormField>
          </div>
        </div>
        <!-- 2 páginas: a de trás é uma página do meio, a da frente é a última -->
        <div :aria-label="ch.previa" role="img" class="relative mx-auto h-[170px] w-[120px] self-start">
          <div
            v-for="pg in (['meio', 'ultima'] as const)"
            :key="pg"
            class="absolute aspect-[210/297] w-[100px] rounded-sm border border-default bg-white p-2.5 shadow-sm"
            :class="pg === 'meio' ? 'left-0 top-0 opacity-70' : 'left-4 top-4'"
          >
            <div v-for="n in (pg === 'ultima' ? 4 : 7)" :key="n" class="mb-1.5 h-1 rounded-full bg-gray-200" :style="{ width: `${[60, 100, 92, 100, 80, 96, 50][n - 1]}%` }" />
            <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0 scale-75" leave-active-class="transition duration-200" leave-to-class="opacity-0 scale-75">
              <div
                v-if="pg === 'ultima' || c.pages === 'all'"
                class="absolute size-6 transition-all duration-300 ease-out"
                :class="[
                  c.position.startsWith('top') ? 'top-2' : 'bottom-2',
                  c.position.endsWith('left') ? 'left-2' : c.position.endsWith('center') ? 'left-1/2 -translate-x-1/2' : 'right-2',
                ]"
              >
                <Chancela v-if="c.image_source === 'registry' && chancela" :nome="chancela.nome" :url="chancela.url" />
                <img v-else-if="c.image_source === 'upload' && c.image" :src="c.image.url" alt="" class="size-full object-contain">
                <span v-else class="block size-full rounded-sm bg-primary/80" />
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
