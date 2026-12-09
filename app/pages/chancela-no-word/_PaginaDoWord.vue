<script setup lang="ts">
/**
 * Uma página do documento aberto no Word, com a prévia da chancela no canto.
 *
 * A página é da casca (o documento do Word). A PROPOSTA é a camada da prévia: enquanto "Salvar em um item" está aberto com a chancela ligada,
 * cada página mostra a chancela no canto escolhido, no tamanho que ela vai ter no PDF, com contorno tracejado. A
 * prévia é só uma camada do painel por cima da página: ela não entra no documento (o .docx não muda).
 *
 * Escala: a página tem 560 px de largura para 595 pt (A4), 0,94 px por pt. A chancela fica a 10 pt da borda, como o
 * back aplica (`en-signature`, Chancela, Posição), e o tamanho vai até 80 por 80 pt.
 */
import type { Canto } from './mocks'
import Chancela from './_Chancela.vue'

export interface Previa {
  canto: Canto
  /** Largura e altura em pt, já limitadas a 80. */
  largura: number
  altura: number
  nome: string
  rotulo: string
  url: string | null
  /** Nenhuma chancela do workspace escolhida: a prévia mostra só a caixa. */
  vazia?: boolean
  /** A chancela já está no documento do Word (cabeçalho ou rodapé): sem contorno e sem rótulo de prévia. */
  inserida?: boolean
  /** "Somente a última página": quem chama passa a prévia só para a última página. */
  soNaUltima?: boolean
  /** No Word, com "Somente a última página": a chancela entra depois do último parágrafo, à esquerda ou à direita. */
  fimDoTexto?: boolean
}

const props = defineProps<{
  titulo: string
  paragrafos: string[]
  numero: number
  previa: Previa | null
  /** Rótulo da prévia; só a primeira página mostra. */
  rotuloDaPrevia?: string
}>()

const PX_POR_PT = 560 / 595
const LARGURA = 560
const ALTURA = Math.round(560 * 1.414)
const MARGEM = Math.round(10 * PX_POR_PT)

type Lado = 'left' | 'center' | 'right'
const lado = (c: Canto): Lado => c.endsWith('left') ? 'left' : c.endsWith('center') ? 'center' : 'right'
const alinhamento: Record<Lado, string> = { left: 'justify-start', center: 'justify-center', right: 'justify-end' }
const rotuloNoLado: Record<Lado, string> = { left: 'left-0', center: 'left-1/2 -translate-x-1/2', right: 'right-0' }

const caixa = computed(() => {
  const p = props.previa
  if (!p) return null
  const w = Math.round(p.largura * PX_POR_PT)
  const h = Math.round(p.altura * PX_POR_PT)
  const direita = p.canto.endsWith('right')
  const centro = p.canto.endsWith('center')
  const baixo = p.canto.startsWith('bottom')
  return {
    width: `${w}px`,
    height: `${h}px`,
    left: `${centro ? Math.round((LARGURA - w) / 2) : direita ? LARGURA - MARGEM - w : MARGEM}px`,
    top: `${baixo ? ALTURA - MARGEM - h : MARGEM}px`,
    rotuloEmCima: baixo,
  }
})

/**
 * Quando a pessoa muda o canto, o tamanho ou a imagem, a primeira página rola até a prévia: sem isso, o canto de
 * baixo fica fora da tela e a mudança passa despercebida. Só a página com o rótulo rola.
 */
const caixaEl = ref<HTMLElement | null>(null)
watch(() => props.previa && [props.previa.canto, props.previa.largura, props.previa.altura, props.previa.url, props.previa.vazia, props.previa.fimDoTexto].join('|'), (agora, antes) => {
  if (!props.rotuloDaPrevia || !agora || !antes || agora === antes) return
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  setTimeout(() => caixaEl.value?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduzido ? 'auto' : 'smooth' }), 320)
})
</script>

<template>
  <div
    class="relative shrink-0 bg-default px-16 py-16 font-serif text-[13px] leading-relaxed text-highlighted shadow-md ring-1 ring-default"
    :style="{ width: `${LARGURA}px`, height: `${ALTURA}px` }"
  >
    <h2 v-if="titulo" class="mb-6 text-center text-base font-bold tracking-wide">{{ titulo }}</h2>
    <p v-for="(p, i) in paragrafos" :key="i" class="mb-4 text-justify">{{ p }}</p>

    <!-- PROPOSTA: no Word, a chancela só da última página entra depois do último parágrafo, como uma assinatura -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 scale-90"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0 scale-90"
    >
      <div v-if="caixa && previa?.fimDoTexto" class="flex" :class="alinhamento[lado(previa.canto)]">
        <div
          ref="caixaEl"
          class="relative mt-2 scroll-m-10 rounded-sm transition-all duration-300 ease-out motion-reduce:transition-none"
          :class="previa.inserida ? '' : 'outline-2 outline-offset-2 outline-dashed outline-primary/70'"
          :style="{ width: caixa.width, height: caixa.height }"
          aria-hidden="true"
        >
          <span v-if="previa.vazia" class="flex size-full items-center justify-center rounded-sm bg-primary/10">
            <UIcon name="i-lucide-image" class="size-1/3 text-primary" />
          </span>
          <Chancela v-else :nome="previa.nome" :rotulo="previa.rotulo" :url="previa.url" class="opacity-90" />
          <span
            v-if="rotuloDaPrevia && !previa.inserida"
            class="absolute top-full mt-2 whitespace-nowrap rounded bg-primary px-1.5 py-0.5 font-sans text-[10px] font-medium text-inverted shadow-sm"
            :class="rotuloNoLado[lado(previa.canto)]"
          >{{ rotuloDaPrevia }}</span>
        </div>
      </div>
    </Transition>
    <span class="absolute inset-x-0 bottom-5 text-center font-sans text-[10px] text-dimmed">{{ numero }}</span>

    <!-- PROPOSTA: a prévia da chancela, camada do painel por cima da página -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 scale-90"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0 scale-90"
    >
      <div
        v-if="caixa && previa && !previa.fimDoTexto"
        ref="caixaEl"
        class="absolute scroll-m-10 rounded-sm transition-all duration-300 ease-out motion-reduce:transition-none"
        :class="previa.inserida ? '' : 'outline-2 outline-offset-2 outline-dashed outline-primary/70'"
        :style="{ width: caixa.width, height: caixa.height, left: caixa.left, top: caixa.top }"
        aria-hidden="true"
      >
        <span v-if="previa.vazia" class="flex size-full items-center justify-center rounded-sm bg-primary/10">
          <UIcon name="i-lucide-image" class="size-1/3 text-primary" />
        </span>
        <Chancela v-else :nome="previa.nome" :rotulo="previa.rotulo" :url="previa.url" class="opacity-90" />
        <span
          v-if="rotuloDaPrevia && !previa.inserida"
          class="absolute whitespace-nowrap rounded bg-primary px-1.5 py-0.5 font-sans text-[10px] font-medium text-inverted shadow-sm"
          :class="[caixa.rotuloEmCima ? 'bottom-full mb-2' : 'top-full mt-2', rotuloNoLado[lado(previa.canto)]]"
        >{{ rotuloDaPrevia }}</span>
      </div>
    </Transition>
  </div>
</template>
