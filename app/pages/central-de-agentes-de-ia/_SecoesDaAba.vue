<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): seções que abrem e fecham dentro de uma aba do cadastro.
 *
 * Correção da redatora em 2026-12-02: o cadastro tinha abas demais para tela
 * pequena. Ferramentas, Conhecimento e Skills viraram seções da aba Recursos;
 * Desempenho e Histórico, da aba Atividade. Cada seção mostra no cabeçalho o
 * resumo do que tem dentro, para a pessoa ver o todo sem abrir nada.
 */
export interface SecaoDaAba {
  value: string
  label: string
  icon: string
  resumo: string
}

defineProps<{ itens: SecaoDaAba[] }>()
const abertas = defineModel<string[]>({ default: () => [] })
</script>

<template>
  <UAccordion
    v-model="abertas"
    type="multiple"
    :items="itens"
    :ui="{
      root: 'space-y-3',
      item: 'rounded-lg border border-default px-4 last:border-b',
      trigger: 'py-3.5 gap-3',
      leadingIcon: 'size-5 text-muted',
      body: 'pb-5 pt-1',
    }"
  >
    <template #default="{ item }">
      <span :id="`secao-${item.value}`" class="flex min-w-0 flex-col items-start scroll-mt-16 text-left">
        <span class="text-base font-semibold text-highlighted">{{ item.label }}</span>
        <span class="truncate text-xs font-normal text-muted">{{ item.resumo }}</span>
      </span>
    </template>
    <template #body="{ item }">
      <slot :item="item" />
    </template>
  </UAccordion>
</template>
