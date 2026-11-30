<script setup lang="ts">
/**
 * PROPOSTA (rodada 5): o editor da jornada, no modelo do "Cronograma de
 * trabalho" do ClickUp (Configurações, 30/11/2026): os dias de trabalho em
 * botões que ligam e desligam, um campo único de horas por dia e o resumo
 * "8h por dia · 40h por semana". Quem tem dias com horas diferentes liga
 * "Horas diferentes em cada dia" e digita só os dias de trabalho.
 * Serve ao padrão do workspace e à exceção de cada pessoa.
 */
import type { Jornada } from './mocks'
import { useTimesheet } from './estado'

const j = defineModel<Jornada>({ required: true })
const props = defineProps<{ pessoa?: string }>()
const { t } = useTimesheet()

const ativos = computed(() => j.value.map(h => h > 0))
const valoresAtivos = computed(() => j.value.filter(h => h > 0))
const diferentes = ref(new Set(valoresAtivos.value).size > 1)
const ultimaHora = ref(valoresAtivos.value[0] ?? 8)
const limitar = (v: unknown, min: number) => Math.max(min, Math.min(24, Number(v) || 0))

const horas = computed({
  get: () => valoresAtivos.value[0] ?? ultimaHora.value,
  set: (v: number) => {
    const n = limitar(v, 0.5)
    ultimaHora.value = n
    j.value = j.value.map(h => (h > 0 ? n : 0)) as Jornada
  },
})
function alternar(i: number) {
  const novo = [...j.value] as Jornada
  novo[i] = novo[i]! > 0 ? 0 : horas.value
  j.value = novo
}
function definir(i: number, v: unknown) {
  const novo = [...j.value] as Jornada
  novo[i] = limitar(v, 0)
  j.value = novo
}
watch(diferentes, (v) => { if (!v) horas.value = horas.value })

const total = computed(() => j.value.reduce((a, h) => a + h, 0))
const resumo = computed(() => {
  if (!valoresAtivos.value.length) return t.value.config.semDias
  return t.value.config.resumoJornada(diferentes.value && new Set(valoresAtivos.value).size > 1 ? null : horas.value, total.value)
})
const sufixo = computed(() => (props.pessoa ? `, ${props.pessoa}` : ''))
</script>

<template>
  <div class="flex flex-col gap-4">
    <UFormField :label="t.config.diasDeTrabalho" size="sm">
      <div class="flex flex-wrap gap-1.5" role="group" :aria-label="`${t.config.diasDeTrabalho}${sufixo}`">
        <UButton
          v-for="(_, i) in j"
          :key="i"
          :label="t.dias[i]"
          size="sm"
          :color="ativos[i] ? 'primary' : 'neutral'"
          :variant="ativos[i] ? 'soft' : 'outline'"
          :icon="ativos[i] ? 'i-lucide-check' : undefined"
          :aria-pressed="ativos[i]"
          class="w-[4.75rem] justify-center capitalize transition-colors"
          @click="alternar(i)"
        />
      </div>
    </UFormField>

    <UFormField v-if="!diferentes" :label="t.config.horasPorDia" size="sm" class="sm:max-w-[calc(50%-0.5rem)]">
      <UInput
        :model-value="horas"
        type="number"
        min="0.5"
        max="24"
        step="0.5"
        size="sm"
        class="w-full"
        :disabled="!valoresAtivos.length"
        :aria-label="`${t.config.horasPorDia}${sufixo}`"
        @update:model-value="(v) => (horas = Number(v))"
      >
        <template #trailing>
          <span class="text-xs text-muted">h</span>
        </template>
      </UInput>
    </UFormField>
    <div v-else class="grid animate-[entrada_.2s_ease-out] grid-cols-4 gap-2 sm:grid-cols-7">
      <UFormField v-for="(h, i) in j" :key="i" :label="t.dias[i]" size="sm" :ui="{ label: 'capitalize' }">
        <UInput
          :model-value="h"
          type="number"
          min="0"
          max="24"
          step="0.5"
          size="sm"
          class="w-full"
          :disabled="!ativos[i]"
          :aria-label="`${t.config.horasPorDia}, ${t.dias[i]}${sufixo}`"
          @update:model-value="(v) => definir(i, v)"
        />
      </UFormField>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <USwitch v-model="diferentes" :label="t.config.horasDiferentes" size="sm" />
      <span class="text-xs font-medium tabular-nums" :class="valoresAtivos.length ? 'text-toned' : 'text-warning'">{{ resumo }}</span>
    </div>
  </div>
</template>
