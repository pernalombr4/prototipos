<script setup lang="ts">
/**
 * PROPOSTA. A aba "Onde é usada" da base: os agentes de IA e os fluxos do Spaceflow que a usam, com o que cada um
 * faz nela, e a tabela de canais (a mesma operação na tela, no agente, no Spaceflow, na API e no MCP).
 * Foi a porta escolhida para o Spaceflow entrar no protótipo: "Abrir no Spaceflow" leva ao editor do fluxo.
 */
import type { Base } from './mocks'
import { usos } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, base: Base, podeAdministrar: boolean }>()
const emit = defineEmits<{ abrirFluxo: [id: number], ligarAgente: [] }>()
const toast = useToast()

const agentesDaBase = computed(() => usos.value.filter(u => u.baseId === props.base.id && u.tipo === 'agente'))
const fluxosDaBase = computed(() => usos.value.filter(u => u.baseId === props.base.id && u.tipo === 'fluxo'))

function desligar(id: number) {
  const u = usos.value.find(x => x.id === id)
  usos.value = usos.value.filter(x => x.id !== id)
  if (u) toast.add({ title: props.t.uso.desligado(u.nome), color: 'success', icon: 'i-lucide-unplug' })
}

type Celula = 'sim' | 'aprovacao' | 'nao'
const canais = ['tela', 'ia', 'spaceflow', 'api', 'mcp'] as const
const matriz: Record<keyof Textos['uso']['linhas'], Celula[]> = {
  criar: ['sim', 'sim', 'sim', 'sim', 'sim'],
  ler: ['sim', 'sim', 'sim', 'sim', 'sim'],
  buscar: ['sim', 'sim', 'sim', 'sim', 'sim'],
  atualizar: ['sim', 'aprovacao', 'sim', 'sim', 'sim'],
  arquivar: ['sim', 'aprovacao', 'sim', 'sim', 'sim'],
  excluir: ['sim', 'nao', 'nao', 'sim', 'nao'],
}
const iconeDa: Record<Celula, string> = { sim: 'i-lucide-check', aprovacao: 'i-lucide-user-check', nao: 'i-lucide-minus' }
const corDa: Record<Celula, string> = { sim: 'text-success', aprovacao: 'text-warning', nao: 'text-dimmed' }
</script>

<template>
  <div class="min-h-0 flex-1 overflow-auto px-4 py-4">
    <div class="grid max-w-6xl gap-4 lg:grid-cols-2">
      <section class="flex flex-col gap-3 rounded-lg border border-default p-4">
        <header class="flex items-start justify-between gap-3">
          <div>
            <h2 class="flex items-center gap-2 font-semibold text-highlighted"><UIcon name="i-lucide-bot" class="size-4 text-primary" />{{ t.uso.agentesTitulo }}</h2>
            <p class="mt-0.5 text-sm text-muted">{{ t.uso.agentesTexto }}</p>
          </div>
          <UButton v-if="podeAdministrar" :label="t.uso.ligarAgente" icon="i-lucide-plug" size="xs" color="neutral" variant="outline" class="shrink-0" @click="emit('ligarAgente')" />
        </header>
        <TransitionGroup tag="ul" class="flex flex-col divide-y divide-default" enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
          <li v-for="u in agentesDaBase" :key="u.id" class="flex items-center gap-3 py-2.5">
            <UAvatar icon="i-lucide-bot" size="sm" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium text-highlighted">{{ u.nome }}</p>
              <p class="flex flex-wrap gap-1 pt-1">
                <UBadge v-for="o in u.operacoes" :key="o" :label="t.uso.operacoes[o]" color="neutral" variant="soft" size="sm" />
              </p>
            </div>
            <UButton v-if="podeAdministrar" :label="t.uso.desligar" icon="i-lucide-unplug" size="xs" color="neutral" variant="ghost" @click="desligar(u.id)" />
          </li>
        </TransitionGroup>
        <p v-if="!agentesDaBase.length" class="text-sm text-muted">{{ t.uso.nenhumAgente }}</p>
      </section>

      <section class="flex flex-col gap-3 rounded-lg border border-default p-4">
        <header>
          <h2 class="flex items-center gap-2 font-semibold text-highlighted"><UIcon name="i-lucide-network" class="size-4 text-primary" />{{ t.uso.fluxosTitulo }}</h2>
          <p class="mt-0.5 text-sm text-muted">{{ t.uso.fluxosTexto }}</p>
        </header>
        <ul class="flex flex-col divide-y divide-default">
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
        <p v-if="!fluxosDaBase.length" class="text-sm text-muted">{{ t.uso.nenhumFluxo }}</p>
      </section>

      <section class="flex flex-col gap-3 rounded-lg border border-default p-4 lg:col-span-2">
        <header>
          <h2 class="flex items-center gap-2 font-semibold text-highlighted"><UIcon name="i-lucide-route" class="size-4 text-primary" />{{ t.uso.canaisTitulo }}</h2>
          <p class="mt-0.5 text-sm text-muted">{{ t.uso.canaisTexto }}</p>
        </header>
        <div class="overflow-x-auto rounded-md border border-default">
          <table class="w-full text-sm">
            <thead class="bg-elevated/40 text-xs text-muted">
              <tr>
                <th scope="col" class="px-3 py-2 text-left font-medium" />
                <th v-for="c in canais" :key="c" scope="col" class="px-3 py-2 text-center font-medium">{{ t.uso.canais[c] }}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-default">
              <tr v-for="(linha, chave) in matriz" :key="chave">
                <th scope="row" class="px-3 py-2 text-left font-normal text-default">{{ t.uso.linhas[chave] }}</th>
                <td v-for="(celula, i) in linha" :key="i" class="px-3 py-2 text-center">
                  <UTooltip :text="celula === 'aprovacao' ? t.uso.soComPermissao : undefined">
                    <UIcon :name="iconeDa[celula]" class="size-4" :class="corDa[celula]" :aria-label="celula === 'aprovacao' ? t.uso.soComPermissao : celula === 'sim' ? t.uso.canais[canais[i]!] : undefined" />
                  </UTooltip>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>
</template>
