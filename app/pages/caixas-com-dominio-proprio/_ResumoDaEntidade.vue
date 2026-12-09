<script setup lang="ts">
/**
 * NADA AQUI É PROPOSTA. O resumo da entidade na coluna da esquerda, copiado do produto (en-space e en-admin, develop,
 * 2026-12-09): o nome da entidade, o ícone, o título e o subtítulo, os selos, "Detalhes" com ícone, rótulo e valor
 * (o valor copia ao passar o mouse) e o menu ⋮ no canto. Recolhida, mostra só o ícone, os selos e os ícones dos detalhes.
 */
import type { DropdownMenuItem } from '@nuxt/ui'

export interface SeloDoResumo { rotulo: string, cor: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral', icone?: string, ajuda?: string }
export interface DetalheDoResumo { icone: string, rotulo: string, valor: string, copiar?: boolean }

const props = defineProps<{
  entidade: string
  icone: string
  corDoIcone?: string
  titulo: string
  subtitulo?: string
  selos: SeloDoResumo[]
  detalhes: DetalheDoResumo[]
  rotuloDetalhes: string
  acoes: DropdownMenuItem[][]
  rotuloAcoes: string
  rotuloCopiar: (rotulo: string) => string
  copiado: string
  recolhida?: boolean
}>()

const toast = useToast()
const copiou = ref<string | null>(null)

async function copiar(d: DetalheDoResumo) {
  try {
    await navigator.clipboard.writeText(d.valor)
  }
  catch {}
  copiou.value = d.rotulo
  toast.add({ title: props.copiado, color: 'success', icon: 'i-lucide-circle-check' })
  setTimeout(() => { copiou.value = null }, 1600)
}
</script>

<template>
  <div v-if="recolhida" class="flex h-full flex-col items-center gap-3 py-2">
    <span class="flex size-10 shrink-0 items-center justify-center rounded-full" :class="corDoIcone ?? 'bg-elevated text-muted'"><UIcon :name="icone" class="size-5" /></span>
    <div v-if="selos.length" class="flex flex-col items-center gap-2">
      <UTooltip v-for="s in selos" :key="s.rotulo" :text="s.rotulo">
        <UBadge :color="s.cor" variant="subtle" size="sm" :icon="s.icone ?? 'i-lucide-dot'" square :aria-label="s.rotulo" />
      </UTooltip>
    </div>
    <USeparator class="w-full" />
    <div class="flex flex-col items-center gap-5">
      <UTooltip v-for="d in detalhes" :key="d.rotulo" :text="`${d.rotulo}: ${d.valor}`">
        <UIcon :name="d.icone" class="size-4 text-muted" tabindex="0" :aria-label="`${d.rotulo}: ${d.valor}`" />
      </UTooltip>
    </div>
  </div>

  <div v-else class="flex h-full flex-col gap-4">
    <div class="relative flex flex-col items-center gap-3 pt-2 text-center" data-tour="entidade">
      <UDropdownMenu v-if="acoes.length" :items="acoes" :content="{ align: 'start' }">
        <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" class="absolute right-0 top-1" :aria-label="rotuloAcoes" />
      </UDropdownMenu>
      <h2 class="w-full text-start text-sm font-semibold text-highlighted">{{ entidade }}</h2>
      <USeparator />
      <span class="flex size-16 shrink-0 items-center justify-center rounded-full" :class="corDoIcone ?? 'bg-elevated text-muted'"><UIcon :name="icone" class="size-7" /></span>
      <div class="flex min-w-0 flex-col items-center gap-0.5">
        <p class="break-all text-base font-semibold text-highlighted">{{ titulo }}</p>
        <p v-if="subtitulo" class="break-all text-xs text-muted">{{ subtitulo }}</p>
      </div>
      <div v-if="selos.length" class="flex flex-wrap items-center justify-center gap-2">
        <template v-for="s in selos" :key="s.rotulo">
          <UTooltip v-if="s.ajuda" :text="s.ajuda">
            <UBadge :color="s.cor" variant="subtle" size="sm" :icon="s.icone" tabindex="0">{{ s.rotulo }}</UBadge>
          </UTooltip>
          <UBadge v-else :color="s.cor" variant="subtle" size="sm" :icon="s.icone">{{ s.rotulo }}</UBadge>
        </template>
      </div>
    </div>

    <USeparator />

    <div class="flex flex-col gap-3">
      <slot name="antes-dos-detalhes" />
      <h3 class="text-xs font-semibold uppercase tracking-wide text-highlighted">{{ rotuloDetalhes }}</h3>
      <div v-for="d in detalhes" :key="d.rotulo" class="group flex items-start gap-3">
        <UIcon :name="d.icone" class="mt-0.5 size-4 shrink-0 text-muted" />
        <div class="min-w-0 flex-1">
          <p class="text-xs text-muted">{{ d.rotulo }}</p>
          <div class="flex items-center gap-1.5">
            <p class="truncate text-sm font-medium text-highlighted" :title="d.valor">{{ d.valor }}</p>
            <UButton
              v-if="d.copiar"
              :icon="copiou === d.rotulo ? 'i-lucide-check' : 'i-lucide-copy'"
              color="neutral"
              variant="ghost"
              size="xs"
              square
              class="shrink-0 opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
              :aria-label="rotuloCopiar(d.rotulo)"
              @click="copiar(d)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
