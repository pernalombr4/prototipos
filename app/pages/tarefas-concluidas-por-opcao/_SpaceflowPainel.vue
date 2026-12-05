<script setup lang="ts">
/**
 * Cópia do develop via protótipo `nos-de-dados-do-spaceflow` (`_PainelDoNo.vue`, moldura do develop), em 2026-12-05.
 * NADA AQUI É PROPOSTA.
 *
 * O painel do nó: título com ícone, ENTRADA à esquerda, SAÍDA à direita e o rodapé Modificado, Cancelar e Salvar e
 * fechar. O corpo vem do nó pelo slot.
 * Ficou de fora o que era proposta do vizinho: os grupos "Data e hora" e "Funções" na ENTRADA e o clique que copia a
 * variável. A ENTRADA lista os nós anteriores e os campos, como no develop.
 */
import type { GrupoDeEntrada } from './mocksSpaceflow'
import type { Textos } from './textosSpaceflow'

const props = defineProps<{
  t: Textos
  titulo: string
  icone: string
  entradas: GrupoDeEntrada[]
  variaveisDeSaida: { nome: string, icone: string }[]
}>()
const emit = defineEmits<{ cancelar: [] }>()

const aberto = defineModel<boolean>('open', { default: false })
const modificado = ref(false)
const salvando = ref(false)
const painel = ref<'nenhum' | 'entrada' | 'saida'>('nenhum')
watch(aberto, (a) => {
  if (a) {
    painel.value = 'nenhum'
    modificado.value = false
  }
})

function marcarModificado() { modificado.value = true }
defineExpose({ marcarModificado })

function cancelar() {
  emit('cancelar')
  aberto.value = false
}
function salvar() {
  salvando.value = true
  setTimeout(() => {
    salvando.value = false
    aberto.value = false
  }, 600)
}

/* ---------- ENTRADA ---------- */
const filtro = ref('')
const grupos = computed(() => {
  const f = filtro.value.trim().toLowerCase()
  if (!f) return props.entradas
  return props.entradas
    .map(g => ({ ...g, itens: g.itens.filter(i => i.nome.toLowerCase().includes(f) || i.chave.toLowerCase().includes(f)) }))
    .filter(g => g.itens.length)
})
function arrastar(e: DragEvent, texto: string) {
  e.dataTransfer?.setData('text/plain', texto)
}
</script>

