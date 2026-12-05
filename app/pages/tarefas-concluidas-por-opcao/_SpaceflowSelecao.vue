<script setup lang="ts">
/**
 * Cópia via protótipo `nos-de-dados-do-spaceflow` (`_SelecaoComAjuda.vue`), em 2026-12-05.
 *
 * Não é tela do develop: é o padrão de escolha aprovado pela redatora para os modais do Spaceflow (dropdown com o "?"
 * de cada opção no fim da linha, em vez de cartões grandes). Aqui só a seção PROPOSTA "Regras de tarefas" o usa.
 * Sem o ✓, que empurrava o "?", e com a opção escolhida em fundo e semibold.
 * A ajuda da opção escolhida fica escrita embaixo do campo: o "?" da lista só abre com o mouse.
 */
const props = defineProps<{
  items: { value: string | number, label: string, ajuda?: string, disabled?: boolean }[]
  placeholder?: string
  disabled?: boolean
  /** Rótulo do "?" para leitor de tela. */
  rotuloDaAjuda: string
  invalido?: boolean
  /** Nome do campo para leitor de tela, quando não há UFormField em volta. */
  rotulo?: string
}>()

const valor = defineModel<string | number | null | undefined>()
const ajudaDaEscolhida = computed(() => props.items.find(i => i.value === valor.value)?.ajuda)

const ui = {
  itemTrailingIcon: 'hidden',
  item: 'data-[state=checked]:font-semibold data-[state=checked]:text-highlighted data-[state=checked]:before:bg-elevated',
}
</script>

<template>
  <div class="w-full space-y-1">
    <USelect
      v-model="valor as any"
      :items="items"
      :placeholder="placeholder"
      :disabled="disabled"
      :color="invalido ? 'error' : undefined"
      :highlight="invalido"
      :ui="ui"
      :aria-label="rotulo"
      class="w-full"
    >
      <template #item-trailing="{ item }">
        <UTooltip
          v-if="(item as any).ajuda"
          :text="(item as any).ajuda"
          :content="{ side: 'right', sideOffset: 12 }"
          :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }"
        >
          <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="rotuloDaAjuda" />
        </UTooltip>
      </template>
    </USelect>
    <p v-if="ajudaDaEscolhida" class="text-xs text-muted">{{ ajudaDaEscolhida }}</p>
  </div>
</template>
