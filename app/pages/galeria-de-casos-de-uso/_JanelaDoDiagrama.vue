<script setup lang="ts">
import DiagramaDaEstrutura from './_DiagramaDaEstrutura.vue'
import type { CategoriaDoDiagrama } from './diagrama'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  titulo: string
  descricao: string
  categorias: CategoriaDoDiagrama[]
  estado?: 'pronto' | 'carregando' | 'erro'
}>()
const emit = defineEmits<{ tentarDeNovo: [] }>()
const aberta = defineModel<boolean>('open', { default: false })
</script>

<template>
  <UModal
    v-model:open="aberta"
    fullscreen
    :title="props.titulo"
    :description="props.descricao"
    :close="{ 'aria-label': props.t.fechar }"
    :ui="{ body: 'flex min-h-0 flex-1 flex-col p-0 sm:p-0' }"
  >
    <template #body>
      <DiagramaDaEstrutura
        :t="props.t"
        :categorias="props.categorias"
        :estado="props.estado ?? 'pronto'"
        tela-cheia
        class="min-h-0 flex-1"
        @tentar-de-novo="emit('tentarDeNovo')"
      />
    </template>
  </UModal>
</template>
