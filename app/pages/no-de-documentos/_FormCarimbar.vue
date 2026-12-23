<script setup lang="ts">
/**
 * PROPOSTA (rodada 13): o corpo do nó Carimbar documento. Recebe 1 documento e aplica 1 imagem: a chancela
 * (carimbo personalizado do ENSPACE) ou uma imagem sem relação com ela, enviada aqui ou recebida do fluxo. Posição, páginas e tamanho são os da chancela das rodadas 9 e 12.
 */
import type { CampoComErro } from './documento'
import { carimboPersonalizado, chancelaPorId, chancelasDoWorkspace } from './mocks'
import type { ArquivoEnviado, Carimbo } from './nos'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import SecoesDoNo from './_SecoesDoNo.vue'
import CampoDoNo from './_CampoDoNo.vue'
import EnvioDeArquivo from './_EnvioDeArquivo.vue'
import VariaveisDeArquivo from './_VariaveisDeArquivo.vue'
import SelecaoDoNo from './_SelecaoDoNo.vue'
import NomeDoArquivo from './_NomeDoArquivo.vue'
import Chancela from './_Chancela.vue'

const props = defineProps<{ t: Textos, erros: CampoComErro[] }>()
const c = defineModel<Carimbo>({ required: true })
const emit = defineEmits<{ gerenciarChancelas: [] }>()

const k = computed(() => props.t.r13.carimbar)
const e = computed(() => props.t.r13.erros)
const ch = computed(() => props.t.chancela)
const { achar } = useVariaveis()

const origens = computed(() => (['seal', 'image'] as const).map(v => ({
  value: v,
  ...k.value.origem.opcoes[v],
  bloqueio: v === 'seal' && !carimboPersonalizado.value ? k.value.origem.bloqueio : undefined,
})))
const bloqueada = computed(() => c.value.image_source === 'seal' && !carimboPersonalizado.value)
const chancelas = computed(() => chancelasDoWorkspace.value.map(x => ({ value: x.id, label: x.nome, description: x.descricao })))
const chancela = computed(() => chancelaPorId(c.value.seal))
const paginas = computed(() => (['all', 'last'] as const).map(v => ({ value: v, ...k.value.paginas.opcoes[v] })))
const posicoes = computed(() => (['top_left', 'top_center', 'top_right', 'bottom_left', 'bottom_center', 'bottom_right'] as const).map(v => ({ value: v, label: ch.value.posicoes[v] })))
const tamanhos = computed(() => (['automatic', 'personalized'] as const).map(v => ({ value: v, label: ch.value.tamanhos[v] })))

const regraDaVariavel = computed(() => {
  const tipo = typeof c.value.seal === 'string' && achar(c.value.seal)?.variavel.tipo
  return tipo ? k.value.chancela[tipo === 'Member' ? 'membro' : 'nome'] : undefined
})

const documento = computed({ get: () => c.value.document ? [c.value.document] : [], set: (v) => { c.value.document = v[0] ?? '' } })
const imagemPadrao = computed({ get: () => c.value.default_image ? [c.value.default_image] : [], set: (v: (ArquivoEnviado | string)[]) => { c.value.default_image = (v[0] as ArquivoEnviado) ?? null } })
const imagem = computed({ get: () => c.value.image ? [c.value.image] : [], set: (v) => { c.value.image = v[0] ?? '' } })

const secoes = computed(() => [
  { value: 'documento' as const, label: k.value.secoes.documento, icon: 'i-lucide-file-text' },
  { value: 'imagem' as const, label: k.value.secoes.imagem, icon: 'i-lucide-stamp' },
  { value: 'posicao' as const, label: k.value.secoes.posicao, icon: 'i-lucide-move' },
  { value: 'arquivo' as const, label: k.value.secoes.arquivo, icon: 'i-lucide-file-output' },
])
const comErro = computed(() => (['documento', 'imagem'] as const).filter(x => props.erros.includes(x)))
</script>

