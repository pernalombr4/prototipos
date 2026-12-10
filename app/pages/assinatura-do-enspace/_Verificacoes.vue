<script setup lang="ts">
/**
 * PROPOSTA: a escolha da verificação de quem assina, a mesma no provedor, no envelope e no campo. "Somente o link" é
 * exclusiva: marcar um canal desmarca o link, e o contrário também.
 */
import type { Verificacao } from './mocks'
import { verificacoes } from './mocks'
import { iconeDaVerificacao } from './cores'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, compacto?: boolean }>()
const modelo = defineModel<Verificacao[]>({ required: true })

function alternar(v: Verificacao, ligado: boolean) {
  if (v === 'link') modelo.value = ligado ? ['link'] : ['codigoEmail']
  else {
    const sem = modelo.value.filter(x => x !== 'link' && x !== v)
    modelo.value = ligado ? [...sem, v] : (sem.length ? sem : ['link'])
  }
}
const lista = computed(() => props.compacto ? verificacoes : [...verificacoes.filter(v => v !== 'link'), 'link' as const])
</script>

<template>
  <ul class="divide-y divide-default overflow-hidden rounded-lg border border-default">
    <li v-for="v in lista" :key="v" class="transition-colors" :class="modelo.includes(v) ? 'bg-primary/5' : 'hover:bg-elevated/50'">
      <label class="flex cursor-pointer items-start gap-3 px-3 py-2.5">
        <UCheckbox :model-value="modelo.includes(v)" class="mt-0.5" @update:model-value="(x) => alternar(v, !!x)" />
        <UIcon :name="iconeDaVerificacao[v]!" class="mt-0.5 size-4 shrink-0" :class="modelo.includes(v) ? 'text-primary' : 'text-muted'" />
        <span class="min-w-0 flex-1">
          <span class="block text-sm font-medium text-highlighted">{{ t.verificacoes[v]!.nome }}</span>
          <span v-if="!compacto" class="block text-xs text-muted">{{ t.verificacoes[v]!.desc }}</span>
        </span>
      </label>
    </li>
  </ul>
</template>
