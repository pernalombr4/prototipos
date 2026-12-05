<script setup lang="ts">
/**
 * A janela do Word para a web, só para dar o lugar onde o painel do plugin vive.
 *
 * ⚠️ NADA AQUI É PROPOSTA, e nada disto vai ao produto: a janela é do Microsoft Word. Ela foi desenhada a partir dos
 * prints do tutorial do Word Plugin na doc (`en-docs`, Word › Assistentes de IA e playbooks, prints do Tango, vistos
 * em 05/12/2026), em tons neutros e sem marca, para não copiar a identidade da Microsoft. A barra de título, as guias,
 * a régua de ferramentas e a barra de status só posicionam o documento e o painel.
 *
 * O que a proposta usa daqui: as páginas do documento, onde a prévia da chancela aparece (slot `pagina`).
 */
import type { Textos } from './textos'

defineProps<{
  t: Textos
  nome: string
  paginas: number
  palavras: number
  /** O painel está aberto à direita. */
  painelAberto: boolean
}>()

defineEmits<{ abrirPainel: [] }>()

/** Ícones da régua de ferramentas: só a forma, sem função. */
const ferramentas = ['i-lucide-undo-2', 'i-lucide-clipboard', 'i-lucide-paintbrush', null, 'i-lucide-bold', 'i-lucide-italic', 'i-lucide-underline', 'i-lucide-highlighter', 'i-lucide-baseline', null, 'i-lucide-list', 'i-lucide-list-ordered', 'i-lucide-indent-increase', 'i-lucide-align-left', 'i-lucide-table']
</script>

<template>
  <div class="flex h-full min-h-0 flex-col overflow-hidden rounded-lg border border-default bg-default shadow-sm">
    <!-- barra de título -->
    <div class="flex h-10 shrink-0 items-center gap-3 border-b border-default px-3">
      <UIcon name="i-lucide-grip" class="size-4 text-muted" :aria-label="t.word.aplicativos" />
      <UIcon name="i-lucide-file-text" class="size-4 text-info" />
      <span class="truncate text-sm text-highlighted">{{ nome }}</span>
      <UIcon name="i-lucide-cloud-check" class="size-4 shrink-0 text-success" :aria-label="t.word.salvo" />
      <div class="mx-auto hidden h-7 w-full max-w-md items-center gap-2 rounded-md bg-elevated px-3 text-xs text-muted lg:flex">
        <UIcon name="i-lucide-search" class="size-3.5" />
        <span class="truncate">{{ t.word.pesquisar }}</span>
      </div>
      <UIcon name="i-lucide-settings" class="ml-auto size-4 text-muted lg:ml-0" :aria-label="t.word.configuracoes" />
      <UAvatar text="RM" size="xs" />
    </div>

    <!-- guias -->
    <div class="flex h-8 shrink-0 items-center gap-4 overflow-hidden px-3 text-xs">
      <span
        v-for="(g, i) in t.word.guias"
        :key="g"
        class="whitespace-nowrap"
        :class="i === 1 ? 'border-b-2 border-info pb-0.5 font-medium text-highlighted' : 'text-toned'"
      >{{ g }}</span>
      <div class="ml-auto hidden items-center gap-2 xl:flex">
        <span class="rounded border border-default px-2 py-0.5 text-toned">{{ t.word.comentarios }}</span>
        <span class="rounded border border-default px-2 py-0.5 text-toned">{{ t.word.edicao }}</span>
        <span class="rounded bg-info px-2 py-0.5 text-inverted">{{ t.word.compartilhar }}</span>
      </div>
    </div>

    <!-- régua de ferramentas, com o grupo Enspace no fim -->
    <div class="mx-2 mb-2 flex h-9 shrink-0 items-center gap-2 overflow-hidden rounded-md bg-elevated px-2">
      <template v-for="(f, i) in ferramentas" :key="i">
        <span v-if="!f" class="h-5 w-px bg-accented" />
        <UIcon v-else :name="f" class="size-4 shrink-0 text-muted" />
      </template>
      <span class="hidden h-6 w-24 shrink-0 items-center rounded border border-default bg-default px-2 text-xs text-toned md:flex">{{ t.word.estilo }}</span>
      <span class="ml-auto h-5 w-px bg-accented" />
      <UButton
        :label="t.word.abrirPainel"
        icon="i-lucide-panel-right"
        size="xs"
        :color="painelAberto ? 'primary' : 'neutral'"
        :variant="painelAberto ? 'soft' : 'ghost'"
        class="shrink-0"
        @click="$emit('abrirPainel')"
      />
    </div>

    <!-- documento e painel -->
    <div class="flex min-h-0 flex-1">
      <div class="min-w-0 flex-1 overflow-auto bg-muted">
        <div class="flex flex-col items-center gap-6 px-4 py-6">
          <slot name="paginas" />
        </div>
      </div>
      <slot name="painel" />
    </div>

    <!-- barra de status -->
    <div class="flex h-6 shrink-0 items-center gap-4 border-t border-default px-3 text-[11px] text-muted">
      <span>{{ t.word.pagina(1, paginas) }}</span>
      <span>{{ t.word.palavras(palavras) }}</span>
      <span class="hidden sm:inline">{{ t.word.idioma }}</span>
      <span class="ml-auto">{{ t.word.zoom }}</span>
      <span class="hidden sm:inline">{{ t.word.ajustar }}</span>
    </div>
  </div>
</template>
