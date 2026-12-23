<script setup lang="ts">
/**
 * O dropdown dos modais do Spaceflow na proposta: USelect com o "?" de cada opção no fim da linha
 * (padrão do protótipo no-de-atraso, aprovado pela redatora: dropdown em vez de cartões).
 * `bloqueio`: a opção aparece desligada, com cadeado, e o motivo aparece ao passar o mouse em qualquer ponto da linha.
 * Sem o ✓, que empurrava o "?", e com a opção escolhida em fundo e semibold.
 */
const props = defineProps<{
  items: { value: string | number, label: string, ajuda?: string, bloqueio?: string }[]
  placeholder?: string
  disabled?: boolean
  /** Rótulo do "?" para leitor de tela. */
  rotuloDaAjuda: string
  invalido?: boolean
}>()

const valor = defineModel<string | number | null | undefined>()
const opcoes = computed(() => props.items.map(i => ({ ...i, disabled: !!i.bloqueio })))

const ui = {
  itemTrailingIcon: 'hidden',
  item: 'data-[state=checked]:font-semibold data-[state=checked]:text-highlighted data-[state=checked]:before:bg-elevated',
}
</script>

<template>
  <USelect
    v-model="valor as any"
    :items="opcoes"
    :placeholder="placeholder"
    :disabled="disabled"
    :color="invalido ? 'error' : undefined"
    :highlight="invalido"
    :ui="ui"
    class="w-full"
  >
    <template #item-trailing="{ item }">
      <UTooltip
        v-if="(item as any).bloqueio"
        :text="(item as any).bloqueio"
        :content="{ side: 'right', sideOffset: 12 }"
        :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }"
      >
        <span class="absolute inset-0 flex items-center justify-end pe-2" data-bloqueio>
          <UIcon name="i-lucide-lock" class="size-4 text-muted" />
          <span class="sr-only">{{ (item as any).bloqueio }}</span>
        </span>
      </UTooltip>
      <UTooltip
        v-else-if="(item as any).ajuda"
        :text="(item as any).ajuda"
        :content="{ side: 'right', sideOffset: 12 }"
        :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }"
      >
        <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="rotuloDaAjuda" />
      </UTooltip>
    </template>
  </USelect>
</template>
