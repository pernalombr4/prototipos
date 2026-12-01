<script setup lang="ts">
/**
 * Cópia do filtro de período das tabelas do develop (en-space,
 * `SharedDateRangePicker`, lido em 2026-12-01 pela skill investigar-codigo),
 * a mesma da Central de agentes de IA: botão ghost pequeno e cinza, com o
 * período escrito, o ponto vermelho quando há filtro e o X que limpa. O
 * painel abre os períodos prontos à esquerda e, à direita, a escolha da data,
 * com "Dia único" e "Intervalo" embaixo.
 *
 * Diferença de propósito: o produto mostra um calendário (`UCalendar`), que
 * pede o pacote `@internationalized/date`, ausente neste repositório. No lugar
 * dele ficam os campos de data (1 no Dia único, 2 no Intervalo). O timesheet
 * usa o componente nas 3 abas; a grade troca os períodos prontos por períodos
 * de calendário e não tem "Todo o período" (pedido da redatora em 2026-12-01).
 */
const props = defineProps<{
  rotulo: string
  atalhos: { chave: string, label: string, ativo: boolean }[]
  /** com filtro: ponto vermelho e X (Aprovações); a grade sempre tem um período */
  comFiltro?: boolean
  dia: string
  de: string
  ate: string
  inicialNoDia: boolean
  textos: { periodo: string, diaUnico: string, intervalo: string, de: string, ate: string, dia: string, limpar: string }
}>()
const emit = defineEmits<{ atalho: [chave: string], dia: [valor: string], intervalo: [de: string, ate: string], limpar: [] }>()

const aberto = ref(false)
const modo = ref<'dia' | 'intervalo'>('intervalo')
watch(aberto, (v) => { if (v) modo.value = props.inicialNoDia ? 'dia' : 'intervalo' })
function escolher(chave: string) {
  emit('atalho', chave)
  aberto.value = false
}
</script>

<template>
  <span class="flex items-center">
    <UPopover v-model:open="aberto" :content="{ align: 'start', sideOffset: 6 }">
      <UButton color="neutral" variant="ghost" size="sm" icon="i-lucide-arrow-left-right" class="cursor-pointer text-dimmed data-[state=open]:bg-elevated" :aria-label="`${textos.periodo}: ${rotulo}`">
        <UChip size="sm" color="error" :show="!!comFiltro" :ui="{ base: '-top-1.75 -right-2.5' }">
          <span class="truncate tabular-nums text-dimmed">{{ rotulo }}</span>
        </UChip>
      </UButton>
      <template #content>
        <div class="flex items-stretch sm:divide-x sm:divide-default">
          <div class="hidden flex-col justify-center py-1 sm:flex">
            <UButton
              v-for="a in atalhos"
              :key="a.chave"
              :label="a.label"
              color="neutral"
              variant="ghost"
              class="rounded-none px-4"
              :class="a.ativo ? 'bg-elevated' : 'hover:bg-elevated/50'"
              :aria-pressed="a.ativo"
              @click="escolher(a.chave)"
            />
          </div>
          <div class="flex w-64 flex-col">
            <div class="flex flex-1 flex-col justify-center gap-2 p-3">
              <UFormField v-if="modo === 'dia'" :label="textos.dia" size="xs">
                <UInput :model-value="dia" type="date" size="sm" class="w-full" @update:model-value="(v) => v && emit('dia', String(v))" />
              </UFormField>
              <template v-else>
                <UFormField :label="textos.de" size="xs">
                  <UInput :model-value="de" type="date" :max="ate" size="sm" class="w-full" @update:model-value="(v) => v && emit('intervalo', String(v), ate)" />
                </UFormField>
                <UFormField :label="textos.ate" size="xs">
                  <UInput :model-value="ate" type="date" :min="de" size="sm" class="w-full" @update:model-value="(v) => v && emit('intervalo', de, String(v))" />
                </UFormField>
              </template>
            </div>
            <div class="flex border-t border-default">
              <UButton :variant="modo === 'dia' ? 'soft' : 'ghost'" color="neutral" size="xs" icon="i-lucide-calendar-days" :label="textos.diaUnico" class="flex-1 justify-center rounded-none rounded-bl-md" @click="modo = 'dia'" />
              <div class="w-px bg-default" />
              <UButton :variant="modo === 'intervalo' ? 'soft' : 'ghost'" color="neutral" size="xs" icon="i-lucide-calendar-range" :label="textos.intervalo" class="flex-1 justify-center rounded-none rounded-br-md" @click="modo = 'intervalo'" />
            </div>
          </div>
        </div>
      </template>
    </UPopover>
    <UTooltip v-if="comFiltro" :text="textos.limpar">
      <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" class="ml-1 shrink-0" :aria-label="textos.limpar" @click="emit('limpar')" />
    </UTooltip>
  </span>
</template>
