<script setup lang="ts">
/**
 * PROPOSTA. A aba "Onde é usada" da base: os agentes de IA e os fluxos do Spaceflow que a usam, com o que cada um
 * faz nela.
 * Foi a porta escolhida para o Spaceflow entrar no protótipo: "Abrir no Spaceflow" leva ao editor do fluxo.
 */
import type { Base } from './mocks'
import { usos } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, base: Base, podeAdministrar: boolean, estado?: string }>()
const emit = defineEmits<{ abrirFluxo: [id: number] }>()
const toast = useToast()

const semDados = computed(() => props.estado === 'vazio' || props.estado === 'primeiro')
const agentesDaBase = computed(() => semDados.value ? [] : usos.value.filter(u => u.baseId === props.base.id && u.tipo === 'agente'))
const fluxosDaBase = computed(() => semDados.value ? [] : usos.value.filter(u => u.baseId === props.base.id && u.tipo === 'fluxo'))

function abrirAgente(nome: string) {
  toast.add({ title: props.t.uso.agenteAbre(nome), color: 'neutral', icon: 'i-lucide-bot' })
}

</script>

<template>
  <div class="min-h-0 flex-1 overflow-auto px-4 py-4">
    <div class="grid gap-4 lg:grid-cols-2">
      <section class="flex flex-col gap-3 rounded-lg border border-default p-4">
        <header class="flex items-start justify-between gap-3">
          <div>
            <h2 class="flex items-center gap-2 font-semibold text-highlighted"><UIcon name="i-lucide-bot" class="size-4 text-primary" />{{ t.uso.agentesTitulo }}</h2>
            <p class="mt-0.5 text-sm text-muted">{{ t.uso.agentesTexto }}</p>
          </div>
        </header>
        <div v-if="estado === 'carregando'" class="flex flex-col gap-4 py-1.5" aria-busy="true">
          <div v-for="i in 3" :key="i" class="flex items-center gap-3">
            <USkeleton class="size-8 shrink-0 rounded-full" />
            <div class="flex flex-1 flex-col gap-1.5"><USkeleton class="h-4 w-44" /><USkeleton class="h-3 w-24" /></div>
            <USkeleton class="h-6 w-24" />
          </div>
        </div>
        <TransitionGroup v-else tag="ul" class="flex flex-col divide-y divide-default" enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
          <li v-for="u in agentesDaBase" :key="u.id" class="flex items-center gap-3 py-2.5">
            <UAvatar icon="i-lucide-bot" size="sm" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium text-highlighted">{{ u.nome }}</p>
              <p class="flex flex-wrap gap-1 pt-1">
                <UBadge v-for="o in u.operacoes" :key="o" :label="t.uso.operacoes[o]" color="neutral" variant="soft" size="sm" />
              </p>
            </div>
            <UButton :label="t.uso.abrirAgente" icon="i-lucide-arrow-up-right" size="xs" color="neutral" variant="outline" @click="abrirAgente(u.nome)" />
          </li>
        </TransitionGroup>
        <p v-if="!agentesDaBase.length && estado !== 'carregando'" class="text-sm text-muted">{{ estado === 'primeiro' ? t.estados.usoPrimeiroAgentes : t.uso.nenhumAgente }}</p>
      </section>

      <section class="flex flex-col gap-3 rounded-lg border border-default p-4">
        <header>
          <h2 class="flex items-center gap-2 font-semibold text-highlighted"><UIcon name="i-lucide-network" class="size-4 text-primary" />{{ t.uso.fluxosTitulo }}</h2>
          <p class="mt-0.5 text-sm text-muted">{{ t.uso.fluxosTexto }}</p>
        </header>
        <div v-if="estado === 'carregando'" class="flex flex-col gap-4 py-1.5" aria-busy="true">
          <div v-for="i in 3" :key="i" class="flex items-center gap-3">
            <USkeleton class="size-8 shrink-0 rounded-full" />
            <div class="flex flex-1 flex-col gap-1.5"><USkeleton class="h-4 w-44" /><USkeleton class="h-3 w-24" /></div>
            <USkeleton class="h-6 w-24" />
          </div>
        </div>
        <ul v-else class="flex flex-col divide-y divide-default">
          <li v-for="u in fluxosDaBase" :key="u.id" class="flex items-center gap-3 py-2.5">
            <span class="flex size-8 shrink-0 items-center justify-center rounded-md bg-elevated text-primary"><UIcon name="i-lucide-workflow" class="size-4" /></span>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium text-highlighted">{{ t.fluxos[u.fluxoId!] ?? u.nome }}</p>
              <p class="flex flex-wrap gap-1 pt-1">
                <UBadge v-for="o in u.operacoes" :key="o" :label="t.uso.operacoes[o]" color="neutral" variant="soft" size="sm" />
              </p>
            </div>
            <UButton :label="t.uso.abrirFluxo" icon="i-lucide-arrow-up-right" size="xs" color="neutral" variant="outline" @click="emit('abrirFluxo', u.fluxoId!)" />
          </li>
        </ul>
        <template v-if="!fluxosDaBase.length && estado !== 'carregando'">
          <p class="text-sm text-muted">{{ estado === 'primeiro' ? t.estados.usoPrimeiroFluxos : t.uso.nenhumFluxo }}</p>
          <UButton v-if="estado === 'primeiro'" :label="t.estados.abrirSpaceflow" icon="i-lucide-arrow-up-right" size="xs" color="neutral" variant="outline" class="self-start" @click="emit('abrirFluxo', 701)" />
        </template>
      </section>

    </div>
  </div>
</template>
