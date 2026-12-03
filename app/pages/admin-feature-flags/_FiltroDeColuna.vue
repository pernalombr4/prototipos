<script setup lang="ts">
/**
 * Filtro de coluna do en-admin (EntitySharedFiltersChoice e EntitySharedFiltersBoolean, dentro do
 * EntitySharedFiltersWrapper). Nada aqui é proposta: o funil no cabeçalho abre um popover com
 * "Todos" e 1 botão por opção, e a bolinha no funil diz que o filtro está ativo.
 * Copiado de components/entity/shared/filters/*.vue (develop, 2026-12-02).
 *
 * NOVO: com `multiplo`, cada botão marca e desmarca, e o filtro guarda a lista (RF115, porte).
 */
type Cor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral'
export interface Opcao { value: string, label: string, color?: Cor, icon?: string }

const props = defineProps<{ opcoes: Opcao[], todos: string, rotulo: string, multiplo?: boolean }>()
const valor = defineModel<string | string[] | undefined>()

const lista = computed(() => valor.value === undefined ? [] : Array.isArray(valor.value) ? valor.value : [valor.value])
const marcado = (v: string) => lista.value.includes(v)
function escolher(v: string) {
  if (!props.multiplo) {
    valor.value = v
    return
  }
  const nova = marcado(v) ? lista.value.filter(x => x !== v) : [...lista.value, v]
  valor.value = nova.length ? nova : undefined
}

const corDoChip = computed(() => {
  if (!lista.value.length) return 'neutral'
  if (lista.value.length > 1) return 'primary'
  const o = props.opcoes.find(x => x.value === lista.value[0])
  return (o?.color ?? 'primary') as Cor
})
</script>

<template>
  <UPopover mode="click">
    <button type="button" class="ml-1 inline-flex items-center" :aria-label="rotulo">
      <UChip :show="valor !== undefined" :color="corDoChip" size="sm">
        <UIcon name="i-lucide-funnel" class="size-3.5 cursor-pointer text-muted transition hover:text-primary" />
      </UChip>
    </button>
    <template #content>
      <div class="min-w-52 p-4">
        <div class="p-2">
          <UFieldGroup size="xs" orientation="horizontal">
            <UButton
              :label="todos"
              icon="i-lucide-list"
              size="xs"
              :variant="valor === undefined ? 'solid' : 'ghost'"
              :color="valor === undefined ? 'primary' : 'neutral'"
              @click="valor = undefined"
            />
            <UButton
              v-for="o in opcoes"
              :key="o.value"
              :label="o.label"
              :icon="o.icon"
              size="xs"
              :variant="marcado(o.value) ? 'solid' : 'ghost'"
              :color="marcado(o.value) ? (o.color ?? 'primary') : 'neutral'"
              :aria-pressed="marcado(o.value)"
              @click="escolher(o.value)"
            />
          </UFieldGroup>
        </div>
      </div>
    </template>
  </UPopover>
</template>
