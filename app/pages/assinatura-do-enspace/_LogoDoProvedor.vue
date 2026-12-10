<script setup lang="ts">
/**
 * O logo do provedor. Os 5 externos usam o logo do protótipo do módulo; a EnspaceSign usa o nome escrito,
 * com o ícone de assinatura do menu do módulo.
 */
import type { ProvedorId } from './mocks'
import { provedorPorId } from './mocks'
import Logo from '../modulo-de-assinaturas/_Logo.vue'

const props = withDefaults(defineProps<{ id: ProvedorId, tamanho?: 'sm' | 'md' | 'lg', comNome?: boolean }>(), { tamanho: 'md', comNome: false })
const nome = computed(() => provedorPorId.get(props.id)!.nome)
const texto = { sm: 'text-xs', md: 'text-sm', lg: 'text-lg' } as const
const icone = { sm: 'size-4', md: 'size-5', lg: 'size-7' } as const
</script>

<template>
  <span v-if="id === 'enspace'" class="inline-flex shrink-0 items-center gap-1.5" :title="nome">
    <span class="flex items-center justify-center rounded-md bg-primary/10 p-0.5 text-primary"><UIcon name="i-lucide-signature" :class="icone[tamanho]" /></span>
    <span class="font-semibold tracking-tight text-highlighted" :class="texto[tamanho]">Enspace<span class="text-primary">Sign</span></span>
  </span>
  <span v-else class="inline-flex items-center gap-2">
    <Logo :app="id" :nome="nome" :tamanho="tamanho" />
    <span v-if="comNome" class="text-sm text-toned">{{ nome }}</span>
  </span>
</template>
