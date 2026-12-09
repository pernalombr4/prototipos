<script setup lang="ts">
/**
 * PROPOSTA. O tour "Como funciona", no padrão do tour da integração de assinatura do develop: um balão que anda pelos
 * pedaços da tela (`data-tour`), com "Passo X de N", Voltar, Pular tour e Próximo, e uma legenda quando o passo explica
 * estados. Feito com o `useTour` do Nuxt UI, como o tour do produto.
 */
import type { Textos } from './textos'

export interface PassoDoTour { alvo: string | null, titulo: string, texto: string, legenda?: string[] }

const props = defineProps<{ t: Textos, passos: PassoDoTour[] }>()
const aberto = defineModel<boolean>('open', { default: false })

const tour = useTour(() => props.passos.map(p => ({ ...p, target: p.alvo ? () => document.querySelector(`[data-tour="${p.alvo}"]`) : null })))

watch(aberto, (a) => {
  if (a) tour.start(0)
  else tour.finish()
})
watch(tour.open, (o) => { if (!o) aberto.value = false })

const passo = computed(() => tour.current.value as PassoDoTour | undefined)

function teclas(e: KeyboardEvent) {
  if (!tour.open.value) return
  if (e.key === 'ArrowRight' && tour.hasNext.value) tour.next()
  if (e.key === 'ArrowLeft' && tour.hasPrev.value) tour.prev()
}
onMounted(() => window.addEventListener('keydown', teclas))
onBeforeUnmount(() => window.removeEventListener('keydown', teclas))
</script>

<template>
  <UPopover
    :open="tour.open.value"
    :reference="tour.reference.value"
    :content="{ side: 'bottom', align: 'center', sideOffset: 10 }"
    :ui="{ content: 'w-96 max-w-[calc(100vw-2rem)]' }"
    @update:open="(o: boolean) => { if (!o) tour.finish() }"
  >
    <template #content>
      <div v-if="passo" class="flex flex-col gap-3 p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs text-muted">{{ t.tour.passo(tour.index.value + 1, tour.total.value) }}</span>
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.detalhe.fechar" @click="tour.finish()" />
        </div>
        <UProgress :model-value="tour.index.value + 1" :max="tour.total.value" size="xs" />
        <h3 class="text-sm font-semibold text-highlighted">{{ passo.titulo }}</h3>
        <p class="text-sm text-default">{{ passo.texto }}</p>
        <ul v-if="passo.legenda" class="flex flex-col gap-1.5 rounded-md bg-elevated/60 p-3">
          <li v-for="l in passo.legenda" :key="l" class="text-xs text-muted">{{ l }}</li>
        </ul>
        <div class="flex items-center justify-between gap-2 pt-1">
          <UButton :label="t.tour.pular" color="neutral" variant="ghost" size="sm" @click="tour.finish()" />
          <div class="flex gap-2">
            <UButton v-if="tour.hasPrev.value" :label="t.tour.voltar" color="neutral" variant="outline" size="sm" @click="tour.prev()" />
            <UButton
              :label="tour.hasNext.value ? t.tour.proximo : t.tour.concluir"
              :trailing-icon="tour.hasNext.value ? 'i-lucide-arrow-right' : 'i-lucide-check'"
              size="sm"
              @click="tour.hasNext.value ? tour.next() : tour.finish()"
            />
          </div>
        </div>
        <p class="text-center text-xs text-dimmed">{{ t.tour.teclas }}</p>
      </div>
    </template>
  </UPopover>
</template>