<template>
  <UModal
    v-model:open="aberto"
    :dismissible="!modificado"
    :ui="{ content: 'max-w-none w-auto bg-transparent shadow-none ring-0 divide-y-0 overflow-visible' }"
  >
    <template #content>
      <div class="flex items-center">
        <div class="relative z-10 flex max-h-[min(90dvh,860px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-default bg-default shadow-xl sm:w-[640px]">
          <!-- Cabeçalho (moldura do develop) -->
          <div class="flex items-center gap-2 border-b border-default px-5 py-4">
            <UIcon :name="icone" class="size-4 text-muted" />
            <h2 class="flex-1 text-base font-semibold text-highlighted">{{ titulo }}</h2>
            <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="t.modal.fechar" @click="aberto = false" />
          </div>

          <!-- Corpo: o nó -->
          <div class="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5" @input="marcarModificado" @change="marcarModificado">
            <slot />
          </div>

          <!-- Rodapé (cópia do develop) -->
          <div class="flex items-center gap-2 border-t border-default px-5 py-3">
            <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <span v-if="modificado" class="flex items-center gap-1.5 text-xs text-warning">
                <span class="size-1.5 rounded-full bg-warning" />{{ t.modal.modificado }}
              </span>
            </Transition>
            <span class="flex-1" />
            <template v-if="modificado">
              <UButton :label="t.modal.cancelar" color="neutral" variant="outline" @click="cancelar" />
              <UButton :label="t.modal.salvarEFechar" icon="i-lucide-check" :loading="salvando" @click="salvar" />
            </template>
            <UButton v-else :label="t.modal.fechar" @click="aberto = false" />
          </div>
        </div>

        <!-- ENTRADA, à esquerda (moldura do develop) -->
        <button
          v-if="painel !== 'entrada'"
          type="button"
          class="order-first -mr-2 hidden h-64 w-12 items-center justify-center rounded-l-xl border border-r-0 border-default bg-default/80 transition-colors hover:bg-elevated sm:flex"
          :aria-label="t.modal.variaveisDeEntrada"
          @click="painel = 'entrada'"
        >
          <span class="flex rotate-180 items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary [writing-mode:vertical-rl]">{{ t.modal.entrada }}</span>
        </button>
        <section
          v-else
          class="order-first -mr-1 hidden max-h-[min(80dvh,680px)] w-80 flex-col overflow-hidden rounded-l-xl border border-r-0 border-default bg-default shadow-lg sm:flex"
          :aria-label="t.modal.variaveisDeEntrada"
        >
          <div class="flex items-center gap-2 border-b border-default px-3 py-3">
            <span class="flex size-7 items-center justify-center rounded-md bg-elevated text-primary"><UIcon name="i-lucide-arrow-right-to-line" class="size-4" /></span>
            <h3 class="flex-1 text-sm font-semibold text-highlighted">{{ t.modal.variaveisDeEntrada }}</h3>
            <UButton icon="i-lucide-panel-left-close" color="neutral" variant="ghost" size="xs" :aria-label="t.modal.recolher" @click="painel = 'nenhum'" />
          </div>
          <div class="space-y-2 px-3 pt-3">
            <p class="text-xs text-muted">{{ t.modal.arrasteAsVariaveis }}</p>
            <UInput v-model="filtro" icon="i-lucide-search" :placeholder="t.modal.filtrar" size="sm" class="w-full" />
          </div>
          <div class="min-h-0 flex-1 space-y-3 overflow-y-auto px-2 pb-3 pt-3 text-sm">
            <div v-for="(g, gi) in grupos" :key="g.titulo" class="space-y-0.5" :style="{ animation: `entrada .3s ease-out ${gi * 50}ms backwards` }">
              <p class="flex items-center gap-1 px-1 text-default">
                <UIcon name="i-lucide-chevron-down" class="size-3.5 text-muted" />
                <span class="font-medium">{{ g.titulo }}</span>
              </p>
              <template v-for="item in g.itens" :key="item.chave">
                <div
                  draggable="true"
                  class="flex w-full cursor-grab items-center gap-1.5 rounded py-1 pl-6 pr-2 text-left text-default transition-colors hover:bg-elevated active:cursor-grabbing"
                  :title="item.chave"
                  @dragstart="arrastar($event, item.chave)"
                >
                  <UIcon :name="item.icone" class="size-3.5 shrink-0 text-primary" />
                  <span class="truncate">{{ item.nome }}</span>
                </div>
                <p v-for="f in item.filhos ?? []" :key="f" class="truncate py-0.5 pl-11 pr-2 text-xs text-muted">{{ f }}</p>
              </template>
            </div>
          </div>
        </section>

        <!-- SAÍDA, à direita (moldura do develop) -->
        <button
          v-if="painel !== 'saida'"
          type="button"
          class="-ml-2 hidden h-64 w-12 items-center justify-center rounded-r-xl border border-l-0 border-default bg-default/80 transition-colors hover:bg-elevated sm:flex"
          :aria-label="t.modal.variaveisDeSaida"
          @click="painel = 'saida'"
        >
          <span class="flex rotate-180 items-center gap-2 text-xs font-semibold tracking-[0.2em] text-success [writing-mode:vertical-rl]">{{ t.modal.saida }}</span>
        </button>
        <section
          v-else
          class="-ml-1 hidden max-h-[min(70dvh,560px)] w-72 flex-col overflow-hidden rounded-r-xl border border-l-0 border-default bg-default shadow-lg sm:flex"
          :aria-label="t.modal.variaveisDeSaida"
        >
          <div class="flex items-center gap-2 border-b border-default px-3 py-3">
            <span class="flex size-7 items-center justify-center rounded-md bg-elevated text-success"><UIcon name="i-lucide-arrow-right-from-line" class="size-4" /></span>
            <h3 class="flex-1 text-sm font-semibold text-highlighted">{{ t.modal.variaveisDeSaida }}</h3>
            <UButton icon="i-lucide-panel-right-close" color="neutral" variant="ghost" size="xs" :aria-label="t.modal.recolher" @click="painel = 'nenhum'" />
          </div>
          <div class="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3 text-sm">
            <div v-for="x in variaveisDeSaida" :key="x.nome" class="flex items-center gap-1.5 rounded py-1 pl-1 pr-2">
              <UIcon :name="x.icone" class="size-3.5 shrink-0 text-muted" />
              <span class="flex-1 truncate">{{ x.nome }}</span>
            </div>
          </div>
        </section>
      </div>
    </template>
  </UModal>
</template>
