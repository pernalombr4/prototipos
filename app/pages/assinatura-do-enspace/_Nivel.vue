<script setup lang="ts">
/**
 * PROPOSTA: o nível jurídico que a combinação escolhida atinge, nos 3 degraus da Lei 14.063. O degrau atual fica
 * aceso; o mínimo do tipo de documento ganha o marcador. Nenhum concorrente mostra isso a quem envia.
 */
import type { Nivel } from './mocks'
import { iconeDoNivel } from './cores'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, nivel: Nivel, minimo?: Nivel, compacto?: boolean }>()
const textoDoNivel: Record<Nivel, string> = { simples: 'text-warning', avancada: 'text-success', qualificada: 'text-info' }
const degraus: Nivel[] = ['simples', 'avancada', 'qualificada']
const ordem = (n: Nivel) => degraus.indexOf(n)
const abaixo = computed(() => props.minimo && ordem(props.nivel) < ordem(props.minimo))
</script>

<template>
  <div class="@container space-y-2">
    <div class="flex gap-1 rounded-lg bg-elevated/60 p-1" role="img" :aria-label="`${t.novo.nivel}: ${t.niveis[nivel]!.nome}`">
      <div
        v-for="d in degraus"
        :key="d"
        :title="t.niveis[d]!.nome"
        class="relative flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-[background-color,color,box-shadow] duration-200"
        :class="[d === nivel ? 'min-w-0 flex-1' : 'shrink-0 @md:flex-1', d === nivel ? (abaixo ? 'bg-error/10 text-error ring-1 ring-error/40' : ['bg-default shadow-sm ring-1 ring-default', textoDoNivel[d]]) : 'text-dimmed']"
      >
        <UIcon :name="iconeDoNivel[d]" class="size-3.5 shrink-0" />
        <span class="truncate" :class="d !== nivel && 'hidden @md:inline'">{{ t.niveis[d]!.nome }}</span>
        <span v-if="minimo === d && d !== nivel" class="absolute -top-1 right-1 size-1.5 rounded-full bg-warning" />
      </div>
    </div>
    <p v-if="!compacto" class="text-xs text-muted">{{ t.niveis[nivel]!.desc }}</p>
  </div>
</template>