<template>
  <SecoesDoNo :secoes="secoes" :padrao="['documento', 'imagem', 'posicao', 'arquivo']" :com-erro="comErro">
    <template #documento>
      <CampoDoNo :campo="k.documento" :erro="erros.includes('documento') ? e.documento : undefined" obrigatorio>
        <VariaveisDeArquivo v-model="documento" :t="t" :max="1" :rotulo="k.documento.label" :invalido="erros.includes('documento')" />
      </CampoDoNo>
    </template>

    <template #imagem>
      <CampoDoNo :campo="k.origem" :erro="bloqueada ? k.origem.bloqueio : undefined">
        <SelecaoComAjuda v-model="c.image_source" :items="origens" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" :invalido="bloqueada" />
      </CampoDoNo>
      <CampoDoNo v-if="c.image_source === 'seal' && !bloqueada" :campo="{ ...k.chancela, instrucao: regraDaVariavel }" :erro="erros.includes('imagem') ? e.imagem.seal : undefined" obrigatorio>
        <div class="flex flex-wrap gap-2 sm:flex-nowrap">
          <span v-if="chancela" class="size-9 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="chancela.nome" :rotulo="`${chancela.nome} · ${k.chancela.label}`" :url="chancela.url" /></span>
          <SelecaoDoNo v-model="c.seal" class="min-w-0 flex-1" :t="t" :items="chancelas" aceita="membro" :rotulo="k.chancela.label" :placeholder="k.chancela.placeholder" :invalido="erros.includes('imagem')" />
          <UButton :label="k.chancela.gerenciar" icon="i-lucide-external-link" color="neutral" variant="outline" class="w-full shrink-0 justify-center sm:w-auto" @click="emit('gerenciarChancelas')" />
        </div>
      </CampoDoNo>
      <template v-else-if="c.image_source === 'image'">
        <CampoDoNo :campo="k.imagemPadrao" :erro="erros.includes('imagem') ? e.imagem.image : undefined">
          <EnvioDeArquivo v-model="imagemPadrao" :t="t" :max="1" accept="image/png,image/jpeg" :limite-em-mb="5" :descricao="k.imagemPadrao.formatos" :recusada="k.imagemPadrao.recusada" :invalido="erros.includes('imagem')" />
        </CampoDoNo>
        <CampoDoNo :campo="k.imagem">
          <VariaveisDeArquivo v-model="imagem" :t="t" :max="1" :rotulo="k.imagem.label" />
        </CampoDoNo>
      </template>
    </template>

    <template #posicao>
      <CampoDoNo :campo="k.paginas" meia>
        <SelecaoComAjuda v-model="c.pages" :items="paginas" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" />
      </CampoDoNo>
      <CampoDoNo :campo="{ label: k.posicao }" meia>
        <USelect v-model="c.position" :items="posicoes" class="w-full" />
      </CampoDoNo>
      <CampoDoNo :campo="{ label: k.tamanho, ajuda: k.tamanhoAjuda }">
        <USelect v-model="c.size_type" :items="tamanhos" class="w-full" />
      </CampoDoNo>
      <template v-if="c.size_type === 'personalized'">
        <CampoDoNo :campo="{ label: ch.largura, ajuda: ch.faixa }" meia><UInputNumber v-model="c.width" :min="1" :max="80" class="w-full" /></CampoDoNo>
        <CampoDoNo :campo="{ label: ch.altura, ajuda: ch.faixa }" meia><UInputNumber v-model="c.height" :min="1" :max="80" class="w-full" /></CampoDoNo>
      </template>
      <div class="col-span-12 flex justify-center rounded-lg border border-default bg-elevated/25 py-4">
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
                <Chancela v-if="c.image_source === 'seal' && chancela" :nome="chancela.nome" :url="chancela.url" />
                <img v-else-if="c.image_source === 'image' && c.default_image" :src="c.default_image.url" alt="" class="size-full object-contain">
                <span v-else class="block size-full rounded-sm bg-primary/80" />
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </template>

    <template #arquivo>
      <NomeDoArquivo v-model="c.file_name" :t="t" :instrucao="k.nomeInstrucao" />
    </template>
  </SecoesDoNo>
</template>
