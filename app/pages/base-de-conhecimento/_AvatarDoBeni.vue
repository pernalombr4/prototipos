<script setup lang="ts">
/**
 * NADA AQUI É PROPOSTA. O BENI do produto (@be-enlighten/beni-avatar), no tema padrão. O componente desenha em
 * 160 px e não tem prop de tamanho: o contêiner reduz, como no protótipo ia-no-campo-html.
 */
import { Beni } from '@be-enlighten/beni-avatar'
import '@be-enlighten/beni-avatar/style.css'

const props = withDefaults(defineProps<{ tamanho?: 'xs' | 'sm' | 'md' | 'lg', estado?: 'idle' | 'working' | 'speaking' | 'celebrate' }>(), { tamanho: 'sm', estado: 'idle' })
const classe = computed(() => ({ xs: 'size-4', sm: 'size-5', md: 'size-7', lg: 'size-14' })[props.tamanho])
</script>

<template>
  <span class="inline-flex shrink-0 items-center justify-center overflow-visible [&>*]:size-full" :class="classe" aria-hidden="true">
    <Beni :state="estado" :eye-base-blink-interval="3500" :body-follow-mouse="false" />
  </span>
</template>
