<script setup lang="ts">
/**
 * A imagem da chancela, desenhada para o protótipo (dado fictício).
 *
 * No produto é uma imagem PNG ou JPEG: a do membro (Gestão de Membros, `custom_seal`) ou, a partir da rodada 9, uma
 * chancela do cadastro do workspace (Configurações › Chancelas). Aqui é um carimbo em SVG com o nome, para dar para
 * ver de quem é. Se a pessoa enviou uma imagem no
 * upload do protótipo, ela aparece no lugar.
 */
const props = defineProps<{
  /** Nome que vai no centro do carimbo. */
  nome: string
  /** Linha de cima do carimbo. */
  rotulo?: string
  /** Imagem enviada no upload (URL local do navegador). */
  url?: string | null
}>()

const id = useId()
const iniciais = computed(() => props.nome.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase())
</script>

<template>
  <img v-if="url" :src="url" alt="" class="size-full object-contain">
  <svg v-else viewBox="0 0 100 100" class="size-full text-[#1d4ed8]" role="img" :aria-label="nome">
    <defs>
      <path :id="`arco-${id}`" d="M 50 50 m -36 0 a 36 36 0 1 1 72 0 a 36 36 0 1 1 -72 0" />
    </defs>
    <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="3" />
    <circle cx="50" cy="50" r="29" fill="none" stroke="currentColor" stroke-width="1.5" />
    <text font-size="8.5" font-weight="700" letter-spacing="1.2" fill="currentColor">
      <textPath :href="`#arco-${id}`" startOffset="2%">{{ (rotulo ?? 'JURÍDICO AURORA · CHANCELA').toUpperCase() }} ·</textPath>
    </text>
    <text x="50" y="55" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor">{{ iniciais }}</text>
  </svg>
</template>
