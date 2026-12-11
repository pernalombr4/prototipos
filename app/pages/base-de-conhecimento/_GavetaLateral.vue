<script setup lang="ts">
/**
 * NADA AQUI É PROPOSTA. A gaveta das listas, copiada da gaveta redimensionável do produto (en-space e en-admin,
 * develop, 2026-12-09): abre pela direita quando se clica na linha, sem cabeçalho próprio, com a alça na borda
 * esquerda para arrastar a largura. Dentro vai o mesmo conteúdo da tela dedicada do objeto.
 */
const props = withDefaults(defineProps<{ rotuloAlca: string, larguraInicial?: number, larguraMinima?: number, larguraMaxima?: number }>(), {
  larguraInicial: 700,
  larguraMinima: 400,
  larguraMaxima: 1400,
})
const aberta = defineModel<boolean>('open', { default: false })

const largura = ref(props.larguraInicial)
let inicioX = 0
let inicioLargura = 0

function mover(e: PointerEvent) {
  const limite = Math.min(props.larguraMaxima, window.innerWidth - 80)
  largura.value = Math.min(Math.max(inicioLargura + inicioX - e.clientX, props.larguraMinima), limite)
}

function soltar() {
  document.body.style.cursor = ''
  document.body.style.userSelect = ''
  window.removeEventListener('pointermove', mover)
  window.removeEventListener('pointerup', soltar)
}

function arrastar(e: PointerEvent) {
  inicioX = e.clientX
  inicioLargura = largura.value
  document.body.style.cursor = 'ew-resize'
  document.body.style.userSelect = 'none'
  window.addEventListener('pointermove', mover)
  window.addEventListener('pointerup', soltar)
}

onBeforeUnmount(soltar)
</script>

<template>
  <UDrawer v-model:open="aberta" direction="right" :handle="false" :handle-only="true">
    <template #content>
      <div class="relative flex h-full max-w-[calc(100vw-5rem)]" :style="{ width: `${largura}px` }">
        <div class="group absolute inset-y-0 left-0 z-50 w-1 cursor-ew-resize transition-colors hover:bg-primary" :aria-label="rotuloAlca" role="separator" @pointerdown.prevent="arrastar">
          <div class="absolute inset-y-0 left-0 w-4 -translate-x-1.5" />
          <div class="absolute left-0 top-1/2 h-12 w-1 -translate-y-1/2 rounded-full bg-accented transition-colors group-hover:bg-primary" />
        </div>
        <div class="min-w-0 flex-1 overflow-auto pl-1">
          <slot />
        </div>
      </div>
    </template>
  </UDrawer>
</template>
