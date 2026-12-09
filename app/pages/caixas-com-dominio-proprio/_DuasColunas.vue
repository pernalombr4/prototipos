<script setup lang="ts">
/**
 * NADA AQUI É PROPOSTA. As 2 colunas da tela de um objeto, copiadas do produto (en-space e en-admin, develop,
 * 2026-12-09): à esquerda o resumo da entidade, que se arrasta para alargar e recolhe a 56 px; à direita o conteúdo.
 * A mesma montagem vale para a tela dedicada e para a gaveta da lista.
 */
const props = withDefaults(defineProps<{ rotuloRecolher: string, rotuloExpandir: string, recolhida?: boolean, larguraInicial?: number }>(), {
  recolhida: false,
  larguraInicial: 320,
})

const MINIMA = 200
const MAXIMA = 600
const RECOLHIDA = 56

const recolhido = ref(props.recolhida)
const largura = ref(props.larguraInicial)
const arrastando = ref(false)
const efetiva = computed(() => recolhido.value ? RECOLHIDA : largura.value)

let inicioX = 0
let inicioLargura = 0

function mover(e: PointerEvent) {
  const bruta = inicioLargura + e.clientX - inicioX
  if (bruta < MINIMA - 30) {
    recolhido.value = true
    return
  }
  recolhido.value = false
  largura.value = Math.min(Math.max(bruta, MINIMA), MAXIMA)
}

function soltar() {
  arrastando.value = false
  window.removeEventListener('pointermove', mover)
  window.removeEventListener('pointerup', soltar)
}

function arrastar(e: PointerEvent) {
  if (e.button !== 0) return
  arrastando.value = true
  inicioX = e.clientX
  inicioLargura = recolhido.value ? MINIMA : largura.value
  window.addEventListener('pointermove', mover)
  window.addEventListener('pointerup', soltar)
}

onBeforeUnmount(soltar)
</script>

<template>
  <div class="relative flex h-full min-h-0 py-2 pl-3">
    <div class="shrink-0 overflow-y-auto overflow-x-hidden" :class="arrastando ? '' : 'transition-[width] duration-200'" :style="{ width: `${efetiva}px` }">
      <slot name="lateral" :recolhida="recolhido" />
    </div>

    <div class="group relative ml-2 flex w-4 shrink-0 cursor-col-resize touch-none select-none items-center justify-center py-4 lg:w-6" @pointerdown.stop="arrastar">
      <div class="h-full w-0.5 rounded-full transition-colors" :class="arrastando ? 'bg-primary/50' : 'bg-elevated group-hover:bg-primary/50'" />
      <UTooltip :text="recolhido ? rotuloExpandir : rotuloRecolher">
        <UButton
          :icon="recolhido ? 'i-lucide-chevrons-right' : 'i-lucide-chevrons-left'"
          color="neutral"
          variant="outline"
          size="xs"
          class="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-default"
          :aria-label="recolhido ? rotuloExpandir : rotuloRecolher"
          @pointerdown.stop
          @click="recolhido = !recolhido"
        />
      </UTooltip>
    </div>

    <div class="h-full min-w-0 flex-1 overflow-auto p-4">
      <slot />
    </div>
  </div>
</template>
