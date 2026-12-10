<script setup lang="ts">
/**
 * O logo do provedor. Os 5 externos usam o logo do protótipo do módulo; a Assinatura ENSPACE usa o logotipo do ENSPACE
 * da tela de Acesso Externo, com o ícone de assinatura do menu do módulo.
 */
import type { ProvedorId } from './mocks'
import { provedorPorId } from './mocks'
import Logo from '../modulo-de-assinaturas/_Logo.vue'
import logoEnspace from '../formulario-anonimo/enspace.svg'

const props = withDefaults(defineProps<{ id: ProvedorId, tamanho?: 'sm' | 'md' | 'lg', comNome?: boolean }>(), { tamanho: 'md', comNome: false })
const nome = computed(() => provedorPorId.get(props.id)!.nome)
const altura = { sm: 'h-3', md: 'h-4', lg: 'h-5' } as const
const icone = { sm: 'size-4', md: 'size-5', lg: 'size-7' } as const
</script>

<template>
  <span v-if="id === 'enspace'" class="inline-flex shrink-0 items-center gap-1.5" :title="nome">
    <span class="flex items-center justify-center rounded-md bg-primary/10 p-0.5 text-primary"><UIcon name="i-lucide-signature" :class="icone[tamanho]" /></span>
    <img :src="logoEnspace" alt="ENSPACE" class="w-auto invert dark:invert-0" :class="altura[tamanho]" draggable="false">
  </span>
  <span v-else class="inline-flex items-center gap-2">
    <Logo :app="id" :nome="nome" :tamanho="tamanho" />
    <span v-if="comNome" class="text-sm text-toned">{{ nome }}</span>
  </span>
</template>
